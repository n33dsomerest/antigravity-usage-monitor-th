/**
 * @fileoverview Silent Read-Only Active Model Hook (`hooks/active-model-hook.mjs`).
 *
 * Captures real-time Model Orchestrator execution state (`PreInvocation`, `PostInvocation`,
 * `PostToolUse`, `Stop`) and persists compact per-conversation snapshots into
 * `live-state.json` inside the plugin's local data directory.
 *
 * Always writes `{}` to stdout — never injects steps or modifies user prompts/chats.
 */

import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  realpathSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const GENERIC_MODEL_RE = /^(?:auto|orchestrator|unknown|default|inherit|)$/i;
const MAX_TRACKED_CONVERSATIONS = 40;
const TRANSCRIPT_TAIL_BYTES = 48 * 1024;

export function resolveLiveStateFilePath(env = process.env, homeDir = homedir()) {
  const explicitDataDir = String(env?.USAGE_MONITOR_DATA_DIR || '').trim();
  if (explicitDataDir) {
    return join(explicitDataDir, 'live-state.json');
  }
  const execDataDir = String(env?.ANTIGRAVITY_EXECUTABLE_DATA_DIR || '').trim();
  if (execDataDir) {
    return join(execDataDir, 'live-state.json');
  }
  const geminiBase = String(env?.ANTIGRAVITY_GEMINI_DIR || '').trim() || join(homeDir, '.gemini');
  const antigravityRoot = join(geminiBase, 'antigravity');
  const panelDataDir = join(antigravityRoot, 'sidecar_data', 'usage-monitor', 'panel', 'data');
  const legacyDataDir = join(antigravityRoot, 'sidecar_data', 'usage-monitor', 'data');
  if (existsSync(panelDataDir)) return join(panelDataDir, 'live-state.json');
  if (existsSync(legacyDataDir)) return join(legacyDataDir, 'live-state.json');
  return join(panelDataDir, 'live-state.json');
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!filePath || !existsSync(filePath)) return fallback;
    const raw = readFileSync(filePath, 'utf8');
    if (!raw.trim()) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  const dir = dirname(filePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmpPath, JSON.stringify(data), 'utf8');
  try {
    renameSync(tmpPath, filePath);
  } catch {
    try {
      writeFileSync(filePath, JSON.stringify(data), 'utf8');
    } finally {
      try {
        unlinkSync(tmpPath);
      } catch {
        // Ignore temp cleanup errors
      }
    }
  }
}

function readTranscriptTailSummary(transcriptPath) {
  if (!transcriptPath || !existsSync(transcriptPath)) {
    return { model: '', phase: '', lastTool: '' };
  }
  try {
    const st = statSync(transcriptPath);
    const size = Number(st.size || 0);
    let raw = '';
    if (size > TRANSCRIPT_TAIL_BYTES) {
      const fd = openSync(transcriptPath, 'r');
      try {
        const buf = Buffer.allocUnsafe(TRANSCRIPT_TAIL_BYTES);
        const bytesRead = readSync(fd, buf, 0, TRANSCRIPT_TAIL_BYTES, size - TRANSCRIPT_TAIL_BYTES);
        raw = buf.toString('utf8', 0, bytesRead);
        const nl = raw.indexOf('\n');
        if (nl >= 0) raw = raw.slice(nl + 1);
      } finally {
        closeSync(fd);
      }
    } else {
      raw = readFileSync(transcriptPath, 'utf8');
    }

    let lastModel = '';
    let phase = '';
    let lastTool = '';
    let seenExitPlan = false;

    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      let obj;
      try {
        obj = JSON.parse(trimmed);
      } catch {
        continue;
      }
      const type = String(obj.type || '').toUpperCase();
      if (type === 'SYSTEM_MESSAGE') {
        const stripped = String(obj.content || '').replace(/<plan>[\s\S]*?<\/plan>/gi, '');
        if (/Plan mode is off\b/i.test(stripped)) {
          phase = 'execute';
        } else if (/\[plan review(?: due)?\]/i.test(stripped) || /plan_mode.*on/i.test(stripped)) {
          phase = 'review';
        }
      }
      if ((type === 'USER_INPUT' || type === 'CORTEX_STEP_TYPE_USER_INPUT') && seenExitPlan) {
        phase = 'plan';
      }
      const candidateModel = String(obj.model || obj.generator_model || obj.response_model || '').trim();
      if (candidateModel && !GENERIC_MODEL_RE.test(candidateModel)) {
        lastModel = candidateModel;
      }
      if (Array.isArray(obj.tool_calls)) {
        for (const tc of obj.tool_calls) {
          const name = String(tc?.name || '').replace(/^default_api:/, '');
          if (name) lastTool = name;
          if (name === 'exit_plan_mode') {
            seenExitPlan = true;
            phase = 'execute';
          } else if (name === 'enter_plan_mode') {
            phase = 'review';
          }
        }
      }
    }

    return { model: lastModel, phase, lastTool };
  } catch {
    return { model: '', phase: '', lastTool: '' };
  }
}

