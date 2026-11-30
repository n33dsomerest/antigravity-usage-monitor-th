import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { processActiveModelHookPayload } from '../../../hooks/active-model-hook.mjs';
import {
  LIVE_STATE_STALE_MS,
  analyzeOrchestratorTranscriptLines,
  parseActiveModelIdentity,
  resolveConversationActiveModel,
} from '../backend/orchestrator-tracker.mjs';
import {
  DEFAULT_HOVER_MODULES,
  HOVER_MODULES_SCHEMA_VERSION,
  OVERVIEW_MODULE_KEYS,
  normalizeFullSettings,
} from '../backend/settings-schema.mjs';
import { RELEASE_REPO_SLUG } from '../backend/plugin-updater.mjs';

test('parseActiveModelIdentity resolves placeholders, slugs, effort labels, and rejects generic names', () => {
  const neon = parseActiveModelIdentity('MODEL_PLACEHOLDER_M535');
  assert.equal(neon.baseModel, 'Gemini 4 Neon');
  assert.equal(neon.effortLabel, 'XHigh');
  assert.equal(neon.displayName, 'Gemini 4 Neon (XHigh)');

  const hydro = parseActiveModelIdentity('gemini-4-hydrogen-high');
  assert.equal(hydro.baseModel, 'Gemini 4 Hydrogen');
  assert.equal(hydro.effortLabel, 'High');

  const worker = parseActiveModelIdentity('MODEL_PLACEHOLDER_M669');
  assert.equal(worker.baseModel, 'Gemini 4 Hydrogen');
  assert.equal(worker.effortLabel, 'High');

  assert.equal(parseActiveModelIdentity('orchestrator'), null);
  assert.equal(parseActiveModelIdentity('auto'), null);
  assert.equal(parseActiveModelIdentity(''), null);
});

test('analyzeOrchestratorTranscriptLines tracks Plan -> Execute -> Review handoffs and ignores <plan> body false positives', () => {
  const result = analyzeOrchestratorTranscriptLines([
    { step_index: 0, type: 'USER_INPUT', content: '<USER_REQUEST>Build Active Model card</USER_REQUEST>' },
    {
      step_index: 1,
      type: 'PLANNER_RESPONSE',
      model: 'gemini-4-neon-xhigh',
      input_tokens: 12000,
      output_tokens: 600,
      tool_calls: [{ name: 'exit_plan_mode', args: { plan: 'Handle [plan review] carefully' } }],
    },
    {
      step_index: 2,
      type: 'SYSTEM_MESSAGE',
      content: 'Plan mode is off: this turn runs on the execution model.\n<plan>\nHandle [plan review] carefully\n</plan>',
    },
    {
      step_index: 3,
      type: 'PLANNER_RESPONSE',
      model: 'gemini-4-hydrogen-high',
      input_tokens: 24000,
      output_tokens: 400,
      tool_calls: [{ name: 'run_command', args: { CommandLine: 'npm test' } }],
    },
  ]);

  assert.equal(result.isOrchestrated, true);
  assert.equal(result.currentPhase, 'execute');
  assert.equal(result.callsInPhase, 1);
  assert.equal(result.latestModelStep.ident.baseModel, 'Gemini 4 Hydrogen');
  assert.equal(result.latestModelStep.ident.effortLabel, 'High');
  assert.equal(result.handoffFrom.kind, 'model');
  assert.equal(result.handoffFrom.displayName, 'Gemini 4 Neon (XHigh)');
  assert.equal(result.handoffFrom.phase, 'plan');
  assert.equal(result.lastTool, 'run_command');

  const reviewResult = analyzeOrchestratorTranscriptLines([
    { step_index: 0, type: 'USER_INPUT', content: 'Implement X' },
    {
      step_index: 1,
      type: 'PLANNER_RESPONSE',
      model: 'gemini-4-neon-xhigh',
      input_tokens: 10000,
      output_tokens: 500,
      tool_calls: [{ name: 'exit_plan_mode', args: { plan: 'Step 1' } }],
    },
    {
      step_index: 2,
      type: 'PLANNER_RESPONSE',
      model: 'gemini-4-hydrogen-high',
      input_tokens: 18000,
      output_tokens: 300,
    },
    { step_index: 3, type: 'SYSTEM_MESSAGE', content: '[plan review due]' },
    {
      step_index: 4,
      type: 'PLANNER_RESPONSE',
      model: 'gemini-4-neon-xhigh',
      input_tokens: 22000,
      output_tokens: 400,
    },
  ]);
  assert.equal(reviewResult.currentPhase, 'review');
  assert.equal(reviewResult.latestModelStep.ident.baseModel, 'Gemini 4 Neon');
  assert.equal(reviewResult.handoffFrom.displayName, 'Gemini 4 Hydrogen (High)');
});

