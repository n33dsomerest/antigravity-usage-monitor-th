/**
 * @fileoverview Model Orchestrator & Active Model Tracker (`backend/orchestrator-tracker.mjs`).
 *
 * Combines 3 local read-only signals to identify the real running model & phase:
 * 1. Silent hook state (`live-state.json` written by `hooks/active-model-hook.mjs`)
 * 2. Local `transcript.jsonl` phase state machine (`Plan` / `Execute` / `Review` / `Direct`)
 * 3. Trajectory steps (`enrichedSteps`) & running subagents from `telemetry-builder.mjs`
 */

import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BRAIN_DIRS, DATA_DIR } from './config.mjs';

export const LIVE_STATE_STALE_MS = 30 * 60 * 1000;

const ORCH_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const GENERIC_ORCH_MODEL_RE = /^(?:auto|orchestrator|unknown|unknown model|default|inherit|)$/i;

const ORCH_EFFORT_LABELS = Object.freeze({
  xhigh: 'XHigh',
  'extra-high': 'XHigh',
  'extra high': 'XHigh',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
  'extra-low': 'Extra Low',
  'extra low': 'Extra Low',
  max: 'Max',
  thinking: 'Thinking',
  tiered: 'Tiered',
});

const ORCH_PLACEHOLDER_FALLBACKS = Object.freeze({
  MODEL_PLACEHOLDER_M535: { base: 'Gemini 4 Neon', effort: 'XHigh', id: 'gemini-4-neon-xhigh' },
  MODEL_PLACEHOLDER_M534: { base: 'Gemini 4 Neon', effort: 'High', id: 'gemini-4-neon-high' },
  MODEL_PLACEHOLDER_M533: { base: 'Gemini 4 Neon', effort: 'Medium', id: 'gemini-4-neon-medium' },
  MODEL_PLACEHOLDER_M532: { base: 'Gemini 4 Neon', effort: 'Low', id: 'gemini-4-neon-low' },
  MODEL_PLACEHOLDER_M528: { base: 'Gemini 4 Hydrogen', effort: 'XHigh', id: 'gemini-4-hydrogen-xhigh' },
  MODEL_PLACEHOLDER_M525: { base: 'Gemini 4 Hydrogen', effort: 'High', id: 'gemini-4-hydrogen-high' },
  MODEL_PLACEHOLDER_M526: { base: 'Gemini 4 Hydrogen', effort: 'Medium', id: 'gemini-4-hydrogen-medium' },
  MODEL_PLACEHOLDER_M527: { base: 'Gemini 4 Hydrogen', effort: 'Low', id: 'gemini-4-hydrogen-low' },
  MODEL_PLACEHOLDER_M669: { base: 'Gemini 4 Hydrogen', effort: 'High', id: 'gemini-flash-worker-agy' },
  MODEL_PLACEHOLDER_M417: { base: 'Gemini 4 Argon', effort: 'High', id: 'gemini-4-argon-high' },
  MODEL_PLACEHOLDER_M418: { base: 'Gemini 4 Argon', effort: 'Medium', id: 'gemini-4-argon-medium' },
  MODEL_PLACEHOLDER_M419: { base: 'Gemini 4 Argon', effort: 'Low', id: 'gemini-4-argon-low' },
  MODEL_PLACEHOLDER_M427: { base: 'Gemini 4 Carbon', effort: 'High', id: 'gemini-4-carbon-high' },
  MODEL_PLACEHOLDER_M429: { base: 'Gemini 4 Carbon', effort: 'Medium', id: 'gemini-4-carbon-medium' },
  MODEL_PLACEHOLDER_M667: { base: 'Orchestrator (Carbon)', effort: '', id: 'gemini-pro-orchestrator' },
  MODEL_PLACEHOLDER_M681: { base: 'Orchestrator (Argon)', effort: '', id: 'gemini-pro-orchestrator-argon' },
});

const liveStateFileMemo = {
  path: '',
  mtimeMs: -1,
  size: -1,
  data: { conversations: {} },
};