export async function processActiveModelHookPayload(payload, liveStateFile = resolveLiveStateFilePath()) {
  if (!payload || typeof payload !== 'object') return {};

  const event = String(payload.hookEventName || '').trim();
  const cid = String(payload.conversationId || '').trim().toLowerCase();
  if (!cid) return {};

  const liveStore = readJsonSafe(liveStateFile, { conversations: {} });
  if (!liveStore.conversations || typeof liveStore.conversations !== 'object') {
    liveStore.conversations = {};
  }

  const prevConv = liveStore.conversations[cid] || {};
  const tail = readTranscriptTailSummary(payload.transcriptPath);

  const rawHookModel = String(payload.modelName || '').trim();
  const isGenericHookModel = GENERIC_MODEL_RE.test(rawHookModel);
  const resolvedRawModel = !isGenericHookModel
    ? rawHookModel
    : tail.model || prevConv.model || '';

  let phase = prevConv.phase || tail.phase || '';
  let lastTool = prevConv.lastTool || tail.lastTool || '';

  if (event === 'PostToolUse') {
    const toolName = String(payload.toolCall?.name || '').replace(/^default_api:/, '');
    if (toolName) lastTool = toolName;
    if (toolName === 'exit_plan_mode') {
      phase = 'execute';
    } else if (toolName === 'enter_plan_mode') {
      phase = 'review';
    }
  } else if (tail.phase) {
    phase = tail.phase;
  }

  const nowMs = Date.now();
  const isRunning = event !== 'Stop';
  const modelChanged = Boolean(resolvedRawModel && prevConv.model && resolvedRawModel !== prevConv.model);
  const phaseChanged = Boolean(phase && prevConv.phase && phase !== prevConv.phase);
  const startedAtMs =
    isRunning && prevConv.isRunning && !modelChanged && !phaseChanged && Number(prevConv.startedAtMs) > 0
      ? Number(prevConv.startedAtMs)
      : isRunning
        ? nowMs
        : Number(prevConv.startedAtMs || 0);

  liveStore.conversations[cid] = {
    ...prevConv,
    isRunning,
    model: resolvedRawModel || prevConv.model || '',
    phase: phase || prevConv.phase || '',
    lastEvent: event,
    lastTool,
    startedAtMs,
    updatedAtMs: nowMs,
  };

  const entries = Object.entries(liveStore.conversations);
  if (entries.length > MAX_TRACKED_CONVERSATIONS) {
    entries.sort((a, b) => Number(b[1]?.updatedAtMs || 0) - Number(a[1]?.updatedAtMs || 0));
    liveStore.conversations = Object.fromEntries(entries.slice(0, MAX_TRACKED_CONVERSATIONS));
  }

  writeJsonAtomic(liveStateFile, liveStore);
  return {};
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function main() {
  try {
    const raw = await readStdin();
    const payload = raw.trim() ? JSON.parse(raw) : null;
    await processActiveModelHookPayload(payload);
  } catch {
    // Always fail silently without disrupting Antigravity
  }
  process.stdout.write('{}');
}

function isDirectEntrypoint(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return false;
  }
}

if (isDirectEntrypoint(import.meta.url)) {
  void main();
}