test('silent hook writes atomic live-state.json without injecting chat steps and integrates with resolveConversationActiveModel', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'ag-active-model-test-'));
  try {
    const liveFile = join(dir, 'live-state.json');
    const transcriptFile = join(dir, 'transcript.jsonl');
    const cid = '11111111-2222-3333-4444-555555555555';

    writeFileSync(
      transcriptFile,
      [
        JSON.stringify({ step_index: 0, type: 'USER_INPUT', content: 'Refactor auth' }),
        JSON.stringify({
          step_index: 1,
          type: 'PLANNER_RESPONSE',
          model: 'gemini-4-neon-xhigh',
          input_tokens: 10000,
          output_tokens: 400,
          tool_calls: [{ name: 'exit_plan_mode', args: { plan: 'Step 1' } }],
        }),
      ].join('\n'),
      'utf8'
    );

    const outPre = await processActiveModelHookPayload(
      {
        hookEventName: 'PreInvocation',
        conversationId: cid,
        modelName: 'gemini-4-hydrogen-high',
        transcriptPath: transcriptFile,
      },
      liveFile
    );
    assert.deepEqual(outPre, {});

    const liveSnapshot = JSON.parse(readFileSync(liveFile, 'utf8'));
    assert.equal(liveSnapshot.conversations[cid].isRunning, true);
    assert.equal(liveSnapshot.conversations[cid].model, 'gemini-4-hydrogen-high');
    assert.equal(liveSnapshot.conversations[cid].phase, 'execute');

    const resolvedRunning = resolveConversationActiveModel({
      cascadeId: cid,
      isRunning: true,
      transcriptPath: transcriptFile,
      liveStateSnapshot: liveSnapshot,
      subagentSummaries: [
        {
          cascadeId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
          isRunning: true,
          agentRole: 'Code Researcher',
          activeModelUpstream: 'gemini-3.8-flash',
        },
      ],
    });

    assert.equal(resolvedRunning.isRunning, true);
    assert.equal(resolvedRunning.isEmpty, false);
    assert.equal(resolvedRunning.isOrchestrated, true);
    assert.equal(resolvedRunning.baseModel, 'Gemini 4 Hydrogen');
    assert.equal(resolvedRunning.effortLabel, 'High');
    assert.equal(resolvedRunning.phase, 'execute');
    assert.equal(resolvedRunning.source, 'hook');
    assert.equal(resolvedRunning.handoffFrom?.displayName, 'Gemini 4 Neon (XHigh)');
    assert.equal(resolvedRunning.runningSubagents.length, 1);
    assert.equal(resolvedRunning.runningSubagents[0].role, 'Code Researcher');
    assert.equal(resolvedRunning.runningSubagents[0].baseModel, 'Gemini 3.8 Flash');

    // Stop hook marks session idle cleanly
    const outStop = await processActiveModelHookPayload(
      {
        hookEventName: 'Stop',
        conversationId: cid,
        modelName: 'orchestrator',
        transcriptPath: transcriptFile,
      },
      liveFile
    );
    assert.deepEqual(outStop, {});
    const afterStop = JSON.parse(readFileSync(liveFile, 'utf8'));
    assert.equal(afterStop.conversations[cid].isRunning, false);

    // Stale running hook older than LIVE_STATE_STALE_MS is treated as not live
    const staleResolved = resolveConversationActiveModel({
      cascadeId: cid,
      isRunning: false,
      transcriptPath: transcriptFile,
      liveStateSnapshot: {
        conversations: {
          [cid]: {
            isRunning: true,
            model: 'gemini-4-hydrogen-high',
            phase: 'execute',
            updatedAtMs: Date.now() - LIVE_STATE_STALE_MS - 10_000,
          },
        },
      },
    });
    assert.equal(staleResolved.isRunning, false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('settings schema registers active_model, migrates legacy default hoverModules once, and preserves explicit user choices', () => {
  assert.ok(OVERVIEW_MODULE_KEYS.includes('active_model'));
  assert.deepEqual(DEFAULT_HOVER_MODULES, ['active_model', 'context', 'quotas']);

  const migrated = normalizeFullSettings({ hoverModules: ['context', 'quotas'] });
  assert.deepEqual(migrated.hoverModules, ['active_model', 'context', 'quotas']);
  assert.equal(migrated.hoverModulesVersion, HOVER_MODULES_SCHEMA_VERSION);

  const userDisabled = normalizeFullSettings({
    hoverModulesVersion: HOVER_MODULES_SCHEMA_VERSION,
    hoverModules: ['context', 'quotas'],
  });
  assert.deepEqual(userDisabled.hoverModules, ['context', 'quotas']);

  assert.equal(RELEASE_REPO_SLUG, 'n33dsomerest/antigravity-usage-monitor-th');
});