const orchTranscriptMemo = new Map();
const MAX_ORCH_TRANSCRIPT_MEMO = 48;

export function isLiveStateFresh(isRunning, updatedAtMs, nowMs = Date.now()) {
  if (!isRunning) return false;
  const t = Number(updatedAtMs);
  if (!Number.isFinite(t) || t <= 0) return true;
  return nowMs - t < LIVE_STATE_STALE_MS;
}

function titleCaseModelWord(w) {
  if (!w) return '';
  if (/^(gpt|oss|ai)$/i.test(w)) return w.toUpperCase();
  if (/^o\d+$/i.test(w)) return w.toLowerCase();
  return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
}

function formatModelBaseSlug(slug) {
  const clean = String(slug || '').trim();
  if (!clean) return '';
  if (/^gemini-flash-worker-agy$/i.test(clean)) return 'Gemini 4 Hydrogen';
  if (/^gemini-pro-orchestrator(?:-([a-z0-9]+))?$/i.test(clean)) {
    const m = clean.match(/^gemini-pro-orchestrator(?:-([a-z0-9]+))?$/i);
    return m?.[1] ? `Orchestrator (${titleCaseModelWord(m[1])})` : 'Orchestrator';
  }
  return clean
    .split('-')
    .filter(Boolean)
    .map(titleCaseModelWord)
    .join(' ');
}

export function extractEffortFromModelText(text = '') {
  const raw = String(text || '').trim();
  if (!raw) return { effort: '', effortLabel: '', stripped: '' };

  const cleaned = raw.replace(/\s*\[Auto-Compact\]\s*$/i, '').trim();

  const parenMatch = cleaned.match(
    /\s*\((extra[ -]?high|extra[ -]?low|xhigh|high|medium|low|max|thinking|tiered)\)\s*$/i
  );
  if (parenMatch) {
    const key = parenMatch[1].toLowerCase().replace(/\s+/g, '-');
    return {
      effort: key === 'extra-high' ? 'xhigh' : key,
      effortLabel:
        ORCH_EFFORT_LABELS[key] || ORCH_EFFORT_LABELS[parenMatch[1].toLowerCase()] || parenMatch[1],
      stripped: cleaned.slice(0, parenMatch.index).trim(),
    };
  }

  const slugMatch = cleaned.match(
    /-(extra-high|extra-low|xhigh|high|medium|low|max|thinking|tiered)$/i
  );
  if (slugMatch) {
    const key = slugMatch[1].toLowerCase();
    return {
      effort: key === 'extra-high' ? 'xhigh' : key,
      effortLabel: ORCH_EFFORT_LABELS[key] || slugMatch[1],
      stripped: cleaned.slice(0, slugMatch.index).trim(),
    };
  }

  const spaceMatch = cleaned.match(
    /\s+(extra[ -]?high|extra[ -]?low|xhigh|high|medium|low|max|thinking)$/i
  );
  if (spaceMatch) {
    const key = spaceMatch[1].toLowerCase().replace(/\s+/g, '-');
    return {
      effort: key === 'extra-high' ? 'xhigh' : key,
      effortLabel:
        ORCH_EFFORT_LABELS[key] || ORCH_EFFORT_LABELS[spaceMatch[1].toLowerCase()] || spaceMatch[1],
      stripped: cleaned.slice(0, spaceMatch.index).trim(),
    };
  }

  return { effort: '', effortLabel: '', stripped: cleaned };
}

export function parseActiveModelIdentity(rawModel, options = {}) {
  const { displayName = '', responseModel = '', dynamicModelMap = null } = options;
  const raw = String(rawModel || '').trim();
  const resp = String(responseModel || '').trim();

  const lookupDyn = (k) => {
    if (!k || !dynamicModelMap) return null;
    if (dynamicModelMap instanceof Map) return dynamicModelMap.get(k) || null;
    if (typeof dynamicModelMap === 'object') return dynamicModelMap[k] || null;
    return null;
  };

  const dyn = lookupDyn(raw) || lookupDyn(resp) || null;
  const ph = ORCH_PLACEHOLDER_FALLBACKS[raw] || ORCH_PLACEHOLDER_FALLBACKS[resp] || null;

  const isUsefulSlug = (s) =>
    Boolean(s) && !/^MODEL_/i.test(s) && !GENERIC_ORCH_MODEL_RE.test(s);

  const candidateSlug =
    (isUsefulSlug(resp) ? resp : '') ||
    (isUsefulSlug(raw) ? raw : '') ||
    (isUsefulSlug(dyn?.modelId) ? dyn.modelId : '') ||
    ph?.id ||
    raw ||
    '';

  const displayRaw = String(displayName || dyn?.label || '').trim();
  const slugEffort = extractEffortFromModelText(candidateSlug);
  const displayEffort = extractEffortFromModelText(displayRaw);

  const effort =
    slugEffort.effort ||
    displayEffort.effort ||
    (ph?.effort ? ph.effort.toLowerCase() : '');
  const effortLabel =
    slugEffort.effortLabel ||
    displayEffort.effortLabel ||
    ph?.effort ||
    '';

  const usableDisplayBase =
    displayEffort.stripped &&
    !/^MODEL_/i.test(displayEffort.stripped) &&
    !/orchestrator/i.test(displayEffort.stripped) &&
    !GENERIC_ORCH_MODEL_RE.test(displayEffort.stripped)
      ? displayEffort.stripped
      : '';

  const baseModel =
    usableDisplayBase ||
    ph?.base ||
    formatModelBaseSlug(slugEffort.stripped || candidateSlug);

  if (!baseModel || GENERIC_ORCH_MODEL_RE.test(baseModel)) {
    return null;
  }

  const resolvedDisplay = effortLabel ? `${baseModel} (${effortLabel})` : baseModel;

  return {
    id: candidateSlug || baseModel,
    baseModel,
    effort,
    effortLabel,
    displayName: resolvedDisplay,
  };
}

export function readLiveStateSnapshot(dataDir = DATA_DIR) {
  const filePath = join(dataDir || DATA_DIR, 'live-state.json');
  try {
    if (!existsSync(filePath)) {
      return { conversations: {} };
    }
    const st = statSync(filePath);
    const mtimeMs = Number(st.mtimeMs || 0);
    const size = Number(st.size || 0);
    if (
      liveStateFileMemo.path === filePath &&
      liveStateFileMemo.mtimeMs === mtimeMs &&
      liveStateFileMemo.size === size
    ) {
      return liveStateFileMemo.data;
    }
    const raw = readFileSync(filePath, 'utf8');
    const parsed = raw.trim() ? JSON.parse(raw) : { conversations: {} };
    const safe =
      parsed && typeof parsed === 'object' && parsed.conversations && typeof parsed.conversations === 'object'
        ? parsed
        : { conversations: {} };
    liveStateFileMemo.path = filePath;
    liveStateFileMemo.mtimeMs = mtimeMs;
    liveStateFileMemo.size = size;
    liveStateFileMemo.data = safe;
    return safe;
  } catch {
    return { conversations: {} };
  }
}

function findOrchTranscriptPath(cascadeId, brainDirs = BRAIN_DIRS) {
  const normId = String(cascadeId || '').trim().toLowerCase();
  if (!ORCH_UUID_RE.test(normId)) return '';
  const dirs = Array.isArray(brainDirs) && brainDirs.length > 0 ? brainDirs : BRAIN_DIRS;
  let bestPath = '';
  let bestMtime = -1;
  for (const dir of dirs) {
    if (!dir) continue;
    const candidate = join(dir, normId, '.system_generated', 'logs', 'transcript.jsonl');
    if (!existsSync(candidate)) continue;
    if (dirs.length === 1) return candidate;
    try {
      const mtime = Number(statSync(candidate)?.mtimeMs || 0);
      if (mtime > bestMtime) {
        bestMtime = mtime;
        bestPath = candidate;
      }
    } catch {
      if (!bestPath) bestPath = candidate;
    }
  }
  return bestPath;
}

export function analyzeOrchestratorTranscriptLines(lines = [], dynamicModelMap = null) {
  let hasExitPlanMode = false;
  let hasPlanReview = false;
  const distinctModelKeys = new Set();

  const parsedSteps = [];
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (!raw || typeof raw !== 'object') continue;
    const type = String(raw.type || '').trim().toUpperCase();
    const content = typeof raw.content === 'string' ? raw.content : '';
    const strippedPlanContent = content.replace(/<plan>[\s\S]*?<\/plan>/gi, '');

    const isExecuteHandoff =
      type === 'SYSTEM_MESSAGE' && /Plan mode is off\b/i.test(strippedPlanContent);
    const isPlanReview =
      type === 'SYSTEM_MESSAGE' &&
      !isExecuteHandoff &&
      (/\[plan review(?: due)?\]/i.test(strippedPlanContent) ||
        /plan_mode.*on/i.test(strippedPlanContent));

    const toolCalls = Array.isArray(raw.tool_calls)
      ? raw.tool_calls.map((tc) => ({
          name: String(tc?.name || '').replace(/^default_api:/, ''),
          args: tc?.args && typeof tc.args === 'object' ? tc.args : {},
        }))
      : [];

    if (isPlanReview) hasPlanReview = true;
    if (toolCalls.some((t) => t.name === 'exit_plan_mode')) hasExitPlanMode = true;

    const isModelStep =
      type === 'PLANNER_RESPONSE' ||
      type === 'CORTEX_STEP_TYPE_PLANNER_RESPONSE' ||
      raw.input_tokens !== undefined ||
      raw.cache_read_tokens !== undefined ||
      raw.output_tokens !== undefined;

    const rawModel = String(
      raw.model || raw.generator_model || raw.metadata?.modelUsage?.model || ''
    ).trim();
    const responseModel = String(raw.response_model || '').trim();
    const modelDisplayName = String(raw.model_display_name || '').trim();

    let ident = null;
    if (isModelStep && (rawModel || responseModel || modelDisplayName)) {
      ident = parseActiveModelIdentity(rawModel, {
        displayName: modelDisplayName,
        responseModel,
        dynamicModelMap,
      });
      if (ident) {
        distinctModelKeys.add(`${ident.baseModel}|${ident.effort}`);
      }
    }

    const createdAtMs = Date.parse(String(raw.created_at || raw.createdAt || '')) || 0;
    let lastTool = '';
    if (toolCalls.length > 0) {
      lastTool = toolCalls[toolCalls.length - 1].name;
    }

    parsedSteps.push({
      stepIndex: Number.isFinite(Number(raw.step_index)) ? Number(raw.step_index) : i,
      isUserInput: type === 'USER_INPUT' || type === 'CORTEX_STEP_TYPE_USER_INPUT',
      isModelStep,
      isExecuteHandoff,
      isPlanReview,
      toolCalls,
      ident,
      lastTool,
      createdAtMs,
    });
  }

  const isOrchestrated = Boolean(
    hasExitPlanMode || hasPlanReview || distinctModelKeys.size > 1
  );

  let currentPhase = isOrchestrated ? 'plan' : 'direct';
  let pendingHandoffKind = '';
  let plannerIdentity = null;
  let lastTool = '';

  const phaseBlocks = [];
  let latestModelStep = null;

  for (const step of parsedSteps) {
    if (step.lastTool) lastTool = step.lastTool;

    if (step.isUserInput && currentPhase === 'execute') {
      currentPhase = 'plan';
      pendingHandoffKind = 'user';
    }
    if (step.isExecuteHandoff) {
      currentPhase = 'execute';
      pendingHandoffKind = 'execute';
    } else if (step.isPlanReview) {
      currentPhase = 'review';
      pendingHandoffKind = 'review';
    }

    if (step.isModelStep && step.ident) {
      if (!plannerIdentity && currentPhase === 'plan') {
        plannerIdentity = step.ident;
      }

      if (
        isOrchestrated &&
        currentPhase === 'execute' &&
        plannerIdentity &&
        step.ident.baseModel === plannerIdentity.baseModel &&
        step.ident.effort === plannerIdentity.effort &&
        !pendingHandoffKind
      ) {
        currentPhase = 'review';
        pendingHandoffKind = 'review';
      }

      const prev = phaseBlocks[phaseBlocks.length - 1];
      if (
        prev &&
        prev.phase === currentPhase &&
        prev.baseModel === step.ident.baseModel &&
        prev.effort === step.ident.effort &&
        !pendingHandoffKind
      ) {
        prev.calls += 1;
        prev.updatedAtMs = step.createdAtMs || prev.updatedAtMs;
      } else {
        phaseBlocks.push({
          phase: currentPhase,
          baseModel: step.ident.baseModel,
          effort: step.ident.effort,
          effortLabel: step.ident.effortLabel,
          displayName: step.ident.displayName,
          calls: 1,
          handoffKind: pendingHandoffKind,
          updatedAtMs: step.createdAtMs,
        });
      }

      latestModelStep = {
        ident: step.ident,
        phase: currentPhase,
        createdAtMs: step.createdAtMs,
        lastTool: step.lastTool || lastTool,
      };
      pendingHandoffKind = '';
    }

    if (step.toolCalls.some((t) => t.name === 'exit_plan_mode')) {
      currentPhase = 'execute';
      pendingHandoffKind = 'execute';
    } else if (step.toolCalls.some((t) => t.name === 'enter_plan_mode')) {
      currentPhase = 'review';
      pendingHandoffKind = 'review';
    }
  }

  const currentBlock = phaseBlocks[phaseBlocks.length - 1] || null;
  const prevBlock = phaseBlocks.length >= 2 ? phaseBlocks[phaseBlocks.length - 2] : null;

  let handoffFrom = null;
  if (currentBlock && prevBlock && currentBlock.handoffKind !== 'user') {
    handoffFrom = {
      kind: 'model',
      baseModel: prevBlock.baseModel,
      effortLabel: prevBlock.effortLabel,
      displayName: prevBlock.displayName,
      phase: prevBlock.phase,
    };
  } else if (currentBlock) {
    handoffFrom = { kind: 'user' };
  }

  return {
    isOrchestrated,
    currentPhase,
    callsInPhase: currentBlock ? currentBlock.calls : 0,
    handoffFrom,
    latestModelStep,
    lastTool,
  };
}

export function readOrchestratorTranscriptState(
  cascadeId,
  { brainDirs = BRAIN_DIRS, transcriptPath = '', dynamicModelMap = null } = {}
) {
  const targetPath = transcriptPath || findOrchTranscriptPath(cascadeId, brainDirs);
  if (!targetPath || !existsSync(targetPath)) {
    return null;
  }
  try {
    const st = statSync(targetPath);
    const mtimeMs = Number(st.mtimeMs || 0);
    const size = Number(st.size || 0);
    const cached = orchTranscriptMemo.get(targetPath);
    if (cached && cached.mtimeMs === mtimeMs && cached.size === size) {
      return cached.result;
    }

    const rawText = readFileSync(targetPath, 'utf8');
    const lines = [];
    for (const line of rawText.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        lines.push(JSON.parse(trimmed));
      } catch {
        // Ignore incomplete trailing JSONL line while streaming
      }
    }

    const result = analyzeOrchestratorTranscriptLines(lines, dynamicModelMap);
    if (orchTranscriptMemo.size >= MAX_ORCH_TRANSCRIPT_MEMO && !orchTranscriptMemo.has(targetPath)) {
      const oldest = orchTranscriptMemo.keys().next().value;
      if (oldest !== undefined) orchTranscriptMemo.delete(oldest);
    }
    orchTranscriptMemo.set(targetPath, { mtimeMs, size, result });
    return result;
  } catch {
    return null;
  }
}

export function resolveConversationActiveModel({
  cascadeId = '',
  isRunning = false,
  enrichedSteps = [],
  liveActivity = null,
  subagentSummaries = [],
  dynamicModelMap = null,
  liveStateSnapshot = null,
  dataDir = DATA_DIR,
  brainDirs = BRAIN_DIRS,
  transcriptPath = '',
  lastModifiedMs = 0,
  nowMs = Date.now(),
} = {}) {
  const normCid = String(cascadeId || '').trim().toLowerCase();
  const liveSnapshot = liveStateSnapshot || readLiveStateSnapshot(dataDir);
  const liveEntry = normCid ? liveSnapshot?.conversations?.[normCid] || null : null;
  const hookLiveRunning = isLiveStateFresh(liveEntry?.isRunning, liveEntry?.updatedAtMs, nowMs);

  const transcriptState = normCid
    ? readOrchestratorTranscriptState(normCid, { brainDirs, transcriptPath, dynamicModelMap })
    : null;

  const latestStep =
    Array.isArray(enrichedSteps) && enrichedSteps.length > 0
      ? enrichedSteps[enrichedSteps.length - 1]
      : null;

  const stepIdent = latestStep
    ? parseActiveModelIdentity(
        latestStep.responseModel || latestStep.modelUpstream || latestStep.rawModel || latestStep.modelKey || '',
        {
          displayName: latestStep.modelLabel || '',
          responseModel: latestStep.responseModel || latestStep.modelUpstream || '',
          dynamicModelMap,
        }
      )
    : null;

  const hookIdent = liveEntry?.model
    ? parseActiveModelIdentity(liveEntry.model, { dynamicModelMap })
    : null;
  const transcriptIdent = transcriptState?.latestModelStep?.ident || null;

  // Prefer fresh hook model when running or newer than last step, otherwise transcript -> trajectory step
  const hookUpdatedMs = Number(liveEntry?.updatedAtMs || 0);
  const stepCreatedMs = Number(latestStep?.createdAtMs || 0);
  const transcriptCreatedMs = Number(transcriptState?.latestModelStep?.createdAtMs || 0);

  let chosenIdent = null;
  let source = 'none';
  if (hookIdent && (hookLiveRunning || hookUpdatedMs >= Math.max(stepCreatedMs, transcriptCreatedMs))) {
    chosenIdent = hookIdent;
    source = 'hook';
  } else if (transcriptIdent && transcriptCreatedMs >= stepCreatedMs) {
    chosenIdent = transcriptIdent;
    source = 'transcript';
  } else if (stepIdent) {
    chosenIdent = stepIdent;
    source = 'trajectory';
  } else if (transcriptIdent) {
    chosenIdent = transcriptIdent;
    source = 'transcript';
  } else if (hookIdent) {
    chosenIdent = hookIdent;
    source = 'hook';
  }

  // Detect orchestration across steps too if transcript wasn't available
  let stepsMultipleModels = false;
  if (!transcriptState?.isOrchestrated && Array.isArray(enrichedSteps) && enrichedSteps.length > 1) {
    const seen = new Set();
    for (const st of enrichedSteps) {
      const id = parseActiveModelIdentity(
        st.responseModel || st.modelUpstream || st.rawModel || st.modelKey || '',
        { displayName: st.modelLabel || '', dynamicModelMap }
      );
      if (id) seen.add(`${id.baseModel}|${id.effort}`);
      if (seen.size > 1) {
        stepsMultipleModels = true;
        break;
      }
    }
  }

  const hookPhase = String(liveEntry?.phase || '').trim().toLowerCase();
  const validPhase = (p) => (p === 'plan' || p === 'execute' || p === 'review' || p === 'direct' ? p : '');

  const isOrchestrated = Boolean(
    transcriptState?.isOrchestrated ||
      stepsMultipleModels ||
      (hookPhase && hookPhase !== 'direct')
  );

  let phase = 'direct';
  if (hookLiveRunning && validPhase(hookPhase)) {
    phase = validPhase(hookPhase);
  } else if (validPhase(transcriptState?.currentPhase)) {
    phase = validPhase(transcriptState.currentPhase);
  } else if (validPhase(hookPhase)) {
    phase = validPhase(hookPhase);
  } else if (isOrchestrated) {
    phase = 'plan';
  }

  // If hook switched to a new model mid-turn before transcript caught up, synthesize handoffFrom
  let handoffFrom = transcriptState?.handoffFrom || null;
  if (
    hookIdent &&
    transcriptIdent &&
    (hookIdent.baseModel !== transcriptIdent.baseModel || hookIdent.effort !== transcriptIdent.effort) &&
    source === 'hook'
  ) {
    handoffFrom = {
      kind: 'model',
      baseModel: transcriptIdent.baseModel,
      effortLabel: transcriptIdent.effortLabel,
      displayName: transcriptIdent.displayName,
      phase: validPhase(transcriptState?.currentPhase) || 'plan',
    };
  }

  const effectiveRunning = Boolean(isRunning || hookLiveRunning);
  const currentActivity =
    (liveActivity?.detail || liveActivity?.phase || '') ||
    (hookLiveRunning && liveEntry?.lastTool ? liveEntry.lastTool : '') ||
    transcriptState?.lastTool ||
    '';

  const startedAtMs = effectiveRunning
    ? Number(liveEntry?.startedAtMs || liveActivity?.startedAtMs || hookUpdatedMs || lastModifiedMs || nowMs)
    : 0;
  const updatedAtMs = Math.max(
    hookUpdatedMs,
    transcriptCreatedMs,
    stepCreatedMs,
    Number(lastModifiedMs || 0)
  );

  // Collect actively running subagents for the compact bottom indicator line
  const runningSubagents = [];
  for (const sub of Array.isArray(subagentSummaries) ? subagentSummaries : []) {
    const subCid = String(sub?.cascadeId || '').trim().toLowerCase();
    const subLive = subCid ? liveSnapshot?.conversations?.[subCid] || null : null;
    const subRunning = Boolean(
      sub?.isRunning ||
        sub?.status === 'CASCADE_RUN_STATUS_RUNNING' ||
        isLiveStateFresh(subLive?.isRunning, subLive?.updatedAtMs, nowMs)
    );
    if (!subRunning) continue;

    const subLatestStep =
      Array.isArray(sub?.steps) && sub.steps.length > 0
        ? sub.steps[sub.steps.length - 1]
        : null;
    const subIdent =
      (subLive?.model ? parseActiveModelIdentity(subLive.model, { dynamicModelMap }) : null) ||
      parseActiveModelIdentity(
        sub?.activeModelUpstream ||
          subLatestStep?.responseModel ||
          subLatestStep?.modelKey ||
          sub?.modelShort ||
          '',
        {
          displayName: sub?.activeModelLabel || subLatestStep?.modelLabel || '',
          dynamicModelMap,
        }
      );

    runningSubagents.push({
      cascadeId: subCid,
      role: String(sub?.agentRole || sub?.agentLabel || sub?.title || 'Subagent').trim(),
      baseModel: subIdent?.baseModel || '',
      effortLabel: subIdent?.effortLabel || '',
      displayName: subIdent?.displayName || sub?.activeModelLabel || '',
    });
  }

  const isEmpty = !chosenIdent && !effectiveRunning;

  return {
    isRunning: effectiveRunning,
    isEmpty,
    isOrchestrated,
    baseModel: chosenIdent?.baseModel || '',
    effort: chosenIdent?.effort || '',
    effortLabel: chosenIdent?.effortLabel || '',
    displayName: chosenIdent?.displayName || '',
    phase,
    callsInPhase: Number(transcriptState?.callsInPhase || 0),
    handoffFrom,
    currentActivity: String(currentActivity || '').trim(),
    startedAtMs,
    updatedAtMs,
    source,
    runningSubagents,
  };
}
