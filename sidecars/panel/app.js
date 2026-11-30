(() => {
'use strict';

// --- src/icons/svgRegistry.js ---
/**
 * @fileoverview Pure vector SVG icon registry (16x16 grid).
 * Strictly zero emoji characters anywhere in the codebase.
 */

const SVG_ICON_DEFS = Object.freeze({
  pulse: [
    { tag: 'path', attrs: { d: 'M1.5 8h2.5l2.2-5.5 3.6 11 2.2-5.5h2.5' } },
  ],
  bolt: [
    { tag: 'path', attrs: { d: 'M9.2 1.5L3.5 9h4.2l-.9 5.5L12.5 7H8.3l.9-5.5z' } },
  ],
  refresh: [
    { tag: 'path', attrs: { d: 'M13.5 8a5.5 5.5 0 1 1-1.4-3.7' } },
    { tag: 'path', attrs: { d: 'M13.5 2.2v2.6h-2.6' } },
  ],
  check: [
    { tag: 'path', attrs: { d: 'M3 8.5l3.2 3.2L13 4.8' } },
  ],
  warning: [
    { tag: 'path', attrs: { d: 'M8 2.2L1.8 13.2h12.4L8 2.2z' } },
    { tag: 'path', attrs: { d: 'M8 6.2v3.4' } },
    { tag: 'circle', attrs: { cx: '8', cy: '11.5', r: '0.6', fill: 'currentColor', stroke: 'none' } },
  ],
  'chevron-down': [
    { tag: 'path', attrs: { d: 'M4 6.2l4 4 4-4' } },
  ],
  'chevron-up': [
    { tag: 'path', attrs: { d: 'M4 9.8l4-4 4 4' } },
  ],
  'chevron-right': [
    { tag: 'path', attrs: { d: 'M6.2 4l4 4-4 4' } },
  ],
  'chevron-left': [
    { tag: 'path', attrs: { d: 'M9.8 4l-4 4 4 4' } },
  ],
  layers: [
    { tag: 'path', attrs: { d: 'M8 2L2 5.2 8 8.4l6-3.2L8 2z' } },
    { tag: 'path', attrs: { d: 'M2 8.2L8 11.4l6-3.2' } },
    { tag: 'path', attrs: { d: 'M2 11.2L8 14.4l6-3.2' } },
  ],
  'chart-bar': [
    { tag: 'path', attrs: { d: 'M2 13.5h12' } },
    { tag: 'path', attrs: { d: 'M4.5 13.5V7.5' } },
    { tag: 'path', attrs: { d: 'M8 13.5V2.5' } },
    { tag: 'path', attrs: { d: 'M11.5 13.5V5.2' } },
  ],
  table: [
    { tag: 'rect', attrs: { x: '2', y: '2.5', width: '12', height: '11', rx: '1.5' } },
    { tag: 'path', attrs: { d: 'M2 6.2h12' } },
    { tag: 'path', attrs: { d: 'M6.2 6.2v7.3' } },
  ],
  sliders: [
    { tag: 'path', attrs: { d: 'M2 3.5h2M7 3.5h7' } },
    { tag: 'path', attrs: { d: 'M2 8h7M12 8h2' } },
    { tag: 'path', attrs: { d: 'M2 12.5h3.3M8.3 12.5H14' } },
    { tag: 'circle', attrs: { cx: '5.5', cy: '3.5', r: '1.5' } },
    { tag: 'circle', attrs: { cx: '10.5', cy: '8', r: '1.5' } },
    { tag: 'circle', attrs: { cx: '6.8', cy: '12.5', r: '1.5' } },
  ],
  calendar: [
    { tag: 'rect', attrs: { x: '2.2', y: '3.2', width: '11.6', height: '10.6', rx: '1' } },
    { tag: 'path', attrs: { d: 'M5.2 1.8v2.4M10.8 1.8v2.4M2.2 6.5h11.6' } },
  ],
  clock: [
    { tag: 'circle', attrs: { cx: '8', cy: '8', r: '5.8' } },
    { tag: 'path', attrs: { d: 'M8 4.8v3.5l2.4 1.5' } },
  ],
  plus: [
    { tag: 'path', attrs: { d: 'M8 3.5v9M3.5 8h9' } },
  ],
  minus: [
    { tag: 'path', attrs: { d: 'M3.5 8h9' } },
  ],
  dot: [
    { tag: 'circle', attrs: { cx: '8', cy: '8', r: '5', fill: 'currentColor', stroke: 'none' } },
  ],
  'arrow-down': [
    { tag: 'path', attrs: { d: 'M8 2.8v10.4M4.2 9.4L8 13.2l3.8-3.8' } },
  ],
  'arrow-up': [
    { tag: 'path', attrs: { d: 'M8 13.2V2.8M4.2 6.6L8 2.8l3.8 3.8' } },
  ],
  dock: [
    { tag: 'rect', attrs: { x: '1.8', y: '2.5', width: '12.4', height: '11', rx: '1.5' } },
    { tag: 'path', attrs: { d: 'M1.8 6h12.4' } },
    { tag: 'path', attrs: { d: 'M9.2 4.25h3.2' } },
  ],
  close: [
    { tag: 'path', attrs: { d: 'M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6' } },
  ],
  grip: [
    { tag: 'circle', attrs: { cx: '6', cy: '4', r: '1.05', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '10', cy: '4', r: '1.05', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '6', cy: '8', r: '1.05', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '10', cy: '8', r: '1.05', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '6', cy: '12', r: '1.05', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '10', cy: '12', r: '1.05', fill: 'currentColor', stroke: 'none' } },
  ],
});

// --- src/icons/SvgIcon.js ---
/**
 * @fileoverview Dynamic SVG icon component and incremental icon patcher.
 */


const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgIcon(name, { size = 14, className = '' } = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  if (className) {
    svg.setAttribute('class', `svg-icon ${className}`.trim());
  } else {
    svg.setAttribute('class', 'svg-icon');
  }
  patchSvgIcon(svg, name);
  return svg;
}

function patchSvgIcon(svgEl, name) {
  if (!svgEl || svgEl.dataset?.iconName === name) return false;
  if (svgEl.dataset) {
    svgEl.dataset.iconName = name;
  }
  while (svgEl.firstChild) {
    svgEl.removeChild(svgEl.firstChild);
  }
  const shapes = SVG_ICON_DEFS[name] || SVG_ICON_DEFS.dot;
  for (const shape of shapes) {
    const child = document.createElementNS(SVG_NS, shape.tag);
    for (const [k, v] of Object.entries(shape.attrs)) {
      child.setAttribute(k, v);
    }
    svgEl.appendChild(child);
  }
  return true;
}

// --- src/core/reactive.js ---
/**
 * @fileoverview Fine-grained reactive store with async microtask batching
 * and structural slice comparison to prevent full-page re-renders.
 */

const pendingJobs = new Set();
let isFlushPending = false;

function scheduleAsyncJob(job) {
  pendingJobs.add(job);
  if (!isFlushPending) {
    isFlushPending = true;
    queueMicrotask(flushAsyncJobs);
  }
}

function flushAsyncJobs() {
  isFlushPending = false;
  const jobs = Array.from(pendingJobs);
  pendingJobs.clear();
  for (const job of jobs) {
    job();
  }
}

function isShallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!Object.is(a[i], b[i])) return false;
    }
    return true;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, k) || !Object.is(a[k], b[k])) {
      return false;
    }
  }
  return true;
}

function createReactiveStore(initialState) {
  let state = { ...initialState };
  const subscribers = new Set();

  function getState() {
    return state;
  }

  function notifyAll() {
    for (const sub of Array.from(subscribers)) {
      if (!subscribers.has(sub)) continue;
      const nextSlice = sub.selector(state);
      const equal = sub.compare(sub.lastSlice, nextSlice);
      if (!equal) {
        const prevSlice = sub.lastSlice;
        sub.lastSlice = nextSlice;
        sub.listener(nextSlice, prevSlice);
      }
    }
  }

  function setState(patchOrUpdater, { sync = false } = {}) {
    const patch = typeof patchOrUpdater === 'function' ? patchOrUpdater(state) : patchOrUpdater;
    if (!patch || typeof patch !== 'object') return;

    let changed = false;
    const nextState = { ...state };
    for (const [k, v] of Object.entries(patch)) {
      if (!Object.is(state[k], v)) {
        nextState[k] = v;
        changed = true;
      }
    }
    if (!changed) {
      return;
    }
    state = nextState;

    if (sync) {
      notifyAll();
    } else {
      scheduleAsyncJob(notifyAll);
    }
  }

  function subscribe(selector, listener, { immediate = true, compare = isShallowEqual } = {}) {
    const initialSlice = selector(state);
    const sub = {
      selector,
      listener,
      compare,
      lastSlice: initialSlice,
    };
    subscribers.add(sub);
    if (immediate) {
      listener(initialSlice, undefined);
    }
    return () => {
      subscribers.delete(sub);
    };
  }

  return {
    getState,
    setState,
    subscribe,
  };
}

// --- src/i18n/en-US.js ---
/**
 * @fileoverview English (en-US) dictionary for Antigravity Usage & Speed Monitor.
 * Zero emoji characters.
 */

const I18N_MESSAGES_EN_US = Object.freeze({
  // Top Navigation
  'nav.overview': 'Live',
  'nav.consumption': 'Usage',
  'nav.steps': 'Steps',
  'nav.settings': 'Settings',

  // Top Session Header
  'header.followLatest': 'Follow Latest Session',
  'header.currentWindowNamed': 'Current ({title})',
  'header.latestNamed': 'Latest ({title})',
  'header.lockedSession': 'Pinned Session ({id})',
  'header.lockedMeta': 'Pinned',
  'header.convMetaWithSubs': 'Main {main} · {subs} sub ({total} steps)',
  'header.convMetaSteps': '{count} steps',
  'header.hasUpdate': 'Update',
  'header.upgradeToVer': 'Update v{ver}',
  'header.upgrading': 'Updating…',
  'header.ariaUpdate': 'New version available, click to update',
  'header.ariaRefresh': 'Refresh telemetry',
  'header.statusSyncing': 'Syncing',
  'header.statusSynced': 'Synced',
  'header.statusRetrying': 'Retrying',
  'header.statusGenerating': 'Running{suffix}',
  'header.statusQuotaCached': 'Quota Cached',
  'header.statusQuotaOffline': 'Quota Offline',
  'header.statusLive': 'Live 2s',

  // Formatters & Common Labels
  'fmt.pending': 'N/A',
  'fmt.speedIncomplete': 'Incomplete timing',
  'fmt.speedCanceled': 'Canceled',
  'fmt.speedCompactionTimingUnavailable': 'Untimed compaction',
  'fmt.speedInvalidOutput': 'No valid output',
  'fmt.speedInconsistent': 'Invalid timing',
  'fmt.speedShort': 'Too brief (<0.5s)',
  'fmt.speedLegacy': 'Legacy cached',
  'fmt.sampleSteps': '{valid}/{total} steps',
  'fmt.resetUnknown': 'Unknown reset',
  'fmt.resetSoon': 'Resetting soon',
  'fmt.resetUnder1m': 'Resets in <1m',
  'fmt.resetDaysHours': 'Resets in {d}d {h}h',
  'fmt.resetHoursMins': 'Resets in {h}h {m}m',
  'fmt.resetMins': 'Resets in {m}m',
  'fmt.selectTime': 'Select time',
  'fmt.unknownModel': 'Unknown model',
  'fmt.compactionSuffix': '·compact',
  'fmt.mainAgent': 'Main Agent',
  'fmt.mainBadge': 'Main',
  'fmt.subAgent': 'Subagent',
  'fmt.subBadge': 'S{index}',
  'fmt.subBadgeShort': 'Sub',
  'fmt.selectedCount': '{count} {unit} selected',
  'fmt.selectedListTitle': 'Selected ({count}): {names}',
  'fmt.selectPlaceholder': 'Select',

  // Capsule & Multi-Session Overlay
  'capsule.ariaMonitor': 'Usage & Speed Monitor',
  'capsule.ariaMulti': 'Active Sessions Overview',
  'capsule.multiZero': '0 active',
  'capsule.multiRunning': '{count} active',
  'capsule.multiRunningWithSubs': '{count} active · {subs} sub',
  'capsule.tpsRunning': 'Running',
  'capsule.tpsIdle': 'Idle',
  'capsule.quotaLeft': '{pct}% left',
  'capsule.quotaUnknown': '--% left',
  'capsule.newVersion': 'Update',
  'capsule.updating': 'Updating…',
  'capsule.ariaUpdateTitle': 'New version available, click to update',
  'capsule.hoverNewVer': 'Update v{ver} available',
  'capsule.hoverNewVerGeneric': 'New version available',
  'capsule.hoverUpdateHintTopbar': 'Click v{ver} in titlebar to update',
  'capsule.hoverUpdateHintComposer': 'Click v{ver} badge to update',
  'capsule.hoverUpdateHintTopbarGeneric': 'Click update badge in titlebar',
  'capsule.hoverUpdateHintComposerGeneric': 'Click update badge to install',
  'multi.title': 'Active Sessions',
  'multi.ariaDialog': 'Active Sessions Panel',
  'multi.pinned': 'Pinned',
  'multi.loading': 'Loading...',
  'multi.empty': 'No active running sessions',
  'multi.allIdle': 'All idle',
  'multi.metaWithSubs': '{main} main · {subs} subagents active',
  'multi.metaMainOnly': '{main} sessions active',
  'multi.hereTag': 'Here',
  'multi.inspectSessionTitle': 'Inspect session in monitor: {title}',

  // Live Overview & Widgets
  'module.active_model': 'Active Model',
  'module.metrics': 'Live Metrics',
  'module.context': 'Context Window',
  'module.quotas': 'Available Quotas',
  'module.live_tasks': 'Live Running Tasks',

  // Active Model Widget
  'activeModel.running': 'Running',
  'activeModel.runningElapsed': 'Running · {elapsed}',
  'activeModel.lastRan': 'Last ran',
  'activeModel.lastRanAgo': 'Last ran · {ago}',
  'activeModel.waitingShort': 'Waiting',
  'activeModel.waitingPrompt': 'Waiting for prompt...',
  'activeModel.detecting': 'Detecting model...',
  'activeModel.justNow': 'just now',
  'activeModel.agoSec': '{sec}s ago',
  'activeModel.agoMin': '{min}m ago',
  'activeModel.agoHour': '{hour}h ago',
  'activeModel.agoDay': '{day}d ago',
  'activeModel.phase.plan': 'Plan',
  'activeModel.phase.execute': 'Execute',
  'activeModel.phase.review': 'Review',
  'activeModel.phase.direct': 'Direct',
  'activeModel.after.plan': 'after planning',
  'activeModel.after.execute': 'after execution',
  'activeModel.after.review': 'after review',
  'activeModel.after.direct': 'from previous',
  'activeModel.handoffFrom': 'Handed off from {model} ({after})',
  'activeModel.activityRunning': 'Running {activity}',
  'activeModel.lastTool': 'Last: {activity}',
  'activeModel.callsInPhase': '{count} calls in phase',
  'activeModel.subagentOne': '+1 Subagent: {detail}',
  'activeModel.subagentMany': '+{count} Subagents: {detail} (+{extra})',

  // Capsule Slot Metric Options
  'capMetric.context': 'Context Usage (%)',
  'capMetric.tps': 'Output Speed (TPS)',
  'capMetric.ttft': 'First Token Latency (TTFT)',
  'capMetric.avg_tps': 'Avg Speed (Avg TPS)',
  'capMetric.cost': 'Step Cost ($)',
  'capMetric.session_cost': 'Session Cost ($)',
  'capMetric.cache_hit': 'Cache Hit Rate (%)',
  'capMetric.session_tokens': 'Session Tokens',
  'capMetric.quota_auto': 'Auto Tightest Quota',
  'capMetric.gemini_cycle': 'Gemini 5h ↔ Weekly',
  'capMetric.gemini_5h': 'Gemini 5h Quota',
  'capMetric.gemini_weekly': 'Gemini Weekly Quota',
  'capMetric.claude_cycle': 'Claude 5h ↔ Weekly',
  'capMetric.claude_5h': 'Claude 5h Quota',
  'capMetric.claude_weekly': 'Claude Weekly Quota',

  // Overview Matrix Metric Options & Cells
  'ovMetric.tps': 'Output Speed',
  'ovMetric.ttft': 'First Token',
  'ovMetric.avg_tps': 'Avg Speed',
  'ovMetric.step_cost': 'Step Cost',
  'ovMetric.session_cost': 'Session Cost',
  'ovMetric.cache_hit': 'Cache Hit',
  'ovMetric.session_tokens': 'Session Tokens',
  'ovMetric.context_usage': 'Context Usage',
  'ovMetric.quota_tightest': 'Tightest Quota',
  'ovMetric.subAvgTtft': 'Avg {val}',
  'ovMetric.subAvgCache': 'Avg {val}',
  'ovMetric.subValidSamples': 'Valid {samples}',
  'ovMetric.subTotalCost': 'Total {cost}',
  'ovMetric.subStepCost': 'Step {cost}',
  'ovMetric.subInOutTokens': 'In {inTok} · Out {outTok}',
  'ovMetric.subCtxRatio': '{used} / {limit}',
  'ovMetric.subQuotaPool': '{label}',
  'ovMetric.subQuotaPending': 'Waiting for quota sync',

  // Context Window Widget
  'ctx.followActive': 'Follow Active ({badge})',
  'ctx.followActiveTitle': 'Automatically inspect the active or running agent context window',
  'ctx.expandMore': '+{count} More ▾',
  'ctx.expandMoreTitle': 'Expand all {count} subagent context pills',
  'ctx.collapse': 'Less ▴',
  'ctx.collapseTitle': 'Collapse extra subagent pills',
  'ctx.ch.assistant': 'Assistant',
  'ctx.ch.assistantTitle': 'Model reasoning, responses, and tool call arguments',
  'ctx.ch.toolResults': 'Tool Results',
  'ctx.ch.toolResultsTitle': 'File reads, terminal outputs, and tool execution results',
  'ctx.ch.userInput': 'User Input',
  'ctx.ch.userInputTitle': 'User messages and uploaded attachments',
  'ctx.ch.subagent': 'Subagent',
  'ctx.ch.subagentTitle': 'Subagent reports and background task notifications',
  'ctx.ch.checkpoint': 'Checkpoint',
  'ctx.ch.checkpointTitle': 'Compacted conversation checkpoint summaries',
  'ctx.ch.systemPrompt': 'System Prompt',
  'ctx.ch.systemPromptTitle': 'Core identity, sandbox, artifact, and environment prompts',
  'ctx.ch.systemTools': 'System Tools',
  'ctx.ch.systemToolsTitle': 'Built-in tool schema declarations',
  'ctx.ch.mcpTools': 'MCP Tools',
  'ctx.ch.mcpToolsTitle': 'MCP external server tool and resource schemas',
  'ctx.ch.skills': 'Skills',
  'ctx.ch.skillsTitle': 'Installed Skills index and instructions',
  'ctx.ch.userRules': 'User Rules',
  'ctx.ch.userRulesTitle': 'Global and workspace custom user_rules',

  // Quota Pools Widget
  'quota.weeklyShort': 'Weekly',
  'quota.weeklyPool': 'Weekly ({pool})',
  'quota.loading': 'Loading...',
  'quota.failed': 'Unavailable (--%)',
  'quota.usedAndLeft': '{reset} · Used {used}% ({rem}% left)',
  'quota.cycle5hTitle': 'Current 5h cycle ({pool}): {tok} Tokens · {cost} · {calls} calls',
  'quota.cycleWkCustomTitle': 'Current calendar week: {tok} Tokens · {cost} · {calls} calls',
  'quota.cycleWkPoolTitle': 'Current weekly cycle ({pool}): {tok} Tokens · {cost} · {calls} calls',
  'quota.footTokensCustom': 'Week Total: {tok} ({cost})',
  'quota.footTokensCycle': 'Cycle Total: {tok} ({cost})',
  'quota.footCredits': 'AI Credits: {credits}',
  'quota.footCallsCustom': 'Week Calls: {calls}',
  'quota.footCallsCycle': 'Cycle Calls: {calls}',
  'quota.footTipCustom': 'Counted since Monday 00:00 local time',
  'quota.footTipCycle': 'Summed across each quota pool weekly reset window',

  // Live Activity Widget
  'live.currentSession': 'Current Session',
  'live.switchSessionTitle': 'Switch monitor to session: {title}',
  'live.thinking': 'Thinking',
  'live.running': 'Running',
  'live.done': 'Done',
  'live.doneWithSteps': 'Done ({steps} steps)',
  'live.subToggleRunning': 'Subagents {run}/{total} {arrow}',
  'live.subToggleIdle': 'Subagents ({total}) {arrow}',
  'live.subCollapseTitle': 'Collapse subagent list',
  'live.subExpandTitle': 'Expand subagent activity list',

  // Consumption View
  'cons.rangeToday': 'Today',
  'cons.range24h': '24h',
  'cons.range7d': '7d',
  'cons.range14d': '14d',
  'cons.range30d': '30d',
  'cons.rangeAll': 'All',
  'cons.rangeCustom': 'Custom',
  'cons.rangeAria': 'Usage statistics time range',
  'cons.applyFilter': 'Apply',
  'cons.rangeTo': 'to',
  'cons.overviewTitle': 'Usage Overview',
  'cons.totalTokens': 'Total Tokens',
  'cons.estCost': 'Est. Cost',
  'cons.cacheHitRate': 'Cache Hit Rate',
  'cons.callsCount': '{calls} calls',
  'cons.cacheHitTokens': 'Hit {tokens}',
  'cons.newInput': 'New Input',
  'cons.uncachedInput': 'Uncached input',
  'cons.cacheRead': 'Cache Read',
  'cons.savedCost': 'Saved {cost}',
  'cons.outputUsage': 'Output',
  'cons.replyAndThink': 'Reply {resp} · Think {think}',
  'cons.trendTitle': 'Usage Trend',
  'cons.allTime': 'All Time',
  'cons.trendHeatmapHint': 'Daily ({days}d) · Hover for details',
  'cons.trendPointsHintHourly': 'Hourly ({points} pts) · Hover for details',
  'cons.trendPointsHintDaily': 'Daily ({points} pts) · Hover for details',
  'cons.topModels': 'Top Models',
  'cons.clientSources': 'Client Sources',
  'cons.monthlyTitle': 'Monthly Breakdown',
  'cons.monthLabel': 'M{m}',
  'cons.legInput': 'Input',
  'cons.legCache': 'Cache',
  'cons.legOutput': 'Output',
  'cons.legThinking': 'Think',
  'cons.footInput': 'In ',
  'cons.footCache': 'Cache ',
  'cons.footOutput': 'Out ',
  'cons.footThinking': 'Think ',
  'cons.footCalls': 'Calls ',

  // Steps Detail View & Step Column Registry
  'steps.title': 'Step Records',
  'steps.tabSteps': 'Steps ({count})',
  'steps.tabStepsFiltered': 'Steps ({filtered}/{total})',
  'steps.tabModels': 'Analytics',
  'steps.allAgents': 'All Agents',
  'steps.allModels': 'All Models',
  'steps.selectModel': 'Select Model',
  'steps.unitAgent': 'agents',
  'steps.unitModel': 'models',
  'steps.lineTitle': 'Session Timeline',
  'steps.fitTitle': 'Trend Fit',
  'steps.modelsTitle': 'Model Summary',
  'steps.modelsEmpty': 'No model calls in current scope',
  'steps.metricTotalTokens': 'Tokens',
  'steps.metricContext': 'Context',
  'steps.metricTps': 'TPS',
  'steps.metricTtft': 'TTFT',
  'steps.metricCache': 'Cache',
  'steps.metricCost': 'Cost',
  'steps.badgeBackAll': 'Click to return to All Agents',
  'steps.badgeFilterAgent': 'Click to filter {agent} (Ctrl/Shift-click to multi-select)',
  'steps.ctxTitle': 'Context {ctx} · Thinking {think} · Reply {resp}',
  'steps.ioCacheTitle': 'New In {inPart} · Out {outPart} · Cache Read {cachePart}',
  'steps.tokSeg.context.th': 'Ctx',
  'steps.tokSeg.context.tip': 'Context',
  'steps.tokSeg.in.th': 'In',
  'steps.tokSeg.in.tip': 'New In',
  'steps.tokSeg.out.th': 'Out',
  'steps.tokSeg.out.tip': 'Output',
  'steps.tokSeg.cache.th': 'Cache',
  'steps.tokSeg.cache.tip': 'Cache Read',
  'steps.tokSeg.think.th': 'Think',
  'steps.tokSeg.think.tip': 'Thinking',
  'steps.tokSeg.reply.th': 'Reply',
  'steps.tokSeg.reply.tip': 'Reply',
  'steps.tokSeg.total.th': 'Total',
  'steps.tokSeg.total.tip': 'Total',
  'steps.modelCallsShare': '{calls} calls · {pct}%',
  'steps.modelCallsOnly': '{calls} calls',
  'steps.modelsSummaryPrefix': '{count} models · ',
  'steps.modelPerfFoot': 'Avg {tps} · TTFT {ttft} · Cache {cache}%',
  'steps.modelSplitFoot': 'In {inTok} · Cache {cacheTok} · Think {thinkTok} · Out {respTok}',
  'steps.fitActiveCardTitle': '{title} (Active in Trend Fit; Ctrl/Shift-click to compare)',
  'steps.fitInactiveCardTitle': 'Click to inspect {text} in Trend Fit (Ctrl/Shift-click to compare)',
  'steps.turnMediaOnly': '[Media Attachment]',
  'steps.turnMediaSuffix': '[Media]',

  // Step Table Columns (Headers & Option Labels)
  'stepCol.step.th': 'Step',
  'stepCol.step.opt': 'Step Number (#)',
  'stepCol.time.th': 'Time',
  'stepCol.time.opt': 'Timestamp (HH:mm:ss)',
  'stepCol.model.th': 'Model',
  'stepCol.model.opt': 'Model',
  'stepCol.tps.th': 'Speed',
  'stepCol.tps.opt': 'Output Speed (TPS)',
  'stepCol.ttft.th': 'TTFT',
  'stepCol.ttft.opt': 'First Token (TTFT)',
  'stepCol.duration.th': 'Time(s)',
  'stepCol.duration.opt': 'Total Duration (s)',
  'stepCol.tokens_combo.th': 'Ctx / Think / Reply',
  'stepCol.tokens_combo.opt': 'Ctx / Think / Reply (Combo)',
  'stepCol.tokens_io_cache.th': 'In / Out / Cache',
  'stepCol.tokens_io_cache.opt': 'In / Out / Cache (Combo)',
  'stepCol.tokens_custom.opt': 'Custom Combo ({fmt})',
  'stepCol.input_tokens.th': 'Input',
  'stepCol.input_tokens.opt': 'New Input Tokens',
  'stepCol.cache_tokens.th': 'CacheTok',
  'stepCol.cache_tokens.opt': 'Cache Read Tokens',
  'stepCol.output_tokens.th': 'Output',
  'stepCol.output_tokens.opt': 'Total Output Tokens',
  'stepCol.cache.th': 'Cache',
  'stepCol.cache.opt': 'Cache Hit Rate (%)',
  'stepCol.cost.th': 'Cost',
  'stepCol.cost.opt': 'Step Cost ($)',

  // Preferences (3-Tab Modular Settings)
  'settings.subTab.general': 'General',
  'settings.subTab.structure': 'Structure',
  'settings.subTab.account': 'Account',
  'settings.subTab.other': 'Other',
  'settings.account.current': 'Current account',
  'settings.account.signedOut': 'Signed out',
  'settings.account.unknown': 'Account status unavailable',
  'settings.account.email': 'Account email',
  'settings.account.credential': 'OAuth credential',
  'settings.account.importHint': 'Paste an Antigravity refresh token or OAuth JSON containing a refresh_token. The account email is verified and the credential is encrypted on this device.',
  'settings.account.save': 'Import credential',
  'settings.account.capture': 'Save current credential',
  'settings.account.reload': 'Refresh list',
  'settings.account.switch': 'Switch',
  'settings.account.remove': 'Remove',
  'settings.account.active': 'In use',
  'settings.account.written': 'Credential written',
  'settings.account.pending': 'The credential for {email} was written. If Antigravity stays on the previous account, reopen it.',
  'settings.account.savedCredentials': 'Saved credentials',
  'settings.account.empty': 'No saved credentials.',
  'settings.account.loading': 'Loading saved credentials…',
  'settings.account.saved': 'Credential saved.',
  'settings.account.removed': 'Saved credential removed.',
  'settings.account.switched': 'Account switched. Refreshing the current quota.',
  'settings.account.switching': 'Replacing the credential and confirming the active account…',
  'settings.account.verifying': 'Verifying the credential owner…',
  'settings.account.loadQuota': 'Check quota',
  'settings.account.loadingQuota': 'Checking quota for this credential…',
  'settings.account.emptyCredentialQuota': 'There are no quota pools to display for this account.',
  'settings.account.quota': 'Quota remaining by pool',
  'settings.account.quota5h': '5 hours {percent}%',
  'settings.account.quotaWeekly': 'Weekly {percent}%',
  'settings.account.noQuota': 'Quota pools are unavailable for the current account.',
  'settings.account.quotaStale': 'Quota refresh failed. Showing the last data for the current account.',
  'settings.account.unsupported': 'Credential switching currently supports Antigravity shared sign-in on Windows.',
  'settings.account.invalidEmail': 'Select a saved account first.',
  'settings.account.invalidCredential': 'Enter a valid Antigravity OAuth credential for a personal account.',
  'settings.account.credentialTooLarge': 'The credential exceeds the Windows Credential Manager limit of 2560 bytes.',
  'settings.account.notFound': 'This credential was removed. Refresh the list.',
  'settings.account.noCurrentCredential': 'The shared credential for the current account is unavailable.',
  'settings.account.busy': 'Another window is updating credentials. Try again shortly.',
  'settings.account.storeFailed': 'The credential operation failed. Try again.',
  'settings.account.rollbackFailed': 'Writing and restoring the credential both failed. Check the active account in Antigravity before continuing.',
  'settings.account.credentialAccessDenied': 'Windows denied access to Credential Manager. Open Antigravity in your Windows user session and try again.',
  'settings.account.credentialChanged': 'This credential was updated in another window. Refresh the list and try again.',
  'settings.account.credentialRejected': 'Google rejected this credential. Check that the Antigravity refresh token is still valid.',
  'settings.account.identityMismatch': 'The credential belongs to a different account. Import the credential again.',
  'settings.account.oauthClientUnavailable': 'The local Antigravity OAuth client configuration could not be read.',
  'settings.account.oauthUnavailable': 'Google OAuth verification is unavailable. Check your network and try again.',
  'settings.account.quotaUnavailable': 'Quota for this account is unavailable. Try again shortly.',
  'settings.subTab.aria': 'Preferences category tabs',
  'settings.saving': 'Saving…',
  'settings.saved': 'Saved',
  'settings.saveFailed': 'Save failed',
  'settings.resetDone': 'Reset to default',
  'settings.resetBtn': 'Reset',

  // Preferences -> General Tab
  'settings.gen.appearanceTitle': 'Interface & Appearance',
  'settings.gen.language': 'Language',
  'settings.gen.langTh': 'ภาษาไทย',
  'settings.gen.langEn': 'English',
  'settings.gen.langAuto': 'Follow System',
  'settings.gen.themeAccent': 'Accent Color',
  'settings.gen.accentHost': 'Host',
  'settings.gen.accentBlue': 'Blue',
  'settings.gen.accentEmerald': 'Emerald',
  'settings.gen.accentAmber': 'Amber',
  'settings.gen.accentViolet': 'Violet',
  'settings.gen.accentCyan': 'Cyan',
  'settings.gen.accentRose': 'Rose',
  'settings.gen.fontScale': 'Font Size',
  'settings.gen.fontSm': 'Small',
  'settings.gen.fontMd': 'Default',
  'settings.gen.fontLg': 'Large',
  'settings.gen.fontXl': 'XL',
  'settings.gen.fontHint': 'Scales sidebar and popover typography while keeping the inline capsule compact',
  'settings.gen.updateTitle': 'Updates & Pricing',
  'settings.gen.updateMode': 'Update Notifier',
  'settings.gen.updateManual': 'Notify new releases (Read-Only)',
  'settings.gen.updateAuto': 'Notify new releases (Read-Only)',
  'settings.gen.updateOff': 'Off (100% Offline)',
  'settings.gen.pricingLabel': 'Pricing Catalog',
  'settings.gen.versionLabel': 'Current Version',
  'settings.gen.modelCount': '{count} models',
  'settings.gen.srcRemote': 'Local file',
  'settings.gen.srcLocal': 'Local file',
  'settings.gen.srcDefault': 'Built-in',
  'settings.gen.syncAt': 'Loaded {time}',
  'settings.gen.pubAt': 'Published {date}',
  'settings.gen.defaultPricing': 'Local catalog',
  'settings.gen.syncBtn': 'Reload Local Pricing',
  'settings.gen.syncingBtn': 'Loading…',
  'settings.gen.syncingMsg': 'Reloading local pricing catalog…',
  'settings.gen.syncedMsg': 'Pricing reloaded ({count} models)',
  'settings.gen.syncFallbackMsg': 'Using local catalog',
  'settings.gen.checkUpdateBtn': 'Check Releases',
  'settings.gen.checkingBtn': 'Checking…',
  'settings.gen.checkingMsg': 'Checking GitHub Releases (Read-Only)…',
  'settings.gen.checkFailedMsg': 'Check failed: {err}',
  'settings.gen.upToDateMsg': 'Already up to date (v{ver})',
  'settings.gen.downloadingMsg': 'Opening GitHub Releases…',
  'settings.gen.updatedRestartMsg': 'Pricing catalog reloaded',
  'settings.gen.updateSkippedMsg': 'Opened GitHub Releases — download manually (Read-Only mode)',
  'settings.gen.updateFailedMsg': 'Update check failed',
  'settings.gen.canUpgradeSub': 'v{ver} available ({mode})',
  'settings.gen.upgradeToBtn': 'View v{ver}',
  'settings.gen.manualUpgradeBtn': 'View v{ver}',
  'settings.gen.updateOffSub': 'Offline mode ({mode})',
  'settings.gen.latestSub': 'Up to date ({mode})',

  // Preferences -> Structure Tab
  'settings.str.thirdTabAria': 'Structure section tabs',
  'settings.str.tabMount': 'Mount & Bar',
  'settings.str.tabHover': 'Hover View',
  'settings.str.tabOverview': 'Overview',
  'settings.str.tabSteps': 'Step Table',
  'settings.str.previewMountSidebarHint': 'Window capsule is disabled in Sidebar Only mode; switching back to Titlebar or Composer applies the capsule above',
  'settings.str.mountSection': 'Mount & Capsule Bar',
  'settings.str.mountBadge': '{count}/2 slots',
  'settings.str.mountMode': 'Panel Mount Mode',
  'settings.str.mountDual': 'Dual Mount (Titlebar + Sidebar)',
  'settings.str.mountComposer': 'Composer Mount (Input Box + Sidebar)',
  'settings.str.mountSidebar': 'Sidebar Only',
  'settings.str.composerPermLeftToggle': 'Move Permission beside Model',
  'settings.str.popoverWidthLabel': 'Popover Width',
  'settings.str.popoverWidthAuto': 'Auto Fit',
  'settings.str.popoverWidthCustom': 'Custom',
  'settings.str.popoverWidthHint': 'Auto Fit widens wide tables like Step Records to avoid horizontal scroll; Custom accepts 440–1080 px',
  'settings.str.multiToggle': 'Active Sessions Pill',
  'settings.str.cliCapsuleToggle': 'CLI Bottom Capsule',
  'settings.str.quotaDisplayModeLabel': 'Capsule Quota Display',
  'settings.str.quotaModeLeft': 'Left',
  'settings.str.quotaModeUsed': 'Used',
  'settings.str.show': 'Show',
  'settings.str.hide': 'Hide',
  'settings.str.on': 'On',
  'settings.str.off': 'Off',
  'settings.str.capsuleSlotsLabel': 'Capsule Metrics & Order (Left → Right, 1–2, draggable)',
  'settings.str.addCapsuleSlot': 'Add Slot ({count}/{max})',
  'settings.str.hoverSection': 'Hover Quick-View',
  'settings.str.hoverBadgeOff': 'Off',
  'settings.str.hoverBadgeCount': '{count} modules',
  'settings.str.hoverModulesLabel': 'Hover Popup Modules (Top → Bottom, 0–4, draggable)',
  'settings.str.hoverEmptyHint': 'Hover quick-view disabled (click capsule to open full panel)',
  'settings.str.addHoverModule': 'Add Module ({count}/{max})',
  'settings.str.overviewSection': 'Live Overview Layout',
  'settings.str.overviewBadge': '{modCount} mod · {metCount} cells',
  'settings.str.overviewModulesLabel': 'Overview Modules & Order (Top → Bottom, min 1, draggable)',
  'settings.str.addOverviewModule': 'Add Module ({count}/{max})',
  'settings.str.overviewMetricsLabel': 'First-Row Metrics (Left → Right, 1–4, draggable)',
  'settings.str.overviewMetricsInactiveHint': '"Live Metrics" is hidden here; these cells still apply to Hover Quick-View or when re-added',
  'settings.str.addOverviewMetric': 'Add Metric ({count}/{max})',
  'settings.str.stepsSection': 'Step Table Columns',
  'settings.str.stepsBadge': '{count} cols',
  'settings.str.stepTurnRailToggle': 'Turn Rail & Preview',
  'settings.str.stepAgentBadgeToggle': 'Main/Sub Agent Badge',
  'settings.str.stepSpeedColorToggle': 'Speed Multi-Color',
  'settings.str.stepTokenComboLabel': 'Custom Token Combo Format',
  'settings.str.stepTokenComboPlaceholder': 'e.g. context:new:cache or in:out:cache',
  'settings.str.stepTokenComboHint': 'Tokens: context, in/new, out, cache, think, reply, total — separated by : or / (1–4 items)',
  'settings.str.stepsColsLabel': '"Steps" Visible Columns (Left → Right, min 2, draggable)',
  'settings.str.addStepCol': 'Add Column ({count}/{max})',
  'settings.slot.dragHint': 'Drag up or down to reorder',
  'settings.slot.moveUp': 'Move earlier',
  'settings.slot.moveDown': 'Move later',
  'settings.slot.remove': 'Remove item',
  'settings.slot.minReached': 'Keep at least {min}',
  'settings.slot.alreadyAdded': 'Added',
  'settings.mock.sessionTitle': 'Refactor Auth Middleware & Session Cache',
  'settings.mock.subRole': 'API Audit',
  'settings.mock.turnPromptLatest': 'Fix token refresh race condition under concurrent requests and add tests',
  'settings.mock.turnPromptPrev': 'Audit route guards and expired session cleanup logic',

  // Preferences -> Other Tab
  'settings.oth.modelTitle': 'Model Identity Display',
  'settings.oth.modelFormat': 'Model Name Format',
  'settings.oth.modelShort': 'Short Alias (e.g. argon-4-high)',
  'settings.oth.modelUpstream': 'Raw Upstream ID (e.g. gemini-3.8-flash-n)',
  'settings.oth.modelUpstreamCompact': 'Trimmed Raw ID (hide gemini- / claude- / gpt-)',
  'settings.oth.orchFormat': 'Orchestrator Series ID',
  'settings.oth.orchCompact': 'Compact Alias (e.g. orchestrator-argon)',
  'settings.oth.orchFull': 'Full Upstream ID (e.g. gemini-pro-orchestrator)',
  'settings.oth.baselineTitle': 'Model Context Settings',
  'settings.oth.ctxRiskTitle': 'Request Interception Disabled',
  'settings.oth.ctxRiskBody': 'For account safety, runtime request interception and context-limit overrides are disabled in this offline build.',
  'settings.oth.ctxRiskAcceptBtn': 'View Host Models',
  'settings.oth.customPriceTitle': 'Custom Offline Model Pricing',
  'settings.oth.customPriceHint': 'Define pricing (USD per 1M tokens) locally for new/future models or override catalog prices cleanly offline.',
  'settings.oth.customPriceDetected': 'Detected unpriced models ({count})',
  'settings.oth.customPriceConfigure': 'Set Price',
  'settings.oth.customPriceAllPriced': 'All detected models already have pricing. You can still add or override entries below.',
  'settings.oth.customPriceModelId': 'Model ID / Key',
  'settings.oth.customPriceShort': 'Display Short Name',
  'settings.oth.customPriceFamily': 'Family',
  'settings.oth.customPriceIn': 'Input ($/1M)',
  'settings.oth.customPriceCache': 'Cache ($/1M)',
  'settings.oth.customPriceOut': 'Output ($/1M)',
  'settings.oth.customPriceSave': 'Save Model Price',
  'settings.oth.customPriceSavedList': 'Saved Custom Pricing ({count})',
  'settings.oth.customPriceEmpty': 'No custom model pricing saved yet.',
  'settings.oth.customPriceEdit': 'Edit',
  'settings.oth.customPriceDelete': 'Delete',
  'settings.oth.customPriceInvalid': 'Enter a valid Model ID and non-negative numeric rates.',
  'settings.oth.ctxModel': 'Model',
  'settings.oth.ctxBaselineLabel': 'Context Window Limit',
  'settings.oth.ctxChooseModel': 'Choose a model',
  'settings.oth.ctxDefault': 'Follow host settings',
  'settings.oth.ctxExpensive': '{name} (uses more quota)',
  'settings.oth.ctxTokens': '{count} tokens',
  'settings.oth.ctxUnavailable': '{name} (currently unavailable)',
  'settings.oth.ctxConfigured': '{name} · Set',
  'settings.oth.ctxConfiguredReported': '{name} · Set / Last seen {reported}',
  'settings.oth.ctxDefaultReported': 'Default · Last seen {name}',
  'settings.oth.ctxReported': 'The host reported {name} on the latest request.',
  'settings.oth.ctxMixed': 'Different limits by thinking level',
  'settings.oth.ctxMixedHint': 'Thinking levels for this model have different saved limits. Choose a limit to apply it to all levels.',
  'settings.oth.ctxBaselineHint': 'Thinking levels for the same model share a limit. Saved limits are reapplied at plugin startup and used for future messages.',
  'settings.oth.ctxNoModels': 'The host has not returned any available models.',
  'settings.oth.ctxNoOptions': 'The host has not provided context options or a capacity for this model. Follow host settings is the only available option.',
  'settings.oth.maintTitle': 'Cache & Reset',
  'settings.oth.cacheLabel': 'Local Trajectory Cache',
  'settings.oth.cacheDesc': 'Clear cached step records and rescan all conversation transcripts immediately',
  'settings.oth.rebuildBtn': 'Rebuild Trajectory Cache',
  'settings.oth.rebuildingBtn': 'Rebuilding…',
  'settings.oth.rebuildDone': 'Trajectory cache rebuilt',
  'settings.oth.rebuildFailed': 'Failed to rebuild cache',
  'settings.oth.resetLabel': 'Factory Defaults',
  'settings.oth.resetDesc': 'Restore all preferences across General, Structure, and Other tabs to default values',
  'settings.oth.resetAllBtn': 'Reset All Defaults',
  'settings.oth.resetConfirmBtn': 'Click Again to Confirm',
  'settings.oth.resettingBtn': 'Resetting…',
  'settings.oth.resetAllDone': 'All preferences restored to defaults',
});

// --- src/i18n/th-TH.js ---
/**
 * @fileoverview Thai (th-TH) dictionary for Usage & Speed Monitor.
 * Uses natural Thai phrasing with standard Thai developer transliterations
 * and official English technical/proper names where literal Thai feels unnatural.
 * Zero emoji characters.
 */

const I18N_MESSAGES_TH_TH = Object.freeze({
  // Top Navigation
  'nav.overview': 'เรียลไทม์',
  'nav.consumption': 'สถิติใช้งาน',
  'nav.steps': 'ราย Step',
  'nav.settings': 'ตั้งค่า',

  // Top Session Header
  'header.followLatest': 'ตามแชทล่าสุด',
  'header.currentWindowNamed': 'หน้านี้ ({title})',
  'header.latestNamed': 'ล่าสุด ({title})',
  'header.lockedSession': 'ปักหมุดแชท ({id})',
  'header.lockedMeta': 'ปักหมุด',
  'header.convMetaWithSubs': 'Main {main} · Sub {subs} ({total} Step)',
  'header.convMetaSteps': '{count} Step',
  'header.hasUpdate': 'อัปเดต',
  'header.upgradeToVer': 'อัปเดต v{ver}',
  'header.upgrading': 'กำลังอัปเดต…',
  'header.ariaUpdate': 'พบเวอร์ชันใหม่ คลิกเพื่ออัปเดต',
  'header.ariaRefresh': 'รีเฟรชข้อมูล',
  'header.statusSyncing': 'กำลังซิงก์',
  'header.statusSynced': 'ซิงก์แล้ว',
  'header.statusRetrying': 'กำลังลองใหม่',
  'header.statusGenerating': 'กำลังรัน{suffix}',
  'header.statusQuotaCached': 'โควต้าจาก Cache',
  'header.statusQuotaOffline': 'โควต้าออฟไลน์',
  'header.statusLive': 'Live 2s',

  // Formatters & Common Labels
  'fmt.pending': 'รอข้อมูล',
  'fmt.speedIncomplete': 'จับเวลาไม่สมบูรณ์',
  'fmt.speedCanceled': 'ถูกยกเลิก',
  'fmt.speedCompactionTimingUnavailable': 'Compact (ไม่จับเวลา)',
  'fmt.speedInvalidOutput': 'ไม่มี Output ที่ใช้ได้',
  'fmt.speedInconsistent': 'เวลาคลาดเคลื่อน',
  'fmt.speedShort': 'สั้นเกินไป (<0.5s)',
  'fmt.speedLegacy': 'Cache เวอร์ชันเก่า',
  'fmt.sampleSteps': '{valid}/{total} Step',
  'fmt.resetUnknown': 'ไม่ทราบเวลารีเซ็ต',
  'fmt.resetSoon': 'กำลังจะรีเซ็ต',
  'fmt.resetUnder1m': 'รีเซ็ตใน <1 นาที',
  'fmt.resetDaysHours': 'รีเซ็ตใน {d} วัน {h} ชม.',
  'fmt.resetHoursMins': 'รีเซ็ตใน {h} ชม. {m} นาที',
  'fmt.resetMins': 'รีเซ็ตใน {m} นาที',
  'fmt.selectTime': 'เลือกเวลา',
  'fmt.unknownModel': 'ไม่ทราบโมเดล',
  'fmt.compactionSuffix': '·Compact',
  'fmt.mainAgent': 'Main Agent',
  'fmt.mainBadge': 'Main',
  'fmt.subAgent': 'Subagent',
  'fmt.subBadge': 'Sub{index}',
  'fmt.subBadgeShort': 'Sub',
  'fmt.selectedCount': 'เลือกแล้ว {count} {unit}',
  'fmt.selectedListTitle': 'เลือก ({count}): {names}',
  'fmt.selectPlaceholder': 'เลือก',

  // Capsule & Multi-Session Overlay
  'capsule.ariaMonitor': 'Usage & Speed Monitor',
  'capsule.ariaMulti': 'แชทที่กำลังรันอยู่',
  'capsule.multiZero': '0 Active',
  'capsule.multiRunning': '{count} Active',
  'capsule.multiRunningWithSubs': '{count} Active · {subs} Sub',
  'capsule.tpsRunning': 'กำลังรัน',
  'capsule.tpsIdle': 'Idle',
  'capsule.quotaLeft': 'เหลือ {pct}%',
  'capsule.quotaUnknown': 'เหลือ --%',
  'capsule.newVersion': 'อัปเดต',
  'capsule.updating': 'กำลังอัปเดต…',
  'capsule.ariaUpdateTitle': 'พบเวอร์ชันใหม่ คลิกเพื่ออัปเดต',
  'capsule.hoverNewVer': 'มีอัปเดต v{ver}',
  'capsule.hoverNewVerGeneric': 'มีเวอร์ชันใหม่',
  'capsule.hoverUpdateHintTopbar': 'คลิก v{ver} บนแถบด้านบนเพื่ออัปเดต',
  'capsule.hoverUpdateHintComposer': 'คลิกป้าย v{ver} เพื่ออัปเดต',
  'capsule.hoverUpdateHintTopbarGeneric': 'คลิกป้ายอัปเดตบนแถบด้านบน',
  'capsule.hoverUpdateHintComposerGeneric': 'คลิกป้ายอัปเดตเพื่อติดตั้ง',
  'multi.title': 'แชทที่กำลังรัน',
  'multi.ariaDialog': 'แผงแชทที่กำลังรัน',
  'multi.pinned': 'ปักหมุด',
  'multi.loading': 'กำลังโหลด...',
  'multi.empty': 'ไม่มีแชทที่กำลังรันอยู่ตอนนี้',
  'multi.allIdle': 'Idle ทั้งหมด',
  'multi.metaWithSubs': 'Main {main} · Subagent {subs} กำลังรัน',
  'multi.metaMainOnly': '{main} แชทกำลังรัน',
  'multi.hereTag': 'หน้านี้',
  'multi.inspectSessionTitle': 'ดูรายละเอียดแชท: {title}',

  // Live Overview & Widgets
  'module.active_model': 'Active Model',
  'module.metrics': 'ค่าเรียลไทม์',
  'module.context': 'Context Window',
  'module.quotas': 'โควต้าคงเหลือ',
  'module.live_tasks': 'งานที่กำลังรัน',

  // Active Model Widget
  'activeModel.running': 'กำลังทำงาน',
  'activeModel.runningElapsed': 'กำลังทำงาน · {elapsed}',
  'activeModel.lastRan': 'รันล่าสุด',
  'activeModel.lastRanAgo': 'รันล่าสุด · {ago}',
  'activeModel.waitingShort': 'รอเริ่มคำสั่ง',
  'activeModel.waitingPrompt': 'รอเริ่มคำสั่ง...',
  'activeModel.detecting': 'กำลังตรวจจับโมเดล...',
  'activeModel.justNow': 'เมื่อสักครู่',
  'activeModel.agoSec': '{sec} วินาทีก่อน',
  'activeModel.agoMin': '{min} นาทีก่อน',
  'activeModel.agoHour': '{hour} ชม. ก่อน',
  'activeModel.agoDay': '{day} วันก่อน',
  'activeModel.phase.plan': 'Plan',
  'activeModel.phase.execute': 'Execute',
  'activeModel.phase.review': 'Review',
  'activeModel.phase.direct': 'Direct',
  'activeModel.after.plan': 'หลังวางแผน',
  'activeModel.after.execute': 'หลังลงมือทำ',
  'activeModel.after.review': 'หลังตรวจสอบ',
  'activeModel.after.direct': 'จากรอบก่อน',
  'activeModel.handoffFrom': 'รับช่วงต่อจาก {model} ({after})',
  'activeModel.activityRunning': 'กำลังรัน {activity}',
  'activeModel.lastTool': 'ล่าสุด: {activity}',
  'activeModel.callsInPhase': 'เรียกในเฟสนี้ {count} ครั้ง',
  'activeModel.subagentOne': '+1 Subagent: {detail}',
  'activeModel.subagentMany': '+{count} Subagents: {detail} (+{extra})',

  // Capsule Slot Metric Options
  'capMetric.context': 'การใช้ Context (%)',
  'capMetric.tps': 'ความเร็วตอบ (TPS)',
  'capMetric.ttft': 'เวลารอคำแรก (TTFT)',
  'capMetric.avg_tps': 'ความเร็วเฉลี่ย (Avg TPS)',
  'capMetric.cost': 'ค่าใช้จ่าย Step นี้ ($)',
  'capMetric.session_cost': 'ค่าใช้จ่ายรวมแชท ($)',
  'capMetric.cache_hit': 'Cache Hit (%)',
  'capMetric.session_tokens': 'Token รวมแชท',
  'capMetric.quota_auto': 'โควต้าที่เหลือน้อยสุด',
  'capMetric.gemini_cycle': 'Gemini สลับ 5 ชม. ↔ สัปดาห์',
  'capMetric.gemini_5h': 'โควต้า Gemini 5 ชม.',
  'capMetric.gemini_weekly': 'โควต้า Gemini รายสัปดาห์',
  'capMetric.claude_cycle': 'Claude สลับ 5 ชม. ↔ สัปดาห์',
  'capMetric.claude_5h': 'โควต้า Claude 5 ชม.',
  'capMetric.claude_weekly': 'โควต้า Claude รายสัปดาห์',

  // Overview Matrix Metric Options & Cells
  'ovMetric.tps': 'ความเร็ว (TPS)',
  'ovMetric.ttft': 'TTFT',
  'ovMetric.avg_tps': 'TPS เฉลี่ย',
  'ovMetric.step_cost': 'ราคา Step นี้',
  'ovMetric.session_cost': 'ราคารวมแชท',
  'ovMetric.cache_hit': 'Cache Hit',
  'ovMetric.session_tokens': 'Token แชทนี้',
  'ovMetric.context_usage': 'Context ที่ใช้',
  'ovMetric.quota_tightest': 'โควต้าเหลือน้อยสุด',
  'ovMetric.subAvgTtft': 'เฉลี่ย {val}',
  'ovMetric.subAvgCache': 'เฉลี่ย {val}',
  'ovMetric.subValidSamples': 'ใช้ได้ {samples}',
  'ovMetric.subTotalCost': 'รวม {cost}',
  'ovMetric.subStepCost': 'Step นี้ {cost}',
  'ovMetric.subInOutTokens': 'In {inTok} · Out {outTok}',
  'ovMetric.subCtxRatio': '{used} / {limit}',
  'ovMetric.subQuotaPool': '{label}',
  'ovMetric.subQuotaPending': 'รอซิงก์โควต้า',

  // Context Window Widget
  'ctx.followActive': 'ตามตัวที่รัน ({badge})',
  'ctx.followActiveTitle': 'สลับดู Context Window ของ Main Agent หรือ Subagent ที่กำลังรันอัตโนมัติ',
  'ctx.expandMore': 'อีก +{count} ▾',
  'ctx.expandMoreTitle': 'แสดง Subagent ทั้งหมด {count} ตัว',
  'ctx.collapse': 'ย่อ ▴',
  'ctx.collapseTitle': 'ซ่อนป้าย Subagent เพิ่มเติม',
  'ctx.ch.assistant': 'Assistant',
  'ctx.ch.assistantTitle': 'Thinking ข้อความตอบกลับ และคำสั่งเรียก Tool ของโมเดล',
  'ctx.ch.toolResults': 'Tool Results',
  'ctx.ch.toolResultsTitle': 'เนื้อหาไฟล์ที่อ่าน ผลรัน Terminal และผลลัพธ์จาก Tool',
  'ctx.ch.userInput': 'User Input',
  'ctx.ch.userInputTitle': 'ข้อความ Prompt จากผู้ใช้และไฟล์ที่แนบส่ง',
  'ctx.ch.subagent': 'Subagent',
  'ctx.ch.subagentTitle': 'ผลลัพธ์และแจ้งเตือนจาก Subagent และงานเบื้องหลัง',
  'ctx.ch.checkpoint': 'Checkpoint',
  'ctx.ch.checkpointTitle': 'สรุปประวัติแชทจากการทำ Compact อัตโนมัติ',
  'ctx.ch.systemPrompt': 'System Prompt',
  'ctx.ch.systemPromptTitle': 'System Prompt ตั้งต้น ตัวตน และสภาพแวดล้อมระบบ',
  'ctx.ch.systemTools': 'System Tools',
  'ctx.ch.systemToolsTitle': 'สคีมาของ Tool มาตรฐานในระบบ',
  'ctx.ch.mcpTools': 'MCP Tools',
  'ctx.ch.mcpToolsTitle': 'สคีมา Tool และ Resource จากเซิร์ฟเวอร์ MCP',
  'ctx.ch.skills': 'Skills',
  'ctx.ch.skillsTitle': 'รายการและคู่มือ Skills ที่ติดตั้งไว้',
  'ctx.ch.userRules': 'User Rules',
  'ctx.ch.userRulesTitle': 'กฎที่ผู้ใช้กำหนดเอง (user_rules)',

  // Quota Pools Widget
  'quota.weeklyShort': 'รายสัปดาห์',
  'quota.weeklyPool': 'รายสัปดาห์ ({pool})',
  'quota.loading': 'กำลังโหลด...',
  'quota.failed': 'ดึงข้อมูลไม่ได้ (--%)',
  'quota.usedAndLeft': '{reset} · ใช้ไป {used}% (เหลือ {rem}%)',
  'quota.cycle5hTitle': 'รอบ 5 ชม. ({pool}): {tok} Token · {cost} · {calls} ครั้ง',
  'quota.cycleWkCustomTitle': 'สัปดาห์นี้: {tok} Token · {cost} · {calls} ครั้ง',
  'quota.cycleWkPoolTitle': 'รอบสัปดาห์ ({pool}): {tok} Token · {cost} · {calls} ครั้ง',
  'quota.footTokensCustom': 'รวมสัปดาห์นี้: {tok} ({cost})',
  'quota.footTokensCycle': 'รวมรอบนี้: {tok} ({cost})',
  'quota.footCredits': 'AI Credits: {credits}',
  'quota.footCallsCustom': 'เรียกสัปดาห์นี้: {calls} ครั้ง',
  'quota.footCallsCycle': 'เรียกในรอบนี้: {calls} ครั้ง',
  'quota.footTipCustom': 'นับตั้งแต่วันจันทร์ 00:00 ตามเวลาเครื่อง',
  'quota.footTipCycle': 'รวมตามรอบรีเซ็ตรายสัปดาห์ของแต่ละ Pool',

  // Live Activity Widget
  'live.currentSession': 'แชทปัจจุบัน',
  'live.switchSessionTitle': 'สลับไปดูแชท: {title}',
  'live.thinking': 'กำลังคิด',
  'live.running': 'กำลังรัน',
  'live.generating': 'กำลังตอบ',
  'live.done': 'เสร็จแล้ว',
  'live.doneWithSteps': 'เสร็จแล้ว ({steps} Step)',
  'live.subToggleRunning': 'Subagent {run}/{total} {arrow}',
  'live.subToggleIdle': 'Subagent ({total}) {arrow}',
  'live.subCollapseTitle': 'ย่อรายการ Subagent',
  'live.subExpandTitle': 'กางดูรายการ Subagent',

  // Consumption View
  'cons.rangeToday': 'วันนี้',
  'cons.range24h': '24 ชม.',
  'cons.range7d': '7 วัน',
  'cons.range14d': '14 วัน',
  'cons.range30d': '30 วัน',
  'cons.rangeAll': 'ทั้งหมด',
  'cons.rangeCustom': 'กำหนดเอง',
  'cons.rangeAria': 'ช่วงเวลาสถิติการใช้งาน',
  'cons.applyFilter': 'กรอง',
  'cons.rangeTo': 'ถึง',
  'cons.overviewTitle': 'ภาพรวมการใช้งาน',
  'cons.totalTokens': 'Token รวม',
  'cons.estCost': 'ค่าใช้จ่ายประเมิน',
  'cons.cacheHitRate': 'Cache Hit',
  'cons.callsCount': '{calls} ครั้ง',
  'cons.cacheHitTokens': 'ติด Cache {tokens}',
  'cons.newInput': 'Input ใหม่',
  'cons.uncachedInput': 'Input ที่ไม่ติด Cache',
  'cons.cacheRead': 'อ่านจาก Cache',
  'cons.savedCost': 'ประหยัด {cost}',
  'cons.outputUsage': 'Output',
  'cons.replyAndThink': 'ตอบ {resp} · คิด {think}',
  'cons.trendTitle': 'แนวโน้มการใช้งาน',
  'cons.allTime': 'ทั้งหมด',
  'cons.trendHeatmapHint': 'รายวัน ({days} วัน) · ชี้เพื่อดู',
  'cons.trendPointsHintHourly': 'รายชั่วโมง ({points} จุด) · ชี้เพื่อดู',
  'cons.trendPointsHintDaily': 'รายวัน ({points} จุด) · ชี้เพื่อดู',
  'cons.topModels': 'อันดับโมเดลที่ใช้',
  'cons.clientSources': 'แอปที่เรียกใช้',
  'cons.monthlyTitle': 'สรุปรายเดือน',
  'cons.monthLabel': 'ด.{m}',
  'cons.legInput': 'Input',
  'cons.legCache': 'Cache',
  'cons.legOutput': 'Reply',
  'cons.legThinking': 'Think',
  'cons.footInput': 'In ',
  'cons.footCache': 'Cache ',
  'cons.footOutput': 'Out ',
  'cons.footThinking': 'Think ',
  'cons.footCalls': 'Calls ',

  // Steps Detail View & Step Column Registry
  'steps.title': 'ประวัติการเรียกใช้',
  'steps.tabSteps': 'ราย Step ({count})',
  'steps.tabStepsFiltered': 'ราย Step ({filtered}/{total})',
  'steps.tabModels': 'วิเคราะห์',
  'steps.allAgents': 'ทุก Agent',
  'steps.allModels': 'ทุกโมเดล',
  'steps.selectModel': 'เลือกโมเดล',
  'steps.unitAgent': 'Agent',
  'steps.unitModel': 'โมเดล',
  'steps.lineTitle': 'กราฟราย Step',
  'steps.fitTitle': 'แนวโน้มโมเดล',
  'steps.modelsTitle': 'สรุปตามโมเดล',
  'steps.modelsEmpty': 'ยังไม่มีการเรียกใช้โมเดลในช่วงนี้',
  'steps.metricTotalTokens': 'Token รวม',
  'steps.metricContext': 'Context',
  'steps.metricTps': 'TPS',
  'steps.metricTtft': 'TTFT',
  'steps.metricCache': 'Cache',
  'steps.metricCost': 'ราคา',
  'steps.badgeBackAll': 'คลิกเพื่อกลับมาแสดงทุก Agent',
  'steps.badgeFilterAgent': 'คลิกเพื่อกรองดูเฉพาะ {agent} (กด Ctrl/Shift ค้างเพื่อเลือกหลายตัว)',
  'steps.ctxTitle': 'Context {ctx} · Think {think} · Reply {resp}',
  'steps.ioCacheTitle': 'New In {inPart} · Out {outPart} · Cache {cachePart}',
  'steps.tokSeg.context.th': 'Ctx',
  'steps.tokSeg.context.tip': 'Context',
  'steps.tokSeg.in.th': 'In',
  'steps.tokSeg.in.tip': 'Input ใหม่',
  'steps.tokSeg.out.th': 'Out',
  'steps.tokSeg.out.tip': 'Output',
  'steps.tokSeg.cache.th': 'Cache',
  'steps.tokSeg.cache.tip': 'อ่าน Cache',
  'steps.tokSeg.think.th': 'Think',
  'steps.tokSeg.think.tip': 'Thinking',
  'steps.tokSeg.reply.th': 'Reply',
  'steps.tokSeg.reply.tip': 'คำตอบ',
  'steps.tokSeg.total.th': 'Total',
  'steps.tokSeg.total.tip': 'Token รวม',
  'steps.modelCallsShare': '{calls} ครั้ง · {pct}%',
  'steps.modelCallsOnly': '{calls} ครั้ง',
  'steps.modelsSummaryPrefix': '{count} โมเดล · ',
  'steps.modelPerfFoot': 'เฉลี่ย {tps} · TTFT {ttft} · Cache {cache}%',
  'steps.modelSplitFoot': 'In {inTok} · Cache {cacheTok} · Think {thinkTok} · Reply {respTok}',
  'steps.fitActiveCardTitle': '{title} (กำลังแสดงบนกราฟ กด Ctrl/Shift คลิกเพื่อเทียบกัน)',
  'steps.fitInactiveCardTitle': 'คลิกเพื่อดู {text} บนกราฟ (กด Ctrl/Shift คลิกเพื่อเทียบหลายโมเดล)',
  'steps.turnMediaOnly': '[แนบรูป/ไฟล์]',
  'steps.turnMediaSuffix': '[มีไฟล์แนบ]',

  // Step Table Columns (Headers & Option Labels)
  'stepCol.step.th': 'Step',
  'stepCol.step.opt': 'ลำดับ Step (#)',
  'stepCol.time.th': 'เวลา',
  'stepCol.time.opt': 'เวลาที่เรียก (HH:mm:ss)',
  'stepCol.model.th': 'โมเดล',
  'stepCol.model.opt': 'โมเดล',
  'stepCol.tps.th': 'TPS',
  'stepCol.tps.opt': 'ความเร็วตอบ (TPS)',
  'stepCol.ttft.th': 'TTFT',
  'stepCol.ttft.opt': 'เวลารอคำแรก (TTFT)',
  'stepCol.duration.th': 'เวลา(s)',
  'stepCol.duration.opt': 'เวลารวมทั้งหมด (วินาที)',
  'stepCol.tokens_combo.th': 'Ctx / Think / Reply',
  'stepCol.tokens_combo.opt': 'Ctx / Think / Reply (รวมชุด)',
  'stepCol.tokens_io_cache.th': 'In / Out / Cache',
  'stepCol.tokens_io_cache.opt': 'In / Out / Cache (รวมชุด)',
  'stepCol.tokens_custom.opt': 'ชุดกำหนดเอง ({fmt})',
  'stepCol.input_tokens.th': 'Input',
  'stepCol.input_tokens.opt': 'Token Input ใหม่',
  'stepCol.cache_tokens.th': 'CacheTok',
  'stepCol.cache_tokens.opt': 'Token อ่านจาก Cache',
  'stepCol.output_tokens.th': 'Output',
  'stepCol.output_tokens.opt': 'Token Output รวม',
  'stepCol.cache.th': 'Cache',
  'stepCol.cache.opt': 'อัตรา Cache Hit (%)',
  'stepCol.cost.th': 'ราคา',
  'stepCol.cost.opt': 'ค่าใช้จ่าย Step นี้ ($)',

  // Preferences (3-Tab Modular Settings)
  'settings.subTab.general': 'ทั่วไป',
  'settings.subTab.structure': 'จัดวางหน้าจอ',
  'settings.subTab.account': 'บัญชี',
  'settings.subTab.other': 'อื่นๆ',
  'settings.account.current': 'บัญชีปัจจุบัน',
  'settings.account.signedOut': 'ออกจากระบบแล้ว',
  'settings.account.unknown': 'ไม่ทราบสถานะบัญชี',
  'settings.account.email': 'อีเมลบัญชี',
  'settings.account.credential': 'OAuth Credential',
  'settings.account.importHint': 'ปิดใช้งานระบบบัญชีเพื่อความปลอดภัย',
  'settings.account.save': 'บันทึก',
  'settings.account.capture': 'บันทึก',
  'settings.account.reload': 'รีเฟรช',
  'settings.account.switch': 'สลับ',
  'settings.account.remove': 'ลบ',
  'settings.account.active': 'ใช้งานอยู่',
  'settings.account.written': 'บันทึกแล้ว',
  'settings.account.pending': 'รอดำเนินการ',
  'settings.account.savedCredentials': 'รายการที่บันทึกไว้',
  'settings.account.empty': 'ไม่มีข้อมูล',
  'settings.account.loading': 'กำลังโหลด…',
  'settings.account.saved': 'บันทึกแล้ว',
  'settings.account.removed': 'ลบแล้ว',
  'settings.account.switched': 'สลับบัญชีแล้ว',
  'settings.account.switching': 'กำลังสลับ…',
  'settings.account.verifying': 'กำลังตรวจสอบ…',
  'settings.account.loadQuota': 'เช็กโควต้า',
  'settings.account.loadingQuota': 'กำลังตรวจสอบโควต้า…',
  'settings.account.emptyCredentialQuota': 'ไม่มีข้อมูลโควต้า',
  'settings.account.quota': 'โควต้าคงเหลือ',
  'settings.account.quota5h': '5 ชม. {percent}%',
  'settings.account.quotaWeekly': 'รายสัปดาห์ {percent}%',
  'settings.account.noQuota': 'ไม่มีข้อมูลโควต้า',
  'settings.account.quotaStale': 'รีเฟรชโควต้าไม่สำเร็จ แสดงข้อมูลเดิม',
  'settings.account.unsupported': 'ไม่รองรับ',
  'settings.account.invalidEmail': 'เลือกบัญชีก่อน',
  'settings.account.invalidCredential': 'ข้อมูลไม่ถูกต้อง',
  'settings.account.credentialTooLarge': 'ข้อมูลยาวเกินกำหนด',
  'settings.account.notFound': 'ไม่พบข้อมูล',
  'settings.account.noCurrentCredential': 'ไม่พบข้อมูลบัญชีปัจจุบัน',
  'settings.account.busy': 'หน้าต่างอื่นกำลังใช้งานอยู่',
  'settings.account.storeFailed': 'ดำเนินการไม่สำเร็จ',
  'settings.account.rollbackFailed': 'ดำเนินการไม่สำเร็จ',
  'settings.account.credentialAccessDenied': 'ถูกปฏิเสธการเข้าถึง',
  'settings.account.credentialChanged': 'ข้อมูลถูกเปลี่ยนแปลงแล้ว',
  'settings.account.credentialRejected': 'ข้อมูลถูกปฏิเสธ',
  'settings.account.identityMismatch': 'บัญชีไม่ตรงกัน',
  'settings.account.oauthClientUnavailable': 'ไม่พร้อมใช้งาน',
  'settings.account.oauthUnavailable': 'ไม่พร้อมใช้งาน',
  'settings.account.quotaUnavailable': 'ไม่พบข้อมูลโควต้า',
  'settings.subTab.aria': 'หมวดหมู่การตั้งค่า',
  'settings.saving': 'กำลังบันทึก…',
  'settings.saved': 'บันทึกแล้ว',
  'settings.saveFailed': 'บันทึกไม่สำเร็จ',
  'settings.resetDone': 'คืนค่าเริ่มต้นแล้ว',
  'settings.resetBtn': 'คืนค่าเดิม',

  // Preferences -> General Tab
  'settings.gen.appearanceTitle': 'หน้าตาและภาษา',
  'settings.gen.language': 'ภาษาหน้าจอ',
  'settings.gen.langTh': 'ภาษาไทย',
  'settings.gen.langEn': 'English',
  'settings.gen.langAuto': 'ตามระบบ',
  'settings.gen.themeAccent': 'สีธีม',
  'settings.gen.accentHost': 'ตามแอปหลัก',
  'settings.gen.accentBlue': 'น้ำเงิน',
  'settings.gen.accentEmerald': 'เขียว',
  'settings.gen.accentAmber': 'ส้ม',
  'settings.gen.accentViolet': 'ม่วง',
  'settings.gen.accentCyan': 'ฟ้า',
  'settings.gen.accentRose': 'ชมพู',
  'settings.gen.fontScale': 'ขนาดตัวอักษร',
  'settings.gen.fontSm': 'เล็ก',
  'settings.gen.fontMd': 'ปกติ',
  'settings.gen.fontLg': 'ใหญ่',
  'settings.gen.fontXl': 'ใหญ่มาก',
  'settings.gen.fontHint': 'ปรับขนาดตัวอักษรในแผงด้านข้างและ Popup (แถบ Capsule ด้านบนจะคงขนาดกะทัดรัด)',
  'settings.gen.updateTitle': 'เวอร์ชันและตารางราคา',
  'settings.gen.updateMode': 'แจ้งเตือนอัปเดต',
  'settings.gen.updateManual': 'แจ้งเตือนเวอร์ชันใหม่ (Read-Only)',
  'settings.gen.updateAuto': 'แจ้งเตือนเวอร์ชันใหม่ (Read-Only)',
  'settings.gen.updateOff': 'ปิดการเช็กอัปเดต (ออฟไลน์ล้วน)',
  'settings.gen.pricingLabel': 'ตารางราคาโมเดล',
  'settings.gen.versionLabel': 'เวอร์ชันปัจจุบัน',
  'settings.gen.modelCount': '{count} โมเดล',
  'settings.gen.srcRemote': 'ไฟล์ในเครื่อง',
  'settings.gen.srcLocal': 'ไฟล์ในเครื่อง',
  'settings.gen.srcDefault': 'ค่าติดเครื่อง',
  'settings.gen.syncAt': 'โหลดเมื่อ {time}',
  'settings.gen.pubAt': 'ข้อมูลวันที่ {date}',
  'settings.gen.defaultPricing': 'ตารางราคาในเครื่อง',
  'settings.gen.syncBtn': 'โหลดราคาจากเครื่อง',
  'settings.gen.syncingBtn': 'กำลังโหลด…',
  'settings.gen.syncingMsg': 'กำลังอ่านตารางราคาในเครื่อง…',
  'settings.gen.syncedMsg': 'โหลดตารางราคาแล้ว ({count} โมเดล)',
  'settings.gen.syncFallbackMsg': 'ใช้ตารางราคาในเครื่อง',
  'settings.gen.checkUpdateBtn': 'เช็กเวอร์ชันใหม่',
  'settings.gen.checkingBtn': 'กำลังเช็ก…',
  'settings.gen.checkingMsg': 'กำลังตรวจเวอร์ชันล่าสุดจาก GitHub Releases (Read-Only)…',
  'settings.gen.checkFailedMsg': 'เช็กอัปเดตไม่สำเร็จ: {err}',
  'settings.gen.upToDateMsg': 'เป็นเวอร์ชันล่าสุดแล้ว (v{ver})',
  'settings.gen.downloadingMsg': 'เปิดหน้า GitHub Releases…',
  'settings.gen.updatedRestartMsg': 'โหลดตารางราคาใหม่แล้ว',
  'settings.gen.updateSkippedMsg': 'เปิดหน้า GitHub Releases แล้ว — ดาวน์โหลดและอัปเดตด้วยตนเองเพื่อความปลอดภัย',
  'settings.gen.updateFailedMsg': 'ไม่สามารถเช็กอัปเดตได้',
  'settings.gen.canUpgradeSub': 'มีเวอร์ชันใหม่ v{ver} ({mode})',
  'settings.gen.upgradeToBtn': 'ดูรีลีส v{ver}',
  'settings.gen.manualUpgradeBtn': 'ดูรีลีส v{ver}',
  'settings.gen.updateOffSub': 'ปิดการแจ้งเตือน ({mode})',
  'settings.gen.latestSub': 'เป็นเวอร์ชันล่าสุด ({mode})',

  // Preferences -> Structure Tab
  'settings.str.thirdTabAria': 'แท็บย่อยการจัดวางหน้าจอ',
  'settings.str.tabMount': 'Capsule และแถบ',
  'settings.str.tabHover': 'Hover Popup',
  'settings.str.tabOverview': 'หน้าเรียลไทม์',
  'settings.str.tabSteps': 'ตารางราย Step',
  'settings.str.previewMountSidebarHint': 'โหมดแถบด้านข้างอย่างเดียวจะซ่อน Capsule ด้านบน สามารถสลับกลับได้ตลอด',
  'settings.str.mountSection': 'ตำแหน่ง Capsule',
  'settings.str.mountBadge': '{count}/2 ช่อง',
  'settings.str.mountMode': 'ตำแหน่งวาง Capsule',
  'settings.str.mountDual': '2 จุด (แถบด้านบน + แผงข้าง)',
  'settings.str.mountComposer': 'ในกล่องพิมพ์แชท (+ แผงข้าง)',
  'settings.str.mountSidebar': 'เฉพาะแผงด้านข้าง',
  'settings.str.composerPermLeftToggle': 'ย้ายปุ่ม Permission (Turbo/Auto) ไปติด Model',
  'settings.str.popoverWidthLabel': 'ความกว้าง Popup',
  'settings.str.popoverWidthAuto': 'ปรับอัตโนมัติ',
  'settings.str.popoverWidthCustom': 'กำหนดเอง',
  'settings.str.popoverWidthHint': 'ปรับอัตโนมัติจะขยายให้พอดีตารางกว้างๆ ไม่ต้องเลื่อนซ้ายขวา หรือกำหนดเอง 440–1080 px',
  'settings.str.multiToggle': 'ปุ่มดูแชทที่กำลังรัน',
  'settings.str.cliCapsuleToggle': 'แถบสถานะ CLI ด้านล่าง',
  'settings.str.quotaDisplayModeLabel': 'แสดงโควต้าบน Capsule',
  'settings.str.quotaModeLeft': 'Left (คงเหลือ)',
  'settings.str.quotaModeUsed': 'Used (ใช้ไป)',
  'settings.str.show': 'แสดง',
  'settings.str.hide': 'ซ่อน',
  'settings.str.on': 'เปิด',
  'settings.str.off': 'ปิด',
  'settings.str.capsuleSlotsLabel': 'ค่าที่แสดงบน Capsule (ซ้าย → ขวา, 1–2 ช่อง, ลากสลับตำแหน่งได้)',
  'settings.str.addCapsuleSlot': 'เพิ่มช่อง ({count}/{max})',
  'settings.str.hoverSection': 'Hover Popup เมื่อชี้เมาส์',
  'settings.str.hoverBadgeOff': 'ปิด',
  'settings.str.hoverBadgeCount': '{count} ส่วน',
  'settings.str.hoverModulesLabel': 'ส่วนที่แสดงบน Hover Popup (บน → ล่าง, 0–4 ส่วน, ลากเรียงได้)',
  'settings.str.hoverEmptyHint': 'ปิด Hover Popup แล้ว (ยังคลิก Capsule เพื่อเปิดหน้าเต็มได้)',
  'settings.str.addHoverModule': 'เพิ่มส่วน ({count}/{max})',
  'settings.str.overviewSection': 'จัดหน้าเรียลไทม์',
  'settings.str.overviewBadge': '{modCount} ส่วน · {metCount} ช่อง',
  'settings.str.overviewModulesLabel': 'ลำดับบล็อกในหน้าเรียลไทม์ (บน → ล่าง, อย่างน้อย 1, ลากเรียงได้)',
  'settings.str.addOverviewModule': 'เพิ่มบล็อก ({count}/{max})',
  'settings.str.overviewMetricsLabel': 'ช่องค่าเรียลไทม์แถวแรก (ซ้าย → ขวา, 1–4, ลากเรียงได้)',
  'settings.str.overviewMetricsInactiveHint': 'บล็อก "ค่าเรียลไทม์" ถูกซ่อนอยู่ แต่การตั้งค่านี้ยังใช้กับ Hover Popup',
  'settings.str.addOverviewMetric': 'เพิ่มค่า ({count}/{max})',
  'settings.str.stepsSection': 'คอลัมน์ในตารางราย Step',
  'settings.str.stepsBadge': '{count} คอลัมน์',
  'settings.str.stepTurnRailToggle': 'เส้นแบ่งรอบคำถาม (Turn)',
  'settings.str.stepAgentBadgeToggle': 'ป้าย Main / Subagent',
  'settings.str.stepSpeedColorToggle': 'สีตามระดับความเร็ว',
  'settings.str.stepTokenComboLabel': 'รูปแบบรวม Token แบบกำหนดเอง',
  'settings.str.stepTokenComboPlaceholder': 'เช่น context:new:cache หรือ in:out:cache',
  'settings.str.stepTokenComboHint': 'ค่าที่ใช้ได้: context, in/new, out, cache, think, reply, total — คั่นด้วย : หรือ / (1–4 ค่า)',
  'settings.str.stepsColsLabel': 'คอลัมน์ที่แสดงใน "ราย Step" (ซ้าย → ขวา, อย่างน้อย 2, ลากเรียงได้)',
  'settings.str.addStepCol': 'เพิ่มคอลัมน์ ({count}/{max})',
  'settings.slot.dragHint': 'ลากขึ้นลงเพื่อสลับลำดับ',
  'settings.slot.moveUp': 'เลื่อนขึ้น',
  'settings.slot.moveDown': 'เลื่อนลง',
  'settings.slot.remove': 'เอาออก',
  'settings.slot.minReached': 'ต้องเหลืออย่างน้อย {min}',
  'settings.slot.alreadyAdded': 'เพิ่มแล้ว',
  'settings.mock.sessionTitle': 'ปรับปรุง Auth Middleware และ Session Cache',
  'settings.mock.subRole': 'API Audit',
  'settings.mock.turnPromptLatest': 'แก้บั๊ก Token Refresh ชนกันและเพิ่ม Test',
  'settings.mock.turnPromptPrev': 'ตรวจ Route Guards และระบบล้าง Session หมดอายุ',

  // Preferences -> Other Tab
  'settings.oth.modelTitle': 'รูปแบบชื่อโมเดล',
  'settings.oth.modelFormat': 'วิธีแสดงชื่อโมเดล',
  'settings.oth.modelShort': 'ชื่อย่อ (เช่น argon-4-high)',
  'settings.oth.modelUpstream': 'ชื่อเต็มระบบ (เช่น gemini-3.8-flash-n)',
  'settings.oth.modelUpstreamCompact': 'ตัดคำนำหน้าค่าย (ซ่อน gemini- / claude- / gpt-)',
  'settings.oth.orchFormat': 'รูปแบบชื่อ Orchestrator',
  'settings.oth.orchCompact': 'ชื่อย่อ (เช่น orchestrator-argon)',
  'settings.oth.orchFull': 'ชื่อเต็ม (เช่น gemini-pro-orchestrator)',
  'settings.oth.baselineTitle': 'ตั้งค่า Context Window ของโมเดล',
  'settings.oth.ctxRiskTitle': 'ระบบดักแก้คำขอถูกปิดใช้งานไว้',
  'settings.oth.ctxRiskBody': 'เพื่อความปลอดภัยสูงสุดของบัญชี Google ระบบดักจับและแก้ไข Context Limit ตอนส่งแชทถูกถอดออกจากปลั๊กอินชุดนี้แล้ว',
  'settings.oth.ctxRiskAcceptBtn': 'ดูค่าอ้างอิงจากแอปหลัก',
  'settings.oth.ctxModel': 'โมเดล',
  'settings.oth.ctxBaselineLabel': 'ขนาด Context Limit',
  'settings.oth.ctxChooseModel': 'เลือกโมเดล',
  'settings.oth.ctxDefault': 'ใช้ค่าเริ่มต้นของแอป',
  'settings.oth.ctxExpensive': '{name} (ใช้โควต้ามากขึ้น)',
  'settings.oth.ctxTokens': '{count} Token',
  'settings.oth.ctxUnavailable': '{name} (ไม่พร้อมใช้งาน)',
  'settings.oth.ctxConfigured': '{name} · ตั้งไว้แล้ว',
  'settings.oth.ctxConfiguredReported': '{name} · ตั้งไว้ / ล่าสุดเห็น {reported}',
  'settings.oth.ctxDefaultReported': 'ค่าเริ่มต้น · ล่าสุด {name}',
  'settings.oth.ctxReported': 'แอปหลักรายงานค่า {name} ในคำขอล่าสุด',
  'settings.oth.ctxMixed': 'ตั้งค่าแยกตามระดับ Thinking',
  'settings.oth.ctxMixedHint': 'แต่ละระดับ Thinking ตั้งค่าไว้ไม่เท่ากัน เลือกค่าเดียวเพื่อใช้เหมือนกันทุกระดับ',
  'settings.oth.ctxBaselineHint': 'ระบบดักแก้คำขอตอนส่งแชทถูกถอดออกแล้ว (แสดงค่าจากแอปหลักเท่านั้น)',
  'settings.oth.ctxNoModels': 'แอปหลักยังไม่ได้ส่งรายการโมเดลกลับมา',
  'settings.oth.ctxNoOptions': 'ไม่มีตัวเลือก Context เพิ่มเติมสำหรับโมเดลนี้',
  'settings.oth.customPriceTitle': 'กำหนดราคาและเพิ่มโมเดลเอง (ออฟไลน์)',
  'settings.oth.customPriceHint': 'รองรับโมเดลในอนาคตหรือโมเดลที่ยังไม่มีราคาในตาราง แปลงค่าเป็น USD/1M Token แบบออฟไลน์',
  'settings.oth.customPriceDetected': 'โมเดลใหม่ที่ยังไม่มีราคา ({count})',
  'settings.oth.customPriceConfigure': 'ตั้งราคา',
  'settings.oth.customPriceAllPriced': 'โมเดลทั้งหมดที่ตรวจพบมีราคาในระบบแล้ว (สามารถเพิ่มหรือทับราคาเองได้ด้านล่าง)',
  'settings.oth.customPriceModelId': 'Model ID / Key',
  'settings.oth.customPriceShort': 'ชื่อย่อที่แสดง',
  'settings.oth.customPriceFamily': 'กลุ่มโมเดล',
  'settings.oth.customPriceIn': 'Input ($/1M)',
  'settings.oth.customPriceCache': 'Cache ($/1M)',
  'settings.oth.customPriceOut': 'Output ($/1M)',
  'settings.oth.customPriceSave': 'บันทึกราคาโมเดล',
  'settings.oth.customPriceSavedList': 'รายการราคาที่ตั้งไว้เอง ({count})',
  'settings.oth.customPriceEmpty': 'ยังไม่มีโมเดลที่ตั้งราคาเอง',
  'settings.oth.customPriceEdit': 'แก้',
  'settings.oth.customPriceDelete': 'ลบ',
  'settings.oth.customPriceInvalid': 'กรุณากรอก Model ID และราคาตัวเลข >= 0 ให้ครบ',
  'settings.oth.maintTitle': 'จัดการ Cache และรีเซ็ต',
  'settings.oth.cacheLabel': 'Cache ประวัติแชทในเครื่อง',
  'settings.oth.cacheDesc': 'ล้าง Cache ที่คำนวณไว้ แล้วสแกนประวัติแชทในเครื่องใหม่ทั้งหมดทันที',
  'settings.oth.rebuildBtn': 'สแกน Cache ใหม่ทั้งหมด',
  'settings.oth.rebuildingBtn': 'กำลังสแกนใหม่…',
  'settings.oth.rebuildDone': 'สแกน Cache ประวัติใหม่เรียบร้อยแล้ว',
  'settings.oth.rebuildFailed': 'สแกน Cache ใหม่ไม่สำเร็จ',
  'settings.oth.resetLabel': 'คืนค่าเริ่มต้นทั้งหมด',
  'settings.oth.resetDesc': 'รีเซ็ตการตั้งค่าทั้งหมดกลับเป็นค่าเริ่มต้นของปลั๊กอิน',
  'settings.oth.resetAllBtn': 'คืนค่าเริ่มต้นทั้งหมด',
  'settings.oth.resetConfirmBtn': 'คลิกอีกครั้งเพื่อยืนยัน',
  'settings.oth.resettingBtn': 'กำลังรีเซ็ต…',
  'settings.oth.resetAllDone': 'คืนค่าเริ่มต้นทั้งหมดแล้ว',
});

// --- src/i18n/index.js ---
/**
 * @fileoverview Reactive lightweight i18n engine (`th-TH` / `en-US` / `auto`).
 * Default language is `'th-TH'`.
 */


const I18N_DICTIONARIES = Object.freeze({
  'th-TH': I18N_MESSAGES_TH_TH,
  'en-US': I18N_MESSAGES_EN_US,
});

function normalizeI18nLanguage(raw) {
  const val = String(raw ?? '').trim();
  if (val === 'auto') return 'auto';
  if (/^en(?:-|$)/i.test(val)) return 'en-US';
  return 'th-TH';
}

function detectHostSystemLocale() {
  try {
    if (typeof navigator !== 'undefined' && navigator.language) {
      const lang = String(navigator.language).toLowerCase();
      if (lang.startsWith('en')) return 'en-US';
      return 'th-TH';
    }
  } catch {
    // Ignore environment navigator read errors
  }
  return 'th-TH';
}

const i18nStore = createReactiveStore({
  language: 'th-TH',
  locale: 'th-TH',
});

function setI18nLanguage(rawLang) {
  const language = normalizeI18nLanguage(rawLang);
  const locale = language === 'auto' ? detectHostSystemLocale() : language;
  const cur = i18nStore.getState();
  if (cur.language !== language || cur.locale !== locale) {
    i18nStore.setState({ language, locale });
  }
  return locale;
}

function getEffectiveLocale() {
  return i18nStore.getState().locale || 'th-TH';
}

function isThaiLocale() {
  return getEffectiveLocale() === 'th-TH';
}

function isEnglishLocale() {
  return getEffectiveLocale() === 'en-US';
}

const LIVE_ACTIVITY_LABELS = Object.freeze({
  Thinking: { th: 'กำลังคิด', en: 'Thinking' },
  Responding: { th: 'กำลังพิมพ์คำตอบ', en: 'Responding' },
  'Running command': { th: 'กำลังรันคำสั่ง', en: 'Running command' },
  'Reading file': { th: 'กำลังอ่านไฟล์', en: 'Reading file' },
  'Editing file': { th: 'กำลังแก้ไขไฟล์', en: 'Editing file' },
  'Writing file': { th: 'กำลังเขียนไฟล์', en: 'Writing file' },
  'Searching code': { th: 'กำลังค้นหาโค้ด', en: 'Searching code' },
  'Finding files': { th: 'กำลังค้นหาไฟล์', en: 'Finding files' },
  'Reading webpage': { th: 'กำลังอ่านหน้าเว็บ', en: 'Reading webpage' },
  'Searching web': { th: 'กำลังค้นหาเว็บ', en: 'Searching web' },
  'Invoking subagent': { th: 'กำลังเรียก Subagent', en: 'Invoking subagent' },
  'Messaging subagent': { th: 'กำลังคุยกับ Subagent', en: 'Messaging subagent' },
  'Managing subagents': { th: 'กำลังจัดการ Subagent', en: 'Managing subagents' },
  'Background task': { th: 'งานเบื้องหลัง', en: 'Background task' },
  'Scheduled task': { th: 'งานตั้งเวลา', en: 'Scheduled task' },
  'Waiting for user choice': { th: 'รอผู้ใช้เลือก', en: 'Waiting for user choice' },
  'Searching marketplace': { th: 'กำลังค้นหา Marketplace', en: 'Searching marketplace' },
  'Calling MCP tool': { th: 'กำลังเรียก MCP', en: 'Calling MCP tool' },
  'Running tool': { th: 'กำลังรัน Tool', en: 'Running tool' },
  'Compacting context': { th: 'กำลังทำ Compact Context', en: 'Compacting context' },
  'Compaction done, resuming': { th: 'Compact เสร็จแล้ว กำลังคิดต่อ', en: 'Compaction done, resuming' },
  Done: { th: 'เสร็จแล้ว', en: 'Done' },
  Starting: { th: 'กำลังเริ่มต้น', en: 'Starting' },
  'Waiting for subagent': { th: 'รอ Subagent ทำงาน', en: 'Waiting for subagent' },
});

function translateLiveActivityText(rawText) {
  const text = String(rawText ?? '');
  if (!text) return '';
  const locale = getEffectiveLocale();
  const langKey = locale === 'en-US' ? 'en' : 'th';
  if (text.startsWith('Waiting approval · ')) {
    const inner = text.slice('Waiting approval · '.length);
    const prefix = langKey === 'en' ? 'Waiting approval · ' : 'รอยืนยัน · ';
    const mappedInner = LIVE_ACTIVITY_LABELS[inner]?.[langKey] || inner;
    return `${prefix}${mappedInner}`;
  }
  return LIVE_ACTIVITY_LABELS[text]?.[langKey] || text;
}

/**
 * Translate a message key with optional `{name}` variable interpolation.
 *
 * @param {string} key
 * @param {Record<string, string | number>} [vars]
 * @returns {string}
 */
function t(key, vars = undefined) {
  const locale = getEffectiveLocale();
  const dict = I18N_DICTIONARIES[locale] || I18N_MESSAGES_TH_TH;
  const template = dict[key] ?? I18N_MESSAGES_TH_TH[key] ?? I18N_MESSAGES_EN_US[key] ?? key;
  if (!vars || typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : ''
  );
}

// --- src/core/appearance.js ---
/**
 * @fileoverview Theme accent palette & panel font-scale appearance engine.
 * Applies CSS custom properties cleanly to Sidebar `:root` and Shadow DOM hosts,
 * while strictly isolating `#ag-usage-monitor-capsule` from font scaling.
 */

const THEME_ACCENT_PRESETS = Object.freeze([
  { key: 'host', labelKey: 'settings.gen.accentHost', cssColor: '' },
  { key: 'blue', labelKey: 'settings.gen.accentBlue', cssColor: 'hsl(217 84% 53%)' },
  { key: 'emerald', labelKey: 'settings.gen.accentEmerald', cssColor: 'hsl(152 66% 39%)' },
  { key: 'amber', labelKey: 'settings.gen.accentAmber', cssColor: 'hsl(34 88% 46%)' },
  { key: 'violet', labelKey: 'settings.gen.accentViolet', cssColor: 'hsl(262 76% 58%)' },
  { key: 'cyan', labelKey: 'settings.gen.accentCyan', cssColor: 'hsl(191 82% 41%)' },
  { key: 'rose', labelKey: 'settings.gen.accentRose', cssColor: 'hsl(346 78% 54%)' },
]);

const FONT_SCALE_FACTORS = Object.freeze({
  sm: 0.92,
  md: 1,
  lg: 1.08,
  xl: 1.15,
});

function normalizeClientThemeAccent(raw) {
  const val = String(raw ?? '').trim().toLowerCase();
  return THEME_ACCENT_PRESETS.some((p) => p.key === val) ? val : 'host';
}

function normalizeClientFontScale(raw) {
  const val = String(raw ?? '').trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(FONT_SCALE_FACTORS, val) ? val : 'sm';
}

function setOrClearStyleVar(el, propName, value) {
  if (!el || !el.style) return;
  if (value) {
    if (typeof el.style.setProperty === 'function') {
      el.style.setProperty(propName, value);
    } else {
      el.style[propName] = value;
    }
  } else if (typeof el.style.removeProperty === 'function') {
    el.style.removeProperty(propName);
  } else if (typeof el.style.setProperty === 'function') {
    el.style.setProperty(propName, '');
  }
}

/**
 * Synchronize theme accent and (optionally) font scale tokens onto a root/host element.
 *
 * @param {HTMLElement | null | undefined} targetEl
 * @param {object | null | undefined} settings
 * @param {{ includeFontScale?: boolean }} [options]
 */
function applyAppearanceToRoot(targetEl, settings, { includeFontScale = true } = {}) {
  if (!targetEl || !targetEl.style) return;
  const accentKey = normalizeClientThemeAccent(settings?.themeAccent);
  const preset = THEME_ACCENT_PRESETS.find((p) => p.key === accentKey) || THEME_ACCENT_PRESETS[0];

  if (preset.key !== 'host' && preset.cssColor) {
    setOrClearStyleVar(targetEl, '--user-accent-primary', preset.cssColor);
    setOrClearStyleVar(targetEl, '--user-accent-contrast', '#ffffff');
  } else {
    setOrClearStyleVar(targetEl, '--user-accent-primary', '');
    setOrClearStyleVar(targetEl, '--user-accent-contrast', '');
  }
  targetEl.setAttribute?.('data-accent', preset.key);

  if (includeFontScale) {
    const scaleKey = normalizeClientFontScale(settings?.fontScale);
    const factor = FONT_SCALE_FACTORS[scaleKey] ?? 1;
    setOrClearStyleVar(targetEl, '--ui-font-scale', factor === 1 ? '' : String(factor));
    targetEl.setAttribute?.('data-font-scale', scaleKey);
  } else {
    setOrClearStyleVar(targetEl, '--ui-font-scale', '');
    if (typeof targetEl.removeAttribute === 'function') {
      targetEl.removeAttribute('data-font-scale');
    }
  }
}

// --- src/core/domPatch.js ---
/**
 * @fileoverview Incremental DOM patching utilities and keyed list reconciler.
 * Prevents full innerHTML replacements and preserves active DOM element state.
 */

function h(tag, props = {}, children = []) {
  const el = document.createElement(tag);
  if (props) {
    for (const [key, val] of Object.entries(props)) {
      if (val === undefined || val === null || val === false) continue;
      if (key === 'className' || key === 'class') {
        el.className = String(val);
      } else if (key === 'dataset' && typeof val === 'object') {
        for (const [dk, dv] of Object.entries(val)) {
          if (dv !== undefined && dv !== null) {
            el.dataset[dk] = String(dv);
          }
        }
      } else if (key.startsWith('on') && typeof val === 'function') {
        const evt = key.slice(2).toLowerCase();
        el.addEventListener(evt, val);
      } else if (key === 'text') {
        el.textContent = String(val);
      } else if (val === true) {
        el.setAttribute(key, '');
      } else {
        el.setAttribute(key, String(val));
      }
    }
  }
  const childArray = Array.isArray(children) ? children : [children];
  for (const child of childArray) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      el.appendChild(document.createTextNode(String(child)));
    } else {
      el.appendChild(child);
    }
  }
  return el;
}

function patchText(el, nextValue) {
  if (!el) return false;
  const nextStr = String(nextValue ?? '');
  if (el.textContent === nextStr) {
    return false;
  }
  el.textContent = nextStr;
  return true;
}

function patchAttr(el, attrName, nextValue) {
  if (!el) return false;
  if (nextValue === null || nextValue === undefined || nextValue === false) {
    let mutated = false;
    if (el.hasAttribute(attrName)) {
      el.removeAttribute(attrName);
      mutated = true;
    }
    if (attrName === 'value' && 'value' in el && el.value !== '') {
      el.value = '';
      mutated = true;
    }
    return mutated;
  }
  const strVal = nextValue === true ? '' : String(nextValue);
  let mutated = false;
  if (el.getAttribute(attrName) !== strVal) {
    el.setAttribute(attrName, strVal);
    mutated = true;
  }
  if (attrName === 'value' && 'value' in el && el.value !== strVal) {
    el.value = strVal;
    mutated = true;
  }
  return mutated;
}

function patchClasses(el, classMap) {
  if (!el || !classMap) return false;
  let mutated = false;
  for (const [cls, active] of Object.entries(classMap)) {
    if (!cls) continue;
    const shouldHave = Boolean(active);
    const tokens = String(cls).split(/\s+/).filter(Boolean);
    for (const tok of tokens) {
      const has = el.classList.contains(tok);
      if (has !== shouldHave) {
        el.classList.toggle(tok, shouldHave);
        mutated = true;
      }
    }
  }
  return mutated;
}

function patchStyleVar(el, varName, nextValue) {
  if (!el) return false;
  const strVal = String(nextValue ?? '');
  const prev = el.style.getPropertyValue(varName);
  if (prev === strVal) {
    return false;
  }
  el.style.setProperty(varName, strVal);
  return true;
}

/**
 * Shadow DOM `composedPath()` 
 *
 * @param {Event|null|undefined} event
 * @param {Node|null|undefined} element
 * @returns {boolean}
 */
function isEventInside(event, element) {
  if (!event || !element) return false;
  if (typeof event.composedPath === 'function') {
    const path = event.composedPath();
    if (Array.isArray(path) && path.includes(element)) {
      return true;
    }
  }
  const target = event.target;
  return Boolean(target && typeof element.contains === 'function' && element.contains(target));
}

const keyedListState = new WeakMap();

/**
 * Keyed incremental list reconciler.
 * Reuses existing DOM nodes by key and patches only changed items in-place.
 */
function patchKeyedList(container, items, { keyFn, sigFn, createRow, updateRow }) {
  if (!container) return;
  let map = keyedListState.get(container);
  if (!map) {
    map = new Map();
    keyedListState.set(container, map);
  }

  const nextKeys = new Set();
  const seenInPass = new Map();
  const orderedNodes = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const rawKey = String(keyFn(item, i));
    const dupIdx = seenInPass.get(rawKey) || 0;
    seenInPass.set(rawKey, dupIdx + 1);
    const key = dupIdx === 0 ? rawKey : `${rawKey}__dup_${dupIdx}`;
    const sig = sigFn ? String(sigFn(item, i)) : JSON.stringify(item);
    nextKeys.add(key);

    let record = map.get(key);
    if (!record) {
      const created = createRow(item, i);
      record = {
        el: created.el,
        refs: created.refs,
        sig,
      };
      updateRow(record.refs, item, i, record.el);
      map.set(key, record);
    } else if (record.sig !== sig) {
      record.sig = sig;
      updateRow(record.refs, item, i, record.el);
    }
    orderedNodes.push(record.el);
  }

  // Remove stale keys
  for (const [oldKey, record] of map.entries()) {
    if (!nextKeys.has(oldKey)) {
      if (record.el.parentNode === container) {
        container.removeChild(record.el);
      }
      map.delete(oldKey);
    }
  }

  if (!container.firstChild && orderedNodes.length > 1 && typeof document.createDocumentFragment === 'function') {
    const fragment = document.createDocumentFragment();
    for (const node of orderedNodes) {
      fragment.appendChild(node);
    }
    container.appendChild(fragment);
    return;
  }

  // Reorder or insert nodes with minimal DOM moves
  for (let i = 0; i < orderedNodes.length; i++) {
    const targetNode = orderedNodes[i];
    const currentNode = container.children[i] || null;
    if (currentNode !== targetNode) {
      container.insertBefore(targetNode, currentNode);
    }
  }
}

// --- src/core/component.js ---
/**
 * @fileoverview Vue-inspired lightweight component kernel supporting
 * props, custom v-model value transmission (emit('update:modelValue', val)),
 * reactive subscriptions, and lifecycle cleanup.
 */

function defineComponent({ name, setup }) {
  return function createInstance(initialProps = {}) {
    const props = { ...initialProps };
    const cleanups = [];

    function emit(event, payload) {
      // Support Vue-style onUpdateModelValue / onChange prop callbacks
      if (event === 'update:modelValue') {
        if (typeof props.onUpdateModelValue === 'function') {
          props.onUpdateModelValue(payload);
        }
        if (typeof props.onChange === 'function') {
          props.onChange(payload);
        }
      }
    }

    function onCleanup(fn) {
      if (typeof fn === 'function') {
        cleanups.push(fn);
      }
    }

    let setupResult = null;

    function setProps(nextProps = {}) {
      Object.assign(props, nextProps);
      if (setupResult && typeof setupResult.onPropsChange === 'function') {
        setupResult.onPropsChange(props);
      }
    }

    function setValue(nextValue) {
      setProps({ modelValue: nextValue });
    }

    setupResult = setup({
      props,
      getProps: () => props,
      setProps,
      emit,
      onCleanup,
    });

    function destroy() {
      for (const fn of cleanups.splice(0)) {
        try {
          fn();
        } catch (err) {
          console.error(`[${name}] cleanup error:`, err);
        }
      }
      if (setupResult.el?.parentNode) {
        setupResult.el.parentNode.removeChild(setupResult.el);
      }
    }

    return {
      name,
      el: setupResult.el,
      refs: setupResult.refs || {},
      setProps,
      setValue,
      destroy,
      ...setupResult.methods,
    };
  };
}

// --- src/core/formatters.js ---
/**
 * @fileoverview Pure formatting utilities for speed metrics, token counts,
 * USD estimates, countdown timers, and custom datetime displays.
 */


const EN_MONTH_SHORT = Object.freeze([
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]);
const TH_MONTH_SHORT = Object.freeze([
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
]);

function formatMetric(value, unit = '') {
  return Number.isFinite(value) ? `${value.toFixed(1)}${unit}` : '—';
}

function formatCachePct(value) {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  const num = Math.max(0, Math.min(100, +Number(value).toFixed(1)));
  return `${num}%`;
}

function getSpeedToneClass(tokPerSec) {
  if (tokPerSec == null || !Number.isFinite(Number(tokPerSec)) || Number(tokPerSec) <= 0) {
    return 'tone-muted';
  }
  const v = Number(tokPerSec);
  if (v >= 60) return 'tone-good';
  if (v >= 35) return 'tone-info';
  if (v >= 20) return 'tone-warn';
  return 'tone-danger';
}

function getCacheToneClass(cacheHitPct, promptTokens = null) {
  if (cacheHitPct == null || !Number.isFinite(Number(cacheHitPct))) {
    return 'tone-muted';
  }
  const v = Number(cacheHitPct);
  if (promptTokens != null && Number(promptTokens) <= 0 && v <= 0) {
    return 'tone-muted';
  }
  if (v >= 85) return 'tone-good';
  if (v >= 65) return 'tone-info';
  if (v >= 30) return 'tone-warn';
  return 'tone-danger';
}

function getStepCostToneClass(costUsd) {
  if (costUsd == null || !Number.isFinite(Number(costUsd))) return '';
  const v = Number(costUsd);
  if (v >= 0.3) return 'tone-danger';
  if (v >= 0.15) return 'tone-warn';
  return '';
}

function getTtftToneClass(ttftSec) {
  if (ttftSec == null || !Number.isFinite(Number(ttftSec)) || Number(ttftSec) < 0) return '';
  const v = Number(ttftSec);
  if (v >= 30) return 'tone-danger';
  if (v >= 18) return 'tone-warn';
  return '';
}

function formatTokens(num) {
  const n = Number(num || 0);
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

function formatTokensPrecise(num) {
  const n = Number(num || 0);
  if (n <= 0) return '0';
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

const DEFAULT_THB_RATE = 33.95;

function formatApproxCurrency(usdAmount, symbol, rate) {
  const converted = Number(usdAmount || 0) * rate;
  if (converted <= 0) return `≈ ${symbol}0`;
  if (converted >= 10) return `≈ ${symbol}${Math.round(converted)}`;
  return `≈ ${symbol}${converted.toFixed(1)}`;
}

function formatCnyApprox(usdAmount, rate = undefined) {
  const resolvedRate = rate !== undefined && rate !== null && Number.isFinite(Number(rate)) && Number(rate) > 0
    ? Number(rate)
    : DEFAULT_THB_RATE;
  return formatApproxCurrency(usdAmount, '฿', resolvedRate);
}

function formatStepDateTime(createdAtMs) {
  const ms = Number(createdAtMs || 0);
  if (!(ms > 0) || !Number.isFinite(ms)) return '';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  const hhmmss = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  if (isThaiLocale()) {
    const mon = TH_MONTH_SHORT[d.getMonth()] || '';
    return `${d.getDate()} ${mon} ${d.getFullYear()} · ${hhmmss}`;
  }
  const mon = EN_MONTH_SHORT[d.getMonth()] || '';
  return `${mon} ${d.getDate()}, ${d.getFullYear()} · ${hhmmss}`;
}

function formatDateSpanBadge(startMs, endMs) {
  const s = startMs && Number.isFinite(startMs) ? new Date(startMs) : new Date();
  const e = endMs && Number.isFinite(endMs) ? new Date(endMs) : new Date();
  if (isThaiLocale()) {
    const sMon = TH_MONTH_SHORT[s.getMonth()] || '';
    const eMon = TH_MONTH_SHORT[e.getMonth()] || '';
    if (s.getFullYear() !== e.getFullYear()) {
      return `${s.getDate()} ${sMon} ${s.getFullYear()} ~ ${e.getDate()} ${eMon} ${e.getFullYear()}`;
    }
    return `${s.getDate()} ${sMon} ~ ${e.getDate()} ${eMon}`;
  }
  const sMon = EN_MONTH_SHORT[s.getMonth()] || '';
  const eMon = EN_MONTH_SHORT[e.getMonth()] || '';
  if (s.getFullYear() !== e.getFullYear()) {
    return `${sMon} ${s.getDate()}, ${s.getFullYear()} ~ ${eMon} ${e.getDate()}, ${e.getFullYear()}`;
  }
  return `${sMon} ${s.getDate()} ~ ${eMon} ${e.getDate()}`;
}

function formatUsd(amount, { precise = false } = {}) {
  if (amount == null || !Number.isFinite(Number(amount))) return t('fmt.pending');
  const val = Number(amount || 0);
  if (precise) {
    if (val > 0 && val < 0.001) return '<$0.001';
    return val >= 1 ? `$${val.toFixed(2)}` : `$${val.toFixed(3)}`;
  }
  return `$${val.toFixed(2)}`;
}

const SPEED_REASON_LABELS = {
  __proto__: null,
  incomplete_or_invalid_timing: 'fmt.speedIncomplete',
  canceled: 'fmt.speedCanceled',
  compaction_timing_unavailable: 'fmt.speedCompactionTimingUnavailable',
  invalid_output_tokens: 'fmt.speedInvalidOutput',
  inconsistent_timing: 'fmt.speedInconsistent',
  short_timing: 'fmt.speedShort',
  legacy_cache: 'fmt.speedLegacy',
};

function speedReasonText(reason) {
  const label = SPEED_REASON_LABELS[reason];
  return label ? t(label) : '';
}

function sampleSummary(summary) {
  const valid = summary?.sampleCount || 0;
  const excluded = summary?.excludedCount || 0;
  return t('fmt.sampleSteps', { valid, total: valid + excluded });
}

function formatCountdown(isoTime, nowMs = Date.now()) {
  if (!isoTime) return t('fmt.resetUnknown');
  const targetMs = Date.parse(isoTime);
  if (!Number.isFinite(targetMs) || targetMs <= 0) return t('fmt.resetUnknown');
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) return t('fmt.resetSoon');
  if (diffMs < 60_000) return t('fmt.resetUnder1m');

  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) return t('fmt.resetDaysHours', { d: days, h: hours });
  if (hours > 0) return t('fmt.resetHoursMins', { h: hours, m: minutes });
  return t('fmt.resetMins', { m: minutes });
}

function formatCompactDateTime(ms) {
  if (!ms || !Number.isFinite(ms)) return t('fmt.selectTime');
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatElapsedSec(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const remS = s % 60;
  if (m < 60) {
    return `${m}m ${String(remS).padStart(2, '0')}s`;
  }
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return `${h}h ${remM}m`;
}

/**
 * `'short'` | `'upstream_compact'` ID | `'upstream'` ID 
 *
 * @param {unknown} mode
 * @param {unknown} [legacyShowUpstream]
 * @returns {'short'|'upstream_compact'|'upstream'}
 */
function normalizeModelDisplayMode(mode, legacyShowUpstream) {
  const m = String(mode ?? '').trim().toLowerCase();
  if (m === 'upstream' || m === 'raw' || m === 'full') return 'upstream';
  if (m === 'upstream_compact' || m === 'compact_upstream' || m === 'trimmed') {
    return 'upstream_compact';
  }
  if (m === 'short') return 'short';
  if (legacyShowUpstream === true) return 'upstream';
  return 'short';
}

/**
 * ID `gemini-` `claude-` `gpt-` 
 *
 * @param {string} rawText
 * @returns {string}
 */
function stripVendorModelPrefix(rawText) {
  return String(rawText || '')
    .trim()
    .replace(/^(?:gemini|claude|gpt)-(?=.+)/i, '');
}

function stripCompactionMarker(rawText) {
  return String(rawText || '')
    .replace(/(?:·compact|\[auto[- ]?compact\])\s*$/iu, '')
    .trim();
}

/**
 * Orchestrator ID `'compact'` vs `'full'` ID `'compact'` 
 *
 * @param {unknown} mode
 * @returns {'compact'|'full'}
 */
function normalizeOrchestratorIdDisplayMode(mode) {
  return String(mode ?? '').trim().toLowerCase() === 'full' ? 'full' : 'compact';
}

/**
 * 
 *
 * 
 * - Orchestrator `Orchestrator (Carbon)` `Orchestrator (Argon)` `gemini-flash-worker-agy` / `M669` 
 * `orchestratorIdMode` `'compact'` `orchestrator-carbon` / `orchestrator-argon` / `worker-agy-hydrogen` 
 * `'full'` ID 
 * - `modelDisplayMode` `'short'` | `'upstream_compact'` | `'upstream'` `showUpstreamModel` 
 * - `baseText` `compactionSuffix` `· ` 
 *
 * @param {object|null|undefined} target
 * @param {{ modelDisplayMode?: string, showUpstreamModel?: boolean, orchestratorIdMode?: string }|boolean} [settings]
 * @param {{ preferLabelInShort?: boolean, fallback?: string }} [options]
 * @returns {{ text: string, baseText: string, compactionSuffix: string, isCompaction: boolean, title: string, isOrchestratorSeries: boolean }}
 */
function resolveModelDisplayInfo(target, settings = {}, options = {}) {
  const modelDisplayMode =
    typeof settings === 'boolean'
      ? settings
        ? 'upstream'
        : 'short'
      : normalizeModelDisplayMode(settings?.modelDisplayMode, settings?.showUpstreamModel);
  const showUpstream = modelDisplayMode !== 'short';
  const orchestratorMode = normalizeOrchestratorIdDisplayMode(
    typeof settings === 'object' && settings ? settings.orchestratorIdMode : 'compact'
  );
  const preferLabelInShort = Boolean(options?.preferLabelInShort);
  const fallback = options?.fallback ?? t('fmt.unknownModel');

  if (!target || typeof target !== 'object') {
    return {
      text: fallback,
      baseText: fallback,
      compactionSuffix: '',
      isCompaction: false,
      title: fallback,
      isOrchestratorSeries: false,
    };
  }

  const shortText = String(
    target.activeModelShort ?? target.modelShort ?? target.shortName ?? ''
  ).trim();
  const labelText = String(
    target.activeModelLabel ?? target.modelLabel ?? target.label ?? ''
  ).trim();
  const upstreamText = String(
    target.activeModelUpstream ?? target.modelUpstream ?? target.upstreamName ?? ''
  ).trim();
  const responseText = String(target.responseModel ?? '').trim();
  const modelKeyText = String(target.modelKey ?? '').trim();

  const isCompaction =
    Boolean(target.isCompactionStep) ||
    /·compact\s*$/iu.test(shortText) ||
    /·compact\s*$/iu.test(upstreamText) ||
    /·compact\s*$/iu.test(labelText) ||
    /\[auto[- ]?compact\]\s*$/iu.test(labelText);

  const compactionSuffix = isCompaction ? t('fmt.compactionSuffix') : '';

  const combined = `${modelKeyText} ${shortText} ${labelText} ${upstreamText} ${responseText}`;
  const isOrchWorker =
    /\bMODEL_PLACEHOLDER_M669\b|\b[a-z0-9.-]*worker-agy\b|\bworker-agy-hydrogen\b|\bOrchestrator\s+Worker\b/i.test(
      combined
    );
  const isOrchSeries =
    isOrchWorker ||
    /\bgemini-pro-orchestrator(?:-argon)?\b|\borchestrator-(?:carbon|argon)\b|\borch-(?:carbon|argon)(?:·compact)?(?=\s|$)|Orchestrator\s*\((?:Carbon|Argon)\)|\bMODEL_PLACEHOLDER_M(?:667|681)\b/i.test(
      combined
    );

  if (isOrchSeries) {
    let compactId = 'orchestrator-carbon';
    let fullId = 'gemini-pro-orchestrator (carbon-4)';
    if (isOrchWorker) {
      compactId = 'worker-agy-hydrogen';
      fullId = 'gemini-flash-worker-agy (hydrogen-4)';
    } else if (/\bargon\b|\bMODEL_PLACEHOLDER_M681\b|\borch-argon\b/i.test(combined)) {
      compactId = 'orchestrator-argon';
      fullId = 'gemini-pro-orchestrator-argon (argon-4)';
    }
    const baseText = orchestratorMode === 'full' ? fullId : compactId;
    const text = `${baseText}${compactionSuffix}`;
    const multiUpstream =
      Array.isArray(target.upstreamModels) && target.upstreamModels.length > 1
        ? target.upstreamModels.join(' / ')
        : '';
    const title = multiUpstream || `${fullId}${compactionSuffix}`;
    return {
      text,
      baseText,
      compactionSuffix,
      isCompaction,
      title,
      isOrchestratorSeries: true,
    };
  }

  const rawSelected =
    (showUpstream
      ? upstreamText || responseText || shortText || labelText
      : preferLabelInShort
        ? labelText || shortText
        : shortText || labelText) || fallback;
  const rawBaseTrimmed = stripCompactionMarker(rawSelected);
  const cleanRawBase =
    (rawBaseTrimmed && rawBaseTrimmed !== 'Unknown Model' ? rawBaseTrimmed : '') || fallback;
  const baseText =
    modelDisplayMode === 'upstream_compact'
      ? stripVendorModelPrefix(cleanRawBase) || cleanRawBase
      : cleanRawBase;
  const text = `${baseText}${compactionSuffix}`;
  const fullUpstreamWithSuffix = `${cleanRawBase}${compactionSuffix}`;
  const standardTitle =
    showUpstream && Array.isArray(target.upstreamModels) && target.upstreamModels.length > 1
      ? target.upstreamModels.join(' / ')
      : showUpstream
        ? fullUpstreamWithSuffix
        : text;
  return {
    text,
    baseText,
    compactionSuffix,
    isCompaction,
    title: standardTitle,
    isOrchestratorSeries: false,
  };
}

/**
 * (`resolveModelDisplayInfo`) 
 * “ ID” `upstreamName` 
 * Token / 
 *
 * @param {object[]} [models=[]]
 * @param {object|boolean} [settings={}]
 * @param {{ preferLabelInShort?: boolean, fallback?: string }} [options={}]
 * @returns {object[]}
 */
function mergeModelsByDisplayName(models = [], settings = {}, options = {}) {
  if (!Array.isArray(models) || models.length === 0) return [];
  const showUpstream =
    typeof settings === 'boolean'
      ? settings
      : normalizeModelDisplayMode(settings?.modelDisplayMode, settings?.showUpstreamModel) !== 'short';
  const byDisplay = new Map();

  for (const m of models) {
    if (!m || typeof m !== 'object') continue;
    const disp = resolveModelDisplayInfo(m, settings, options);
    const key = String(disp.text || options?.fallback || '—').trim() || '—';

    const calls = Math.max(0, Number(m.calls || 0));
    const inTok = Math.max(0, Number(m.inputTokens || 0));
    const cacheTok = Math.max(0, Number(m.cacheReadTokens || 0));
    const outTok = Math.max(0, Number(m.outputTokens || 0));
    const thinkTok = Math.max(0, Number(m.thinkingTokens || 0));
    const respTok =
      m.responseTokens != null
        ? Math.max(0, Number(m.responseTokens))
        : Math.max(0, outTok - thinkTok);
    const totTok = Math.max(0, Number(m.totalTokens ?? inTok + cacheTok + outTok));
    const costUsd = Number.isFinite(Number(m.costUsd)) ? Math.max(0, Number(m.costUsd)) : 0;
    const unpricedCalls = Math.max(0, Number(m.unpricedCalls || 0));

    const speedSampleCount = Math.max(0, Number(m.speedSummary?.sampleCount || 0));
    const speedExcludedCount = Math.max(0, Number(m.speedSummary?.excludedCount || 0));
    const speedWeight = speedSampleCount > 0 ? speedSampleCount : Math.max(1, outTok || calls || 1);
    const hasSpeed = m.avgTokPerSec != null && Number.isFinite(Number(m.avgTokPerSec)) && Number(m.avgTokPerSec) > 0;

    const ttftSampleCount = Math.max(0, Number(m.ttftSampleCount || 0));
    const ttftWeight = ttftSampleCount > 0 ? ttftSampleCount : Math.max(1, calls || 1);
    const hasTtft = m.avgTtftSec != null && Number.isFinite(Number(m.avgTtftSec)) && Number(m.avgTtftSec) >= 0;

    let acc = byDisplay.get(key);
    if (!acc) {
      acc = {
        baseItem: m,
        mergedCount: 1,
        displayText: key,
        firstTitle: disp.title || key,
        titleSet: new Set(disp.title ? [disp.title] : []),
        upstreamSet: new Set(
          Array.isArray(m.upstreamModels) ? m.upstreamModels.filter(Boolean) : []
        ),
        sourceLabels: m.label ? [m.label] : [],
        calls,
        inputTokens: inTok,
        cacheReadTokens: cacheTok,
        outputTokens: outTok,
        thinkingTokens: thinkTok,
        responseTokens: respTok,
        totalTokens: totTok,
        costUsd,
        unpricedCalls,
        speedWeightedSum: hasSpeed ? Number(m.avgTokPerSec) * speedWeight : 0,
        speedWeight: hasSpeed ? speedWeight : 0,
        speedSampleCount,
        speedExcludedCount,
        ttftWeightedSum: hasTtft ? Number(m.avgTtftSec) * ttftWeight : 0,
        ttftWeight: hasTtft ? ttftWeight : 0,
        ttftSampleCount,
      };
      if (m.upstreamName) acc.upstreamSet.add(m.upstreamName);
      byDisplay.set(key, acc);
      continue;
    }

    acc.mergedCount += 1;
    if (disp.title) acc.titleSet.add(disp.title);
    if (Array.isArray(m.upstreamModels)) {
      for (const u of m.upstreamModels) {
        if (u) acc.upstreamSet.add(u);
      }
    }
    if (m.upstreamName) acc.upstreamSet.add(m.upstreamName);
    if (m.label && !acc.sourceLabels.includes(m.label)) {
      acc.sourceLabels.push(m.label);
    }

    acc.calls += calls;
    acc.inputTokens += inTok;
    acc.cacheReadTokens += cacheTok;
    acc.outputTokens += outTok;
    acc.thinkingTokens += thinkTok;
    acc.responseTokens += respTok;
    acc.totalTokens += totTok;
    acc.costUsd += costUsd;
    acc.unpricedCalls += unpricedCalls;

    if (hasSpeed) {
      acc.speedWeightedSum += Number(m.avgTokPerSec) * speedWeight;
      acc.speedWeight += speedWeight;
    }
    acc.speedSampleCount += speedSampleCount;
    acc.speedExcludedCount += speedExcludedCount;

    if (hasTtft) {
      acc.ttftWeightedSum += Number(m.avgTtftSec) * ttftWeight;
      acc.ttftWeight += ttftWeight;
    }
    acc.ttftSampleCount += ttftSampleCount;
  }

  return Array.from(byDisplay.values()).map((acc) => {
    if (acc.mergedCount === 1) {
      return {
        ...acc.baseItem,
        displayText: acc.displayText,
        displayTitle: acc.firstTitle,
        sourceLabels: acc.sourceLabels,
      };
    }
    const promptTok = acc.inputTokens + acc.cacheReadTokens;
    const cacheHitPct = promptTok > 0 ? +((acc.cacheReadTokens / promptTok) * 100).toFixed(1) : 0;
    const avgTokPerSec =
      acc.speedWeight > 0 ? +(acc.speedWeightedSum / acc.speedWeight).toFixed(1) : null;
    const avgTtftSec =
      acc.ttftWeight > 0 ? +(acc.ttftWeightedSum / acc.ttftWeight).toFixed(1) : null;
    const upstreamModels = Array.from(acc.upstreamSet);
    const displayTitle =
      showUpstream && upstreamModels.length > 1
        ? upstreamModels.join(' / ')
        : Array.from(acc.titleSet).join(' / ') || acc.displayText;

    return {
      ...acc.baseItem,
      calls: acc.calls,
      inputTokens: acc.inputTokens,
      cacheReadTokens: acc.cacheReadTokens,
      outputTokens: acc.outputTokens,
      thinkingTokens: acc.thinkingTokens,
      responseTokens: acc.responseTokens,
      totalTokens: acc.totalTokens,
      costUsd: +acc.costUsd.toFixed(6),
      unpricedCalls: acc.unpricedCalls,
      cacheHitPct,
      avgTokPerSec,
      avgTtftSec,
      ttftSampleCount: acc.ttftSampleCount,
      speedSummary: acc.baseItem.speedSummary
        ? {
            ...acc.baseItem.speedSummary,
            sampleCount: acc.speedSampleCount,
            excludedCount: acc.speedExcludedCount,
            avgTokPerSec,
          }
        : undefined,
      upstreamModels,
      displayText: acc.displayText,
      displayTitle,
      sourceLabels: acc.sourceLabels,
    };
  });
}

// --- src/core/httpClient.js ---
/**
 * @fileoverview Async HTTP client with AbortController cancellation for stale
 * polling requests, concurrent GET deduplication, and dual-mode transport
 * (Sidecar Webview `window.sidecar.fetch` + Main Window Loopback Bridge).
 */

const inFlightGets = new Map();
const activeControllers = new Map();

/**
 * `port` `token` `bundleVersion` `stylesCss` 
 *
 * @returns {{ port: number, token: string, bundleVersion?: string, stylesCss?: string } | null}
 */
function getWindowBridgeConfig() {
  if (typeof window === 'undefined') return null;
  const br = window.__AGUsageMonitorBridge;
  const port = Number(br?.port || 0);
  if (br && Number.isInteger(port) && port > 0 && typeof br.token === 'string' && br.token) {
    return br;
  }
  return null;
}

/**
 * Webview 
 *
 * @returns {boolean}
 */
function isWindowOverlayMode() {
  if (typeof window === 'undefined') return false;
  if (window.sidecar?.fetch) return false;
  return Boolean(getWindowBridgeConfig());
}

/**
 * Sidecar CDP `Runtime.evaluate` RPC CSP/ HTTP 
 *
 * @param {Array<{ id: string, ok: boolean, status?: number, data?: any, error?: string }>} responses
 * @returns {number}
 */
function deliverCdpBridgeResponses(responses) {
  const br = getWindowBridgeConfig();
  if (!br || !(br.rpcPending instanceof Map) || !Array.isArray(responses)) return 0;
  let delivered = 0;
  for (const item of responses) {
    const entry = br.rpcPending.get(item?.id);
    if (!entry) continue;
    br.rpcPending.delete(item.id);
    delivered += 1;
    if (item.ok) {
      entry.resolve(item.data);
    } else {
      entry.reject(new Error(item.error || `HTTP ${item.status || 500}`));
    }
  }
  return delivered;
}

function callViaCdpBridge(bridge, path, { method, body, signal, cdpTimeoutMs }) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      const abortErr = new Error('Request aborted');
      abortErr.name = 'AbortError';
      reject(abortErr);
      return;
    }
    if (!Array.isArray(bridge.rpcQueue)) bridge.rpcQueue = [];
    if (!(bridge.rpcPending instanceof Map)) bridge.rpcPending = new Map();

    const reqId = `rpc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const cleanupQueueItem = () => {
      if (!Array.isArray(bridge.rpcQueue)) return;
      const idx = bridge.rpcQueue.findIndex((item) => item?.id === reqId);
      if (idx >= 0) bridge.rpcQueue.splice(idx, 1);
    };

    const timeoutId = setTimeout(() => {
      bridge.rpcPending.delete(reqId);
      cleanupQueueItem();
      reject(new Error('CDP bridge timeout'));
    }, cdpTimeoutMs);

    const onAbort = () => {
      clearTimeout(timeoutId);
      bridge.rpcPending.delete(reqId);
      cleanupQueueItem();
      const abortErr = new Error('Request aborted');
      abortErr.name = 'AbortError';
      reject(abortErr);
    };
    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }

    bridge.rpcPending.set(reqId, {
      resolve: (data) => {
        clearTimeout(timeoutId);
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve(data);
      },
      reject: (err) => {
        clearTimeout(timeoutId);
        if (signal) signal.removeEventListener('abort', onAbort);
        reject(err);
      },
    });

    if (bridge.rpcQueue.length >= 16) {
      const dropped = bridge.rpcQueue.shift();
      if (dropped?.id) {
        const stale = bridge.rpcPending.get(dropped.id);
        bridge.rpcPending.delete(dropped.id);
        stale?.reject(new Error('CDP queue superseded'));
      }
    }
    bridge.rpcQueue.push({ id: reqId, path, method, body });
  });
}

async function callSidecarApi(path, { method = 'GET', body, abortKey = '', cdpTimeoutMs = 3500 } = {}) {
  const upperMethod = method.toUpperCase();
  const dedupKey = upperMethod === 'GET' && !abortKey ? path : '';

  if (dedupKey && inFlightGets.has(dedupKey)) {
    return inFlightGets.get(dedupKey);
  }

  let signal;
  let requestController = null;
  if (abortKey && typeof AbortController !== 'undefined') {
    const prev = activeControllers.get(abortKey);
    if (prev) {
      prev.abort();
    }
    requestController = new AbortController();
    activeControllers.set(abortKey, requestController);
    signal = requestController.signal;
  }

  const execHttpOnce = async (activeBridge) => {
    const sidecar = typeof window !== 'undefined' ? window.sidecar : null;
    const fetchFn = sidecar?.fetch
      ? sidecar.fetch.bind(sidecar)
      : typeof window !== 'undefined' && typeof window.fetch === 'function'
        ? window.fetch.bind(window)
        : globalThis.fetch.bind(globalThis);
    const requestUrl = activeBridge ? `http://127.0.0.1:${activeBridge.port}${path}` : path;
    const headers = {};
    if (body !== undefined || !activeBridge) {
      headers['Content-Type'] = 'application/json';
    }
    if (activeBridge) {
      headers['X-Usage-Monitor-Token'] = activeBridge.token;
    }
    const res = await fetchFn(requestUrl, {
      method: upperMethod,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
    if (signal?.aborted) {
      const abortErr = new Error('Request aborted');
      abortErr.name = 'AbortError';
      throw abortErr;
    }
    const data = await res.json().catch(() => ({}));
    if (signal?.aborted) {
      const abortErr = new Error('Request aborted');
      abortErr.name = 'AbortError';
      throw abortErr;
    }
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    if (activeBridge) {
      activeBridge.transportMode = 'http';
    }
    return data;
  };

  const fallbackViaCdpWithRecovery = async (initialBridge) => {
    initialBridge.transportMode = 'cdp';
    try {
      return await callViaCdpBridge(initialBridge, path, {
        method: upperMethod,
        body,
        signal,
        cdpTimeoutMs,
      });
    } catch (cdpErr) {
      if (signal?.aborted || cdpErr?.name === 'AbortError') {
        throw cdpErr;
      }
      // CDP HTTP
      const latestBridge = getWindowBridgeConfig() || initialBridge;
      latestBridge.transportMode = 'http';
      return execHttpOnce(latestBridge);
    }
  };

  const runRequest = async () => {
    const sidecar = typeof window !== 'undefined' ? window.sidecar : null;
    const bridge = !sidecar?.fetch ? getWindowBridgeConfig() : null;
    if (bridge && bridge.transportMode === 'cdp') {
      return fallbackViaCdpWithRecovery(bridge);
    }

    try {
      return await execHttpOnce(bridge);
    } catch (fetchErr) {
      if (signal?.aborted || fetchErr?.name === 'AbortError') {
        throw fetchErr;
      }
      if (!bridge) {
        // Webview Worker 180ms
        if (upperMethod === 'GET') {
          await new Promise((r) => setTimeout(r, 180));
          if (!signal?.aborted) {
            return execHttpOnce(null);
          }
        }
        throw fetchErr;
      }
      // CSP connect-src HTTP CDP
      return fallbackViaCdpWithRecovery(bridge);
    }
  };

  const promise = runRequest().finally(() => {
    if (dedupKey) {
      inFlightGets.delete(dedupKey);
    }
    if (abortKey && requestController && activeControllers.get(abortKey) === requestController) {
      activeControllers.delete(abortKey);
    }
  });

  if (dedupKey) {
    inFlightGets.set(dedupKey, promise);
  }
  return promise;
}

// --- src/store/uiStore.js ---
/**
 * @fileoverview UI navigation and view state store.
 */


const VIEW_TABS = Object.freeze([
  { value: 'overview', label: 'Live', icon: 'pulse' },
  { value: 'consumption', label: 'Usage', icon: 'chart-bar' },
  { value: 'steps', label: 'Steps', icon: 'table' },
  { value: 'settings', label: 'Settings', icon: 'sliders' },
]);

function getViewTabs() {
  return [
    { value: 'overview', label: t('nav.overview'), icon: 'pulse' },
    { value: 'consumption', label: t('nav.consumption'), icon: 'chart-bar' },
    { value: 'steps', label: t('nav.steps'), icon: 'table' },
    { value: 'settings', label: t('nav.settings'), icon: 'sliders' },
  ];
}

const uiStore = createReactiveStore({
  activeView: 'overview',
  monitorVisible: true,
  stepsSubTab: 'steps', // 'steps' | 'models'
  settingsSubTab: 'general', // 'general' | 'structure' | 'account' | 'other'
  settingsStructureTab: 'mount', // 'mount' | 'hover' | 'overview' | 'steps'
  selectedAgentScope: 'all', // 'all' | 'main' | <subagent cascadeId>
  ctxInspectorAgentId: 'auto', // 'auto' | 'main' | <subagent cascadeId>
});

function getVisibleMonitorView(state = uiStore.getState()) {
  return state.monitorVisible ? state.activeView : null;
}

// --- src/store/telemetryStore.js ---
/**
 * @fileoverview Reactive telemetry store with async non-overlapping poll scheduler
 * and granular slice updates.
 */


const CASCADE_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * ID 
 * 1. Antigravity 2.0 `/c/<uuid>` 
 * 2. Antigravity IDE (`workbench.html`) 
 * `[data-testid="conversation-view"][data-cascade-id]` 
 *
 * @returns {string}
 */
function extractHostRouteCascadeId() {
  if (typeof window === 'undefined' || !isWindowOverlayMode()) return '';
  const pathname = String(window.location?.pathname || '');
  const m = pathname.match(/^\/c\/([a-f0-9-]{36})(?:\/|$)/i);
  if (m && CASCADE_UUID_RE.test(m[1])) {
    return m[1];
  }
  const extBridgeRouteId = String(window.__AGUsageMonitorBridge?.hostRouteCascadeId || '').trim();
  if (extBridgeRouteId && CASCADE_UUID_RE.test(extBridgeRouteId)) {
    return extBridgeRouteId;
  }
  try {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
      return '';
    }
    const selectedRow = document.querySelector(
      '[data-testid^="conversation-row-"][data-selected="true"][data-cascade-id]'
    );
    const selectedRowId = String(selectedRow?.getAttribute?.('data-cascade-id') || '').trim();

    if (typeof document.querySelectorAll === 'function') {
      const views = document.querySelectorAll('[data-testid="conversation-view"][data-cascade-id]');
      const visibleIds = [];
      let focusedId = '';
      const activeEl = document.activeElement || null;
      for (const viewEl of views) {
        const cid = String(viewEl?.getAttribute?.('data-cascade-id') || '').trim();
        if (!CASCADE_UUID_RE.test(cid)) continue;
        if (viewEl.hasAttribute?.('hidden')) continue;
        if (viewEl.getBoundingClientRect) {
          const r = viewEl.getBoundingClientRect();
          if (r.width <= 0 && r.height <= 0) continue;
        }
        visibleIds.push(cid);
        if (activeEl && viewEl.contains?.(activeEl)) {
          focusedId = cid;
        }
      }
      if (focusedId) return focusedId;
      if (
        selectedRowId &&
        CASCADE_UUID_RE.test(selectedRowId) &&
        visibleIds.some((id) => id.toLowerCase() === selectedRowId.toLowerCase())
      ) {
        return selectedRowId;
      }
      if (visibleIds.length > 0) return visibleIds[0];
    }

    const singleView = document.querySelector('[data-testid="conversation-view"][data-cascade-id]');
    const singleViewId = String(singleView?.getAttribute?.('data-cascade-id') || '').trim();
    if (CASCADE_UUID_RE.test(singleViewId)) {
      return singleViewId;
    }
    const isDesktopNewChatRoute =
      /^\/(?:new)?\/?$/i.test(pathname) &&
      !document.querySelector?.('.monaco-workbench');
    if (isDesktopNewChatRoute) {
      return '__new__';
    }
    if (CASCADE_UUID_RE.test(selectedRowId)) {
      return selectedRowId;
    }
  } catch {
    // DOM
  }
  return '';
}

const initialConversationId =
  (typeof window !== 'undefined' && window.sidecar?.conversationId) || '';

const telemetryStore = createReactiveStore({
  selectedConversationId: initialConversationId,
  hostRouteConversationId: extractHostRouteCascadeId(),
  selectedTimeRange: 'today',
  customStartMs: Date.now() - 24 * 3600 * 1000,
  customEndMs: Date.now(),
  syncState: 'idle', // 'idle' | 'syncing' | 'synced' | 'error'
  minuteTick: 0,
  telemetry: null,
});

let pollTimer = null;
let feedbackTimer = null;
let activeBundleVersion = 0;
let latestRequestSeq = 0;
let activeForceCount = 0;
let consecutivePollFailures = 0;
let inFlightTelemetryPoll = null;
let lastReceivedSteps = null;
let loopActive = false;
let loopIntervalMs = 2000;
let loopTickFn = null;
let loopResolveDelayFn = null;

const ADAPTIVE_POLL_ACTIVE_MS = 700;
const ADAPTIVE_POLL_IDLE_MS = 2000;
const ADAPTIVE_POLL_HIDDEN_MS = 8000;

function resolveAdaptivePollDelayMs(telemetry, idleMs = ADAPTIVE_POLL_IDLE_MS, isHidden = false) {
  const safeIdle =
    Number.isFinite(Number(idleMs)) && Number(idleMs) >= 500
      ? Number(idleMs)
      : ADAPTIVE_POLL_IDLE_MS;
  if (isHidden) {
    return Math.max(safeIdle, ADAPTIVE_POLL_HIDDEN_MS);
  }
  const activeConv = telemetry?.activeConversation;
  const hasRunning =
    Boolean(activeConv?.isRunning) ||
    Boolean(activeConv?.aggregated?.isRunning) ||
    (Array.isArray(telemetry?.runningConversations) &&
      telemetry.runningConversations.some((c) => Boolean(c?.isRunning)));
  return hasRunning ? Math.min(safeIdle, ADAPTIVE_POLL_ACTIVE_MS) : safeIdle;
}

const CLIENT_TOPBAR_SLOT_KEYS = Object.freeze([
  'context',
  'tps',
  'ttft',
  'avg_tps',
  'cost',
  'session_cost',
  'cache_hit',
  'session_tokens',
  'quota_auto',
  'gemini_cycle',
  'gemini_5h',
  'gemini_weekly',
  'claude_cycle',
  'claude_5h',
  'claude_weekly',
]);

const DEFAULT_CLIENT_TOPBAR_SLOTS = Object.freeze(['gemini_cycle', 'context']);

function normalizeModelMatchKey(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/\s*\((?:low|medium|high|xhigh|extra[ -]high|extra|max|thinking)\)\s*$/i, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Resolve the effective Context Window limit (in tokens) for a model currently
 * selected in the Composer UI before a prompt is sent.
 * Priority: user override in settings.modelContextWindows -> LS reportedLimitTokens -> catalog capacity.
 *
 * @param {string} modelLabel
 * @param {object|null|undefined} telemetry
 * @returns {{ groupId: string, label: string, limitTokens: number } | null}
 */
function resolveSelectedModelContextLimit(modelLabel, telemetry) {
  const needle = normalizeModelMatchKey(modelLabel);
  if (!needle) return null;
  const groups = Array.isArray(telemetry?.contextWindowModels) ? telemetry.contextWindowModels : [];
  if (!groups.length) return null;

  let matched = null;
  for (const g of groups) {
    const gLabelKey = normalizeModelMatchKey(g?.label);
    const gIdKey = normalizeModelMatchKey(String(g?.id || '').replace(/^model:/i, ''));
    if (gLabelKey && (gLabelKey === needle || needle === gIdKey)) {
      matched = g;
      break;
    }
  }
  if (!matched) {
    let bestScore = 0;
    for (const g of groups) {
      const gLabelKey = normalizeModelMatchKey(g?.label);
      const gIdKey = normalizeModelMatchKey(String(g?.id || '').replace(/^model:/i, ''));
      for (const cand of [gLabelKey, gIdKey]) {
        if (!cand) continue;
        if (cand.includes(needle) || needle.includes(cand)) {
          const score = Math.min(cand.length, needle.length);
          if (score > bestScore) {
            bestScore = score;
            matched = g;
          }
        }
      }
    }
  }
  if (!matched) return null;

  const overrides = telemetry?.settings?.modelContextWindows || {};
  const overrideRaw =
    overrides[matched.id] ||
    (Array.isArray(matched.members)
      ? matched.members.map((m) => overrides[m]).find(Boolean)
      : null);
  const overrideTokens = Number(overrideRaw);
  if (Number.isFinite(overrideTokens) && overrideTokens > 0) {
    return { groupId: matched.id, label: matched.label || modelLabel, limitTokens: overrideTokens };
  }

  const reported = Number(matched.reportedLimitTokens);
  if (Number.isFinite(reported) && reported > 0) {
    return { groupId: matched.id, label: matched.label || modelLabel, limitTokens: reported };
  }

  const capacity = Number(matched.capacity);
  if (Number.isFinite(capacity) && capacity > 0) {
    return { groupId: matched.id, label: matched.label || modelLabel, limitTokens: capacity };
  }
  return null;
}

const CLIENT_OVERVIEW_MODULE_KEYS = Object.freeze([
  'active_model',
  'metrics',
  'context',
  'quotas',
  'live_tasks',
]);

const DEFAULT_CLIENT_OVERVIEW_MODULES = Object.freeze([
  'metrics',
  'context',
  'quotas',
  'live_tasks',
]);

const DEFAULT_CLIENT_HOVER_MODULES = Object.freeze(['active_model', 'context', 'quotas']);

const CLIENT_OVERVIEW_METRIC_KEYS = Object.freeze([
  'tps',
  'ttft',
  'avg_tps',
  'step_cost',
  'session_cost',
  'cache_hit',
  'session_tokens',
  'context_usage',
  'quota_tightest',
]);

const DEFAULT_CLIENT_OVERVIEW_METRICS = Object.freeze([
  'tps',
  'ttft',
  'avg_tps',
  'step_cost',
]);

const CLIENT_STEP_COLUMN_KEYS = Object.freeze([
  'step',
  'time',
  'model',
  'tps',
  'ttft',
  'duration',
  'tokens_combo',
  'tokens_io_cache',
  'tokens_custom',
  'input_tokens',
  'cache_tokens',
  'output_tokens',
  'cache',
  'cost',
]);

const DEFAULT_CLIENT_STEP_COLUMNS = Object.freeze([
  'step',
  'model',
  'tps',
  'tokens_combo',
  'cache',
  'cost',
]);

const DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT = 'context:in:cache';

const CLIENT_STEP_TOKEN_ALIASES = Object.freeze({
  context: 'context',
  ctx: 'context',
  in: 'in',
  new: 'in',
  input: 'in',
  out: 'out',
  output: 'out',
  cache: 'cache',
  cached: 'cache',
  cache_read: 'cache',
  cacheread: 'cache',
  think: 'think',
  thinking: 'think',
  reply: 'reply',
  body: 'reply',
  resp: 'reply',
  response: 'reply',
  text: 'reply',
  total: 'total',
  all: 'total',
  sum: 'total',
});

function parseClientStepTokenComboSegments(raw) {
  const str = String(raw ?? '').trim();
  const out = [];
  const seen = new Set();
  if (str) {
    for (const part of str.split(/[:/,|]+/)) {
      const key = part.trim().toLowerCase();
      if (!key) continue;
      const mapped = Object.prototype.hasOwnProperty.call(CLIENT_STEP_TOKEN_ALIASES, key)
        ? CLIENT_STEP_TOKEN_ALIASES[key]
        : null;
      if (!mapped || seen.has(mapped)) continue;
      seen.add(mapped);
      out.push(mapped);
      if (out.length >= 4) break;
    }
  }
  return out.length > 0 ? out : ['context', 'in', 'cache'];
}

function normalizeClientStepTokenComboFormat(raw) {
  return parseClientStepTokenComboSegments(raw).join(':');
}

const MIN_CLIENT_POPOVER_WIDTH = 440;
const MAX_CLIENT_POPOVER_WIDTH = 1080;
const DEFAULT_CLIENT_POPOVER_WIDTH = 550;

function normalizeClientPopoverWidthMode(mode) {
  const m = String(mode ?? '').trim().toLowerCase();
  return m === 'custom' || m === 'fixed' ? 'custom' : 'auto';
}

function normalizeClientQuotaDisplayMode(mode) {
  const m = String(mode ?? '').trim().toLowerCase();
  return m === 'used' ? 'used' : 'left';
}

function normalizeClientPopoverWidth(width) {
  const num = Number(width);
  if (!Number.isFinite(num) || num <= 0) return DEFAULT_CLIENT_POPOVER_WIDTH;
  return Math.max(MIN_CLIENT_POPOVER_WIDTH, Math.min(MAX_CLIENT_POPOVER_WIDTH, Math.round(num)));
}

function normalizeClientModelDisplayMode(mode, legacyShowUpstream) {
  const m = String(mode ?? '').trim().toLowerCase();
  if (m === 'upstream' || m === 'raw' || m === 'full') return 'upstream';
  if (m === 'upstream_compact' || m === 'compact_upstream' || m === 'trimmed') {
    return 'upstream_compact';
  }
  if (m === 'short') return 'short';
  if (legacyShowUpstream === true) return 'upstream';
  return 'short';
}

function normalizeClientOrderedList(raw, { allowedKeys, defaultItems, minLen, maxLen }) {
  if (!Array.isArray(raw)) {
    return [...defaultItems];
  }
  const allowedSet = new Set(allowedKeys);
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    const key = String(item ?? '').trim();
    if (!key || key === 'none' || !allowedSet.has(key) || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
    if (out.length >= maxLen) break;
  }
  if (out.length < minLen) {
    for (const fallbackKey of [...defaultItems, ...allowedKeys]) {
      if (!seen.has(fallbackKey) && allowedSet.has(fallbackKey)) {
        seen.add(fallbackKey);
        out.push(fallbackKey);
        if (out.length >= minLen) break;
      }
    }
  }
  return out;
}

/**
 * 1..5 `'none'` 
 *
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeClientTopbarSlots(raw) {
  return normalizeClientOrderedList(raw, {
    allowedKeys: CLIENT_TOPBAR_SLOT_KEYS,
    defaultItems: DEFAULT_CLIENT_TOPBAR_SLOTS,
    minLen: 1,
    maxLen: 2,
  });
}

/**
 * 0..4 `0` 
 *
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeClientHoverModules(raw) {
  return normalizeClientOrderedList(raw, {
    allowedKeys: CLIENT_OVERVIEW_MODULE_KEYS,
    defaultItems: DEFAULT_CLIENT_HOVER_MODULES,
    minLen: 0,
    maxLen: CLIENT_OVERVIEW_MODULE_KEYS.length,
  });
}

/**
 * 1..5 
 *
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeClientOverviewModules(raw) {
  return normalizeClientOrderedList(raw, {
    allowedKeys: CLIENT_OVERVIEW_MODULE_KEYS,
    defaultItems: DEFAULT_CLIENT_OVERVIEW_MODULES,
    minLen: 1,
    maxLen: CLIENT_OVERVIEW_MODULE_KEYS.length,
  });
}

/**
 * 1..4 
 *
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeClientOverviewMetrics(raw) {
  return normalizeClientOrderedList(raw, {
    allowedKeys: CLIENT_OVERVIEW_METRIC_KEYS,
    defaultItems: DEFAULT_CLIENT_OVERVIEW_METRICS,
    minLen: 1,
    maxLen: 4,
  });
}

/**
 * 2..12 
 *
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeClientStepColumns(raw) {
  return normalizeClientOrderedList(raw, {
    allowedKeys: CLIENT_STEP_COLUMN_KEYS,
    defaultItems: DEFAULT_CLIENT_STEP_COLUMNS,
    minLen: 2,
    maxLen: CLIENT_STEP_COLUMN_KEYS.length,
  });
}

/**
 * `'off'` | `'manual'` | `'auto'` 
 *
 * @param {unknown} mode
 * @param {unknown} [legacyAutoUpdate]
 * @returns {'off'|'manual'|'auto'}
 */
function normalizeClientUpdateMode(mode, legacyAutoUpdate) {
  const m = String(mode ?? '').trim().toLowerCase();
  if (m === 'manual' || m === 'notify' || m === 'auto') return 'manual';
  if (m === 'off') return 'off';
  if (legacyAutoUpdate === true) return 'manual';
  return 'off';
}

function normalizeClientOrchestratorIdMode(mode) {
  return String(mode ?? '').trim().toLowerCase() === 'full' ? 'full' : 'compact';
}

/**
 * `'dual'` | `'composer'` | `'sidebar'` `enableWindowOverlay` 
 *
 * @param {unknown} mode
 * @param {unknown} [legacyEnableOverlay]
 * @returns {'dual'|'composer'|'sidebar'}
 */
function normalizeClientWindowMountMode(mode, legacyEnableOverlay) {
  const m = String(mode ?? '').trim().toLowerCase();
  if (m === 'composer' || m === 'input') return 'composer';
  if (m === 'sidebar' || m === 'off') return 'sidebar';
  if (m === 'dual' || m === 'topbar') return 'dual';
  if (legacyEnableOverlay === false) return 'sidebar';
  return 'composer';
}

function isEquivalentTelemetry(prev, next) {
  if (!prev || !next) return false;
  if (prev === next) return true;

  const sameArr = (a, b) => {
    if (a === b) return true;
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  };
  const normMount = (mode, legacyEnableOverlay) => {
    const m = String(mode ?? '').trim().toLowerCase();
    if (m === 'composer' || m === 'input') return 'composer';
    if (m === 'sidebar' || m === 'off') return 'sidebar';
    if (m === 'dual' || m === 'topbar') return 'dual';
    if (legacyEnableOverlay === false) return 'sidebar';
    return 'composer';
  };

  // 1. / /
  const pAct = prev.activeConversation;
  const nAct = next.activeConversation;
  const pSet = prev.settings;
  const nSet = next.settings;

  if ((pSet?.language ?? 'th-TH') !== (nSet?.language ?? 'th-TH')) return false;
  if ((pSet?.themeAccent ?? 'host') !== (nSet?.themeAccent ?? 'host')) return false;
  if ((pSet?.fontScale ?? 'sm') !== (nSet?.fontScale ?? 'sm')) return false;
  if (Boolean(pSet?.contextWindowRiskAccepted) !== Boolean(nSet?.contextWindowRiskAccepted)) {
    return false;
  }
  if (
    JSON.stringify(pSet?.modelContextWindows) !== JSON.stringify(nSet?.modelContextWindows) ||
    JSON.stringify(prev.contextWindowModels) !== JSON.stringify(next.contextWindowModels)
  ) {
    return false;
  }
  const normModelMode = (mode, legacyShowUpstream) => {
    const m = String(mode ?? '').trim().toLowerCase();
    if (m === 'upstream' || m === 'raw' || m === 'full') return 'upstream';
    if (m === 'upstream_compact' || m === 'compact_upstream' || m === 'trimmed') {
      return 'upstream_compact';
    }
    if (m === 'short') return 'short';
    return legacyShowUpstream === true ? 'upstream' : 'short';
  };
  const normPopMode = (mode) => {
    const m = String(mode ?? '').trim().toLowerCase();
    return m === 'custom' || m === 'fixed' ? 'custom' : 'auto';
  };
  const normPopW = (w) => {
    const n = Number(w);
    return Number.isFinite(n) && n > 0 ? Math.max(440, Math.min(1080, Math.round(n))) : 550;
  };
  if (
    normModelMode(pSet?.modelDisplayMode, pSet?.showUpstreamModel) !==
    normModelMode(nSet?.modelDisplayMode, nSet?.showUpstreamModel)
  ) {
    return false;
  }
  if (pSet?.showUpstreamModel !== nSet?.showUpstreamModel) return false;
  if (normPopMode(pSet?.popoverWidthMode) !== normPopMode(nSet?.popoverWidthMode)) {
    return false;
  }
  if (normPopW(pSet?.popoverWidth) !== normPopW(nSet?.popoverWidth)) {
    return false;
  }
  if (
    String(pSet?.stepTokenComboFormat ?? 'context:in:cache').trim() !==
    String(nSet?.stepTokenComboFormat ?? 'context:in:cache').trim()
  ) {
    return false;
  }
  const prevOrchIdMode =
    String(pSet?.orchestratorIdMode ?? 'compact').trim().toLowerCase() === 'full'
      ? 'full'
      : 'compact';
  const nextOrchIdMode =
    String(nSet?.orchestratorIdMode ?? 'compact').trim().toLowerCase() === 'full'
      ? 'full'
      : 'compact';
  if (prevOrchIdMode !== nextOrchIdMode) {
    return false;
  }
  if (pSet?.weeklyLimitMode !== nSet?.weeklyLimitMode) return false;
  if (pSet?.weeklyTokenBudget !== nSet?.weeklyTokenBudget) return false;
  if (pSet?.weeklyCostBudget !== nSet?.weeklyCostBudget) return false;
  if ((pSet?.pluginUpdateMode ?? '') !== (nSet?.pluginUpdateMode ?? '')) return false;
  if (pSet?.autoUpdatePlugin !== nSet?.autoUpdatePlugin) return false;
  if (
    normMount(pSet?.windowMountMode, pSet?.enableWindowOverlay) !==
    normMount(nSet?.windowMountMode, nSet?.enableWindowOverlay)
  ) {
    return false;
  }
  if (
    JSON.stringify(pSet?.customModelPricing || {}) !==
    JSON.stringify(nSet?.customModelPricing || {})
  ) {
    return false;
  }
  if (pSet?.enableWindowOverlay !== nSet?.enableWindowOverlay) return false;
  if (Boolean(pSet?.moveComposerPermissionLeft) !== Boolean(nSet?.moveComposerPermissionLeft)) {
    return false;
  }
  if ((pSet?.showTopbarMultiSession !== false) !== (nSet?.showTopbarMultiSession !== false)) {
    return false;
  }
  if (
    normalizeClientQuotaDisplayMode(pSet?.quotaDisplayMode) !==
    normalizeClientQuotaDisplayMode(nSet?.quotaDisplayMode)
  ) {
    return false;
  }
  if (Boolean(pSet?.showStepTurnRail) !== Boolean(nSet?.showStepTurnRail)) {
    return false;
  }
  if ((pSet?.showStepAgentBadge !== false) !== (nSet?.showStepAgentBadge !== false)) {
    return false;
  }
  if (Boolean(pSet?.showStepSpeedColor) !== Boolean(nSet?.showStepSpeedColor)) {
    return false;
  }
  if (!sameArr(pSet?.topbarCapsuleSlots, nSet?.topbarCapsuleSlots)) return false;
  if (!sameArr(pSet?.hoverModules, nSet?.hoverModules)) return false;
  if (!sameArr(pSet?.overviewModules, nSet?.overviewModules)) return false;
  if (!sameArr(pSet?.overviewMetrics, nSet?.overviewMetrics)) return false;
  if (!sameArr(pSet?.stepTableColumns, nSet?.stepTableColumns)) return false;

  
  const pCloud = prev.cloudStatus;
  const nCloud = next.cloudStatus;
  if (
    pCloud?.currentPluginVersion !== nCloud?.currentPluginVersion ||
    pCloud?.latestPluginVersion !== nCloud?.latestPluginVersion ||
    pCloud?.updateAvailable !== nCloud?.updateAvailable ||
    pCloud?.installMode !== nCloud?.installMode ||
    pCloud?.catalogVersion !== nCloud?.catalogVersion ||
    pCloud?.source !== nCloud?.source ||
    pCloud?.lastSyncedAtMs !== nCloud?.lastSyncedAtMs ||
    pCloud?.modelCount !== nCloud?.modelCount ||
    pCloud?.isSyncing !== nCloud?.isSyncing ||
    pCloud?.isUpdating !== nCloud?.isUpdating ||
    pCloud?.lastSyncError !== nCloud?.lastSyncError ||
    pCloud?.lastUpdateError !== nCloud?.lastUpdateError ||
    pCloud?.lastUpdateResult?.updatedAtMs !== nCloud?.lastUpdateResult?.updatedAtMs
  ) {
    return false;
  }

  
  if (pAct?.cascadeId !== nAct?.cascadeId) return false;
  if (pAct?.stepCount !== nAct?.stepCount) return false;
  if (pAct?.subagentCount !== nAct?.subagentCount) return false;
  if (pAct?.totalStepsAllAgents !== nAct?.totalStepsAllAgents) return false;
  if (pAct?.isRunning !== nAct?.isRunning) return false;
  if (
    pAct?.inputTokens !== nAct?.inputTokens ||
    pAct?.cacheReadTokens !== nAct?.cacheReadTokens ||
    pAct?.outputTokens !== nAct?.outputTokens ||
    pAct?.totalTokens !== nAct?.totalTokens
  ) {
    return false;
  }
  if (
    pAct?.liveActivity?.signature !== nAct?.liveActivity?.signature ||
    pAct?.liveActivity?.startedAtMs !== nAct?.liveActivity?.startedAtMs
  ) {
    return false;
  }
  const pAms = pAct?.activeModelStatus;
  const nAms = nAct?.activeModelStatus;
  if (
    pAms?.isRunning !== nAms?.isRunning ||
    pAms?.isEmpty !== nAms?.isEmpty ||
    pAms?.isOrchestrated !== nAms?.isOrchestrated ||
    pAms?.baseModel !== nAms?.baseModel ||
    pAms?.effortLabel !== nAms?.effortLabel ||
    pAms?.phase !== nAms?.phase ||
    pAms?.callsInPhase !== nAms?.callsInPhase ||
    pAms?.currentActivity !== nAms?.currentActivity ||
    pAms?.handoffFrom?.displayName !== nAms?.handoffFrom?.displayName ||
    pAms?.handoffFrom?.phase !== nAms?.handoffFrom?.phase ||
    pAms?.startedAtMs !== nAms?.startedAtMs ||
    pAms?.updatedAtMs !== nAms?.updatedAtMs ||
    (pAms?.runningSubagents?.length || 0) !== (nAms?.runningSubagents?.length || 0) ||
    pAms?.runningSubagents?.[0]?.displayName !== nAms?.runningSubagents?.[0]?.displayName ||
    pAms?.runningSubagents?.[0]?.role !== nAms?.runningSubagents?.[0]?.role
  ) {
    return false;
  }
  if (pAct?.aggregated?.isRunning !== nAct?.aggregated?.isRunning) return false;
  if (
    pAct?.aggregated?.inputTokens !== nAct?.aggregated?.inputTokens ||
    pAct?.aggregated?.cacheReadTokens !== nAct?.aggregated?.cacheReadTokens ||
    pAct?.aggregated?.outputTokens !== nAct?.aggregated?.outputTokens ||
    pAct?.aggregated?.totalTokens !== nAct?.aggregated?.totalTokens
  ) {
    return false;
  }
  if (
    pAct?.aggregated?.liveActivity?.signature !== nAct?.aggregated?.liveActivity?.signature ||
    pAct?.aggregated?.liveActivity?.startedAtMs !== nAct?.aggregated?.liveActivity?.startedAtMs
  ) {
    return false;
  }
  if (pAct?.aggregated?.liveActivity?.agentId !== nAct?.aggregated?.liveActivity?.agentId) return false;
  if (pAct?.aggregated?.activeAgentId !== nAct?.aggregated?.activeAgentId) return false;
  if (pAct?.aggregated?.activeAgentBadge !== nAct?.aggregated?.activeAgentBadge) return false;
  if (pAct?.aggregated?.latestTokPerSec !== nAct?.aggregated?.latestTokPerSec) return false;
  if (pAct?.aggregated?.latestTtftSec !== nAct?.aggregated?.latestTtftSec) return false;
  if (pAct?.aggregated?.avgTokPerSec !== nAct?.aggregated?.avgTokPerSec) return false;
  if (pAct?.aggregated?.latestStepCostUsd !== nAct?.aggregated?.latestStepCostUsd) return false;
  if (pAct?.aggregated?.sessionCostUsd !== nAct?.aggregated?.sessionCostUsd) return false;
  if (pAct?.aggregated?.sessionUnpricedCalls !== nAct?.aggregated?.sessionUnpricedCalls) return false;
  if (pAct?.aggregated?.sessionCacheHitPct !== nAct?.aggregated?.sessionCacheHitPct) return false;
  if (pAct?.aggregated?.activeModelShort !== nAct?.aggregated?.activeModelShort) return false;
  if (pAct?.aggregated?.activeModelUpstream !== nAct?.aggregated?.activeModelUpstream) return false;
  if (pAct?.aggregated?.latestCacheHitPct !== nAct?.aggregated?.latestCacheHitPct) return false;
  if (pAct?.aggregated?.latestSpeedReason !== nAct?.aggregated?.latestSpeedReason) return false;
  if (pAct?.latestTokPerSec !== nAct?.latestTokPerSec) return false;
  if (pAct?.latestTtftSec !== nAct?.latestTtftSec) return false;
  if (pAct?.avgTokPerSec !== nAct?.avgTokPerSec) return false;
  if (pAct?.latestCacheHitPct !== nAct?.latestCacheHitPct) return false;
  if (pAct?.sessionCacheHitPct !== nAct?.sessionCacheHitPct) return false;
  if (pAct?.latestSpeedReason !== nAct?.latestSpeedReason) return false;
  if (pAct?.ttftSummary?.avgSec !== nAct?.ttftSummary?.avgSec) return false;
  if (pAct?.speedSummary?.sampleCount !== nAct?.speedSummary?.sampleCount) return false;
  if (
    pAct?.activeModelShort !== nAct?.activeModelShort ||
    pAct?.activeModelLabel !== nAct?.activeModelLabel ||
    pAct?.activeModelUpstream !== nAct?.activeModelUpstream
  ) {
    return false;
  }
  if (
    pAct?.latestStepCostUsd !== nAct?.latestStepCostUsd ||
    pAct?.sessionCostUsd !== nAct?.sessionCostUsd ||
    pAct?.sessionUnpricedCalls !== nAct?.sessionUnpricedCalls
  ) {
    return false;
  }

  const pAgents = pAct?.agents || [];
  const nAgents = nAct?.agents || [];
  if (pAgents.length !== nAgents.length) return false;
  for (let i = 0; i < pAgents.length; i++) {
    const pa = pAgents[i];
    const na = nAgents[i];
    if (
      pa?.agentId !== na?.agentId ||
      pa?.role !== na?.role ||
      pa?.stepCount !== na?.stepCount ||
      pa?.isRunning !== na?.isRunning ||
      pa?.liveActivity?.signature !== na?.liveActivity?.signature ||
      pa?.latestTokPerSec !== na?.latestTokPerSec ||
      pa?.latestTtftSec !== na?.latestTtftSec ||
      pa?.avgTokPerSec !== na?.avgTokPerSec ||
      pa?.latestCacheHitPct !== na?.latestCacheHitPct ||
      pa?.sessionCacheHitPct !== na?.sessionCacheHitPct ||
      pa?.latestSpeedReason !== na?.latestSpeedReason ||
      pa?.latestStepCostUsd !== na?.latestStepCostUsd ||
      pa?.sessionCostUsd !== na?.sessionCostUsd ||
      pa?.sessionUnpricedCalls !== na?.sessionUnpricedCalls ||
      pa?.activeModelShort !== na?.activeModelShort ||
      pa?.activeModelUpstream !== na?.activeModelUpstream ||
      pa?.context?.totalTokens !== na?.context?.totalTokens ||
      pa?.context?.compactionLimitTokens !== na?.context?.compactionLimitTokens ||
      pa?.context?.limitTokens !== na?.context?.limitTokens ||
      pa?.context?.messagesTokens !== na?.context?.messagesTokens ||
      pa?.context?.toolResultsTokens !== na?.context?.toolResultsTokens ||
      pa?.context?.assistantTokens !== na?.context?.assistantTokens ||
      pa?.context?.userInputTokens !== na?.context?.userInputTokens ||
      pa?.context?.subagentTokens !== na?.context?.subagentTokens ||
      pa?.context?.checkpointTokens !== na?.context?.checkpointTokens ||
      pa?.context?.systemToolsTokens !== na?.context?.systemToolsTokens ||
      pa?.context?.mcpToolsTokens !== na?.context?.mcpToolsTokens ||
      pa?.context?.skillsTokens !== na?.context?.skillsTokens ||
      pa?.context?.systemPromptTokens !== na?.context?.systemPromptTokens ||
      pa?.context?.userRulesTokens !== na?.context?.userRulesTokens
    ) {
      return false;
    }
    
    const paSteps = pa?.isMain && pAct?.recentSteps ? [] : pa?.recentSteps || [];
    const naSteps = na?.isMain && nAct?.recentSteps ? [] : na?.recentSteps || [];
    if (paSteps.length !== naSteps.length) return false;
    for (let j = 0; paSteps !== naSteps && j < paSteps.length; j++) {
      const bs = paSteps[j];
      const as = naSteps[j];
      if (
        bs?.stepIndex !== as?.stepIndex ||
        bs?.createdAtMs !== as?.createdAtMs ||
        bs?.totalDurationSec !== as?.totalDurationSec ||
        bs?.streamDurationSec !== as?.streamDurationSec ||
        bs?.modelKey !== as?.modelKey ||
        bs?.modelShort !== as?.modelShort ||
        bs?.modelLabel !== as?.modelLabel ||
        bs?.modelUpstream !== as?.modelUpstream ||
        bs?.responseModel !== as?.responseModel ||
        bs?.modelSource !== as?.modelSource ||
        bs?.costUsd !== as?.costUsd ||
        bs?.tokPerSec !== as?.tokPerSec ||
        bs?.ttftSec !== as?.ttftSec ||
        bs?.outputTokens !== as?.outputTokens ||
        bs?.thinkingTokens !== as?.thinkingTokens ||
        bs?.responseTokens !== as?.responseTokens ||
        bs?.inputTokens !== as?.inputTokens ||
        bs?.cacheReadTokens !== as?.cacheReadTokens ||
        bs?.contextTokens !== as?.contextTokens ||
        bs?.cacheHitPct !== as?.cacheHitPct ||
        bs?.selectedSpeedReason !== as?.selectedSpeedReason ||
        bs?.turnIndex !== as?.turnIndex ||
        bs?.rootTurnIndex !== as?.rootTurnIndex ||
        bs?.isTurnStart !== as?.isTurnStart ||
        bs?.isRootTurnStart !== as?.isRootTurnStart ||
        bs?.isLatestTurn !== as?.isLatestTurn ||
        bs?.isRootLatestTurn !== as?.isRootLatestTurn ||
        bs?.turnPrompt !== as?.turnPrompt ||
        bs?.rootTurnPrompt !== as?.rootTurnPrompt
      ) {
        return false;
      }
    }
  }

  // 4. 10
  const pCtx = pAct?.context;
  const nCtx = nAct?.context;
  if (pCtx?.totalTokens !== nCtx?.totalTokens) return false;
  if (pCtx?.usedPct !== nCtx?.usedPct) return false;
  if (pCtx?.compactionLimitTokens !== nCtx?.compactionLimitTokens) return false;
  if (pCtx?.limitTokens !== nCtx?.limitTokens) return false;
  if (pCtx?.messagesTokens !== nCtx?.messagesTokens) return false;
  if (pCtx?.assistantTokens !== nCtx?.assistantTokens) return false;
  if (pCtx?.toolResultsTokens !== nCtx?.toolResultsTokens) return false;
  if (pCtx?.userInputTokens !== nCtx?.userInputTokens) return false;
  if (pCtx?.subagentTokens !== nCtx?.subagentTokens) return false;
  if (pCtx?.checkpointTokens !== nCtx?.checkpointTokens) return false;
  if (pCtx?.systemToolsTokens !== nCtx?.systemToolsTokens) return false;
  if (pCtx?.mcpToolsTokens !== nCtx?.mcpToolsTokens) return false;
  if (pCtx?.skillsTokens !== nCtx?.skillsTokens) return false;
  if (pCtx?.systemPromptTokens !== nCtx?.systemPromptTokens) return false;
  if (pCtx?.userRulesTokens !== nCtx?.userRulesTokens) return false;
  if ((pAct?.recentSteps?.length || 0) !== (nAct?.recentSteps?.length || 0)) return false;
  for (let i = 0; pAct?.recentSteps !== nAct?.recentSteps && i < (pAct?.recentSteps?.length || 0); i++) {
    const before = pAct.recentSteps[i], after = nAct.recentSteps[i];
    if (
      before.stepIndex !== after.stepIndex ||
      before.createdAtMs !== after.createdAtMs ||
      before.totalDurationSec !== after.totalDurationSec ||
      before.streamDurationSec !== after.streamDurationSec ||
      before.modelKey !== after.modelKey ||
      before.modelShort !== after.modelShort ||
      before.modelLabel !== after.modelLabel ||
      before.modelUpstream !== after.modelUpstream ||
      before.responseModel !== after.responseModel ||
      before.modelSource !== after.modelSource ||
      before.costUsd !== after.costUsd ||
      before.tokPerSec !== after.tokPerSec ||
      before.ttftSec !== after.ttftSec ||
      before.outputTokens !== after.outputTokens ||
      before.thinkingTokens !== after.thinkingTokens ||
      before.responseTokens !== after.responseTokens ||
      before.inputTokens !== after.inputTokens ||
      before.cacheReadTokens !== after.cacheReadTokens ||
      before.contextTokens !== after.contextTokens ||
      before.cacheHitPct !== after.cacheHitPct ||
      before.selectedSpeedReason !== after.selectedSpeedReason ||
      before.turnIndex !== after.turnIndex ||
      before.rootTurnIndex !== after.rootTurnIndex ||
      before.isTurnStart !== after.isTurnStart ||
      before.isRootTurnStart !== after.isRootTurnStart ||
      before.isLatestTurn !== after.isLatestTurn ||
      before.isRootLatestTurn !== after.isRootLatestTurn ||
      before.turnPrompt !== after.turnPrompt ||
      before.rootTurnPrompt !== after.rootTurnPrompt
    ) {
      return false;
    }
  }

  
  const pRange = prev.consumption?.selectedRange;
  const nRange = next.consumption?.selectedRange;
  if (pRange?.key !== nRange?.key) return false;
  if (nRange?.key === 'custom') {
    if (pRange?.startMs !== nRange?.startMs || pRange?.endMs !== nRange?.endMs) return false;
  }

  const pCons = prev.consumption?.session;
  const nCons = next.consumption?.session;
  if (pCons?.totalTokens !== nCons?.totalTokens) return false;
  if (pCons?.costUsd !== nCons?.costUsd) return false;
  if (pCons?.unpricedCalls !== nCons?.unpricedCalls) return false;

  const pAcct = prev.consumption?.account;
  const nAcct = next.consumption?.account;
  if (pAcct?.totalTokens !== nAcct?.totalTokens) return false;
  if (pAcct?.inputTokens !== nAcct?.inputTokens) return false;
  if (pAcct?.cacheReadTokens !== nAcct?.cacheReadTokens) return false;
  if (pAcct?.outputTokens !== nAcct?.outputTokens) return false;
  if (pAcct?.calls !== nAcct?.calls) return false;
  if (pAcct?.costUsd !== nAcct?.costUsd) return false;
  if (pAcct?.savedCostUsd !== nAcct?.savedCostUsd) return false;
  if (pAcct?.cacheHitPct !== nAcct?.cacheHitPct) return false;
  if (pAcct?.unpricedCalls !== nAcct?.unpricedCalls) return false;

  
  const pTrend = prev.consumption?.trendSeries || [];
  const nTrend = next.consumption?.trendSeries || [];
  if (pTrend.length !== nTrend.length) return false;
  for (let i = 0; i < pTrend.length; i++) {
    if (
      pTrend[i]?.tokens !== nTrend[i]?.tokens ||
      pTrend[i]?.calls !== nTrend[i]?.calls ||
      pTrend[i]?.label !== nTrend[i]?.label ||
      pTrend[i]?.fullLabel !== nTrend[i]?.fullLabel
    ) {
      return false;
    }
  }
  if (prev.consumption?.monthlyYear !== next.consumption?.monthlyYear) return false;
  const pMonthly = prev.consumption?.monthlySeries || [];
  const nMonthly = next.consumption?.monthlySeries || [];
  if (pMonthly.length !== nMonthly.length) return false;
  for (let i = 0; i < pMonthly.length; i++) {
    if (
      pMonthly[i]?.totalTokens !== nMonthly[i]?.totalTokens ||
      pMonthly[i]?.costUsd !== nMonthly[i]?.costUsd ||
      pMonthly[i]?.calls !== nMonthly[i]?.calls
    ) {
      return false;
    }
  }

  
  const pModels = prev.modelBreakdown || [];
  const nModels = next.modelBreakdown || [];
  if (pModels.length !== nModels.length) return false;
  for (let i = 0; i < pModels.length; i++) {
    if (
      pModels[i]?.label !== nModels[i]?.label ||
      pModels[i]?.shortName !== nModels[i]?.shortName ||
      pModels[i]?.upstreamName !== nModels[i]?.upstreamName ||
      pModels[i]?.costUsd !== nModels[i]?.costUsd ||
      pModels[i]?.unpricedCalls !== nModels[i]?.unpricedCalls ||
      pModels[i]?.totalTokens !== nModels[i]?.totalTokens ||
      pModels[i]?.calls !== nModels[i]?.calls
    ) {
      return false;
    }
  }

  const pSources = prev.consumption?.sourcesBreakdown || [];
  const nSources = next.consumption?.sourcesBreakdown || [];
  if (pSources.length !== nSources.length) return false;
  for (let i = 0; i < pSources.length; i++) {
    if (
      pSources[i]?.name !== nSources[i]?.name ||
      pSources[i]?.costUsd !== nSources[i]?.costUsd ||
      pSources[i]?.unpricedCalls !== nSources[i]?.unpricedCalls ||
      pSources[i]?.totalTokens !== nSources[i]?.totalTokens ||
      pSources[i]?.calls !== nSources[i]?.calls
    ) {
      return false;
    }
  }

  
  if (
    prev.account?.email !== next.account?.email ||
    prev.account?.name !== next.account?.name ||
    prev.account?.status !== next.account?.status ||
    prev.account?.tierName !== next.account?.tierName ||
    prev.account?.planName !== next.account?.planName ||
    prev.account?.aiCredits !== next.account?.aiCredits
  ) {
    return false;
  }

  if (
    prev.quotas?.meta?.refreshFailed !== next.quotas?.meta?.refreshFailed ||
    prev.quotas?.meta?.isStale !== next.quotas?.meta?.isStale
  ) {
    return false;
  }

  const pQuot = prev.quotas?.activePool;
  const nQuot = next.quotas?.activePool;
  if (pQuot?.family !== nQuot?.family) return false;
  if (pQuot?.usedPct !== nQuot?.usedPct) return false;
  if (pQuot?.remainingPct !== nQuot?.remainingPct) return false;
  if (pQuot?.weeklyUsedPct !== nQuot?.weeklyUsedPct) return false;
  if (pQuot?.weeklyRemainingPct !== nQuot?.weeklyRemainingPct) return false;
  if (prev.quotas?.weekly?.usedPct !== next.quotas?.weekly?.usedPct) return false;
  if (prev.quotas?.weekly?.remainingPct !== next.quotas?.weekly?.remainingPct) return false;
  if (prev.quotas?.weekly?.tokens !== next.quotas?.weekly?.tokens) return false;
  if (prev.quotas?.weekly?.costUsd !== next.quotas?.weekly?.costUsd) return false;
  if (prev.quotas?.weekly?.calls !== next.quotas?.weekly?.calls) return false;
  if (prev.quotas?.weekly?.unpricedCalls !== next.quotas?.weekly?.unpricedCalls) return false;
  if (prev.quotas?.weekly?.resetTime !== next.quotas?.weekly?.resetTime) return false;

  const pPools = prev.quotas?.pools || [];
  const nPools = next.quotas?.pools || [];
  if (pPools.length !== nPools.length) return false;
  for (let i = 0; i < pPools.length; i++) {
    if (
      pPools[i]?.poolKey !== nPools[i]?.poolKey ||
      pPools[i]?.poolLabel !== nPools[i]?.poolLabel ||
      pPools[i]?.usedPct !== nPools[i]?.usedPct ||
      pPools[i]?.remainingPct !== nPools[i]?.remainingPct ||
      pPools[i]?.resetTime !== nPools[i]?.resetTime ||
      pPools[i]?.weeklyUsedPct !== nPools[i]?.weeklyUsedPct ||
      pPools[i]?.weeklyRemainingPct !== nPools[i]?.weeklyRemainingPct ||
      pPools[i]?.weeklyResetTime !== nPools[i]?.weeklyResetTime ||
      pPools[i]?.cycle5h?.tokens !== nPools[i]?.cycle5h?.tokens ||
      pPools[i]?.cycle5h?.costUsd !== nPools[i]?.cycle5h?.costUsd ||
      pPools[i]?.cycle5h?.calls !== nPools[i]?.cycle5h?.calls ||
      pPools[i]?.cycleWeekly?.tokens !== nPools[i]?.cycleWeekly?.tokens ||
      pPools[i]?.cycleWeekly?.costUsd !== nPools[i]?.cycleWeekly?.costUsd ||
      pPools[i]?.cycleWeekly?.calls !== nPools[i]?.cycleWeekly?.calls
    ) {
      return false;
    }
  }

  const pConvs = prev.conversations || [];
  const nConvs = next.conversations || [];
  if (pConvs.length !== nConvs.length) return false;
  for (let i = 0; i < pConvs.length; i++) {
    if (
      pConvs[i]?.cascadeId !== nConvs[i]?.cascadeId ||
      pConvs[i]?.title !== nConvs[i]?.title ||
      pConvs[i]?.status !== nConvs[i]?.status ||
      pConvs[i]?.stepCount !== nConvs[i]?.stepCount ||
      pConvs[i]?.subagentCount !== nConvs[i]?.subagentCount ||
      pConvs[i]?.totalStepCount !== nConvs[i]?.totalStepCount ||
      pConvs[i]?.latestTokPerSec !== nConvs[i]?.latestTokPerSec ||
      pConvs[i]?.latestTtftSec !== nConvs[i]?.latestTtftSec ||
      pConvs[i]?.avgTokPerSec !== nConvs[i]?.avgTokPerSec ||
      pConvs[i]?.latestStepCostUsd !== nConvs[i]?.latestStepCostUsd ||
      pConvs[i]?.latestCacheHitPct !== nConvs[i]?.latestCacheHitPct ||
      pConvs[i]?.totalTokens !== nConvs[i]?.totalTokens ||
      pConvs[i]?.contextUsedPct !== nConvs[i]?.contextUsedPct ||
      pConvs[i]?.contextLimitTokens !== nConvs[i]?.contextLimitTokens ||
      pConvs[i]?.contextTotalTokens !== nConvs[i]?.contextTotalTokens ||
      pConvs[i]?.activeModelStatus?.isRunning !== nConvs[i]?.activeModelStatus?.isRunning ||
      pConvs[i]?.activeModelStatus?.baseModel !== nConvs[i]?.activeModelStatus?.baseModel ||
      pConvs[i]?.activeModelStatus?.effortLabel !== nConvs[i]?.activeModelStatus?.effortLabel ||
      pConvs[i]?.activeModelStatus?.phase !== nConvs[i]?.activeModelStatus?.phase ||
      pConvs[i]?.activeModelStatus?.currentActivity !== nConvs[i]?.activeModelStatus?.currentActivity ||
      pConvs[i]?.activeModelStatus?.updatedAtMs !== nConvs[i]?.activeModelStatus?.updatedAtMs ||
      (pConvs[i]?.activeModelStatus?.runningSubagents?.length || 0) !==
        (nConvs[i]?.activeModelStatus?.runningSubagents?.length || 0) ||
      pConvs[i]?.contextBreakdown?.assistantTokens !== nConvs[i]?.contextBreakdown?.assistantTokens ||
      pConvs[i]?.contextBreakdown?.toolResultsTokens !== nConvs[i]?.contextBreakdown?.toolResultsTokens ||
      pConvs[i]?.contextBreakdown?.userInputTokens !== nConvs[i]?.contextBreakdown?.userInputTokens ||
      pConvs[i]?.contextBreakdown?.subagentTokens !== nConvs[i]?.contextBreakdown?.subagentTokens ||
      pConvs[i]?.contextBreakdown?.checkpointTokens !== nConvs[i]?.contextBreakdown?.checkpointTokens ||
      pConvs[i]?.contextBreakdown?.systemPromptTokens !== nConvs[i]?.contextBreakdown?.systemPromptTokens ||
      pConvs[i]?.contextBreakdown?.systemToolsTokens !== nConvs[i]?.contextBreakdown?.systemToolsTokens ||
      pConvs[i]?.contextBreakdown?.mcpToolsTokens !== nConvs[i]?.contextBreakdown?.mcpToolsTokens ||
      pConvs[i]?.contextBreakdown?.skillsTokens !== nConvs[i]?.contextBreakdown?.skillsTokens ||
      pConvs[i]?.contextBreakdown?.userRulesTokens !== nConvs[i]?.contextBreakdown?.userRulesTokens ||
      pConvs[i]?.sessionCostUsd !== nConvs[i]?.sessionCostUsd
    ) {
      return false;
    }
  }

  if ((prev.discoveredModels?.length || 0) !== (next.discoveredModels?.length || 0)) return false;

  const pRunning = prev.runningConversations || [];
  const nRunning = next.runningConversations || [];
  if (pRunning.length !== nRunning.length) return false;
  for (let i = 0; i < pRunning.length; i++) {
    const pr = pRunning[i];
    const nr = nRunning[i];
    if (
      pr?.cascadeId !== nr?.cascadeId ||
      pr?.title !== nr?.title ||
      pr?.isCurrentSelected !== nr?.isCurrentSelected ||
      pr?.isMainRunning !== nr?.isMainRunning ||
      pr?.subagentCount !== nr?.subagentCount ||
      pr?.runningSubagentCount !== nr?.runningSubagentCount ||
      pr?.mainActivity?.signature !== nr?.mainActivity?.signature ||
      pr?.mainActivity?.startedAtMs !== nr?.mainActivity?.startedAtMs
    ) {
      return false;
    }
    const pSubs = pr?.subagents || [];
    const nSubs = nr?.subagents || [];
    if (pSubs.length !== nSubs.length) return false;
    for (let j = 0; j < pSubs.length; j++) {
      if (
        pSubs[j]?.cascadeId !== nSubs[j]?.cascadeId ||
        pSubs[j]?.role !== nSubs[j]?.role ||
        pSubs[j]?.isRunning !== nSubs[j]?.isRunning ||
        pSubs[j]?.stepCount !== nSubs[j]?.stepCount ||
        pSubs[j]?.liveActivity?.signature !== nSubs[j]?.liveActivity?.signature ||
        pSubs[j]?.liveActivity?.startedAtMs !== nSubs[j]?.liveActivity?.startedAtMs
      ) {
        return false;
      }
    }
  }

  return true;
}

async function fetchTelemetry({ force = false } = {}) {
  if (!force && activeForceCount > 0) {
    return telemetryStore.getState().telemetry;
  }

  const overlay = isWindowOverlayMode();
  if (overlay) {
    const st = telemetryStore.getState();
    const liveRouteId = extractHostRouteCascadeId();
    if (liveRouteId !== st.hostRouteConversationId) {
      const patch = { hostRouteConversationId: liveRouteId };
      if (liveRouteId && st.selectedConversationId && st.selectedConversationId !== liveRouteId) {
        patch.selectedConversationId = '';
      }
      telemetryStore.setState(patch);
    }
  }
  const current = telemetryStore.getState();
  const effectiveConvId = current.selectedConversationId || current.hostRouteConversationId || '';
  const params = new URLSearchParams();
  if (effectiveConvId) params.set('conversationId', effectiveConvId);
  if (current.selectedTimeRange) params.set('range', current.selectedTimeRange);
  if (current.selectedTimeRange === 'custom') {
    if (current.customStartMs > 0) params.set('startMs', String(current.customStartMs));
    if (current.customEndMs > 0) params.set('endMs', String(current.customEndMs));
  }
  if (force) params.set('force', '1');
  params.set('stepDetails', 'display');

  if (force) {
    inFlightTelemetryPoll = null;
    return requestTelemetry(params, true);
  }
  const query = params.toString();
  const bridge = overlay ? getWindowBridgeConfig() : null;
  const existing = inFlightTelemetryPoll;
  if (existing?.query === query && existing.port === bridge?.port && existing.token === bridge?.token) {
    return existing.promise;
  }
  const poll = { query, port: bridge?.port, token: bridge?.token, promise: null };
  poll.promise = requestTelemetry(params, false).finally(() => {
    if (inFlightTelemetryPoll === poll) inFlightTelemetryPoll = null;
  });
  inFlightTelemetryPoll = poll;
  return poll.promise;
}

function readDisplaySteps(payload) {
  const active = payload?.activeConversation;
  if (!payload?.stepRevision || !Array.isArray(active?.recentSteps)) return null;
  return {
    revision: payload.stepRevision,
    recentSteps: active.recentSteps,
    agentSteps: active.agents.map((agent) => agent.recentSteps === active.recentSteps
      ? undefined
      : agent.recentSteps),
  };
}

async function requestTelemetry(params, force) {
  const reqSeq = ++latestRequestSeq;
  const startMs = Date.now();

  if (force) {
    activeForceCount += 1;
    if (pollTimer) {
      clearTimeout(pollTimer);
      pollTimer = null;
    }
    telemetryStore.setState({ syncState: 'syncing' });
  }

  try {
    const existingTelemetry = telemetryStore.getState().telemetry;
    const previousSteps = lastReceivedSteps || readDisplaySteps(existingTelemetry);
    params.set('stepRevision', previousSteps?.revision || '');
    if (!force && existingTelemetry?.telemetryRev) {
      params.set('telemetryRev', String(existingTelemetry.telemetryRev));
    }
    const payload = await callSidecarApi(`/api/telemetry?${params}`, {
      method: 'GET',
      abortKey: force ? 'telemetry-force' : 'telemetry-poll',
    });

    if (
      !force &&
      payload?.unchanged === true &&
      existingTelemetry &&
      String(payload?.telemetryRev || '') === String(existingTelemetry.telemetryRev || '')
    ) {
      consecutivePollFailures = 0;
      const nextMinuteTick = Math.floor(Date.now() / 30000);
      if (telemetryStore.getState().minuteTick !== nextMinuteTick) {
        telemetryStore.setState({ minuteTick: nextMinuteTick });
      }
      return existingTelemetry;
    }

    const active = payload?.activeConversation;
    if (payload?.stepsUnchanged) {
      if (!active || !previousSteps || payload.stepRevision !== previousSteps.revision) {
        throw new Error('Telemetry step revision mismatch');
      }
      active.recentSteps = previousSteps.recentSteps;
      active.agents.forEach((agent, index) => {
        const steps = previousSteps.agentSteps[index];
        if (steps) agent.recentSteps = steps;
      });
    }
    if (reqSeq !== latestRequestSeq) {
      return payload;
    }
    lastReceivedSteps = readDisplaySteps(payload);

    if (payload?.uiBundleVersion) {
      if (activeBundleVersion && activeBundleVersion !== payload.uiBundleVersion) {
        if (
          !isWindowOverlayMode() &&
          typeof window !== 'undefined' &&
          typeof window.location?.reload === 'function'
        ) {
          window.location.reload();
          return payload;
        }
      }
      activeBundleVersion = payload.uiBundleVersion;
    }
    consecutivePollFailures = 0;

    const latestSt = telemetryStore.getState();
    const previousAccount = latestSt.telemetry?.account;
    const nextAccount = payload?.account;
    const accountChanged = previousAccount?.status === 'signedIn' &&
      (nextAccount?.status === 'signedOut' || (nextAccount?.status === 'signedIn' &&
        (previousAccount.email || previousAccount.name) !== (nextAccount.email || nextAccount.name)));
    const accountPatch = accountChanged ? { selectedConversationId: '' } : {};
    if (force) {
      const elapsed = Date.now() - startMs;
      if (elapsed < 220) {
        await new Promise((r) => setTimeout(r, 220 - elapsed));
      }
      if (reqSeq !== latestRequestSeq) {
        return payload;
      }
      if (feedbackTimer) clearTimeout(feedbackTimer);
      telemetryStore.setState({
        ...accountPatch,
        telemetry: payload,
        minuteTick: Math.floor(Date.now() / 30000),
        syncState: 'synced',
      });
      feedbackTimer = setTimeout(() => {
        feedbackTimer = null;
        telemetryStore.setState({ syncState: 'idle' });
      }, 1100);
    } else {
      const isSame = isEquivalentTelemetry(latestSt.telemetry, payload);
      const nextTelemetry = isSame ? latestSt.telemetry : payload;
      telemetryStore.setState({
        ...accountPatch,
        telemetry: nextTelemetry,
        minuteTick: Math.floor(Date.now() / 30000),
        syncState: latestSt.syncState === 'synced' ? 'synced' : 'idle',
      });
    }
    return payload;
  } catch (err) {
    if (err?.name === 'AbortError' || reqSeq !== latestRequestSeq) return null;
    consecutivePollFailures += 1;
    if (force || consecutivePollFailures >= 2 || !telemetryStore.getState().telemetry) {
      telemetryStore.setState({ syncState: 'error' });
    }
    return null;
  } finally {
    if (force) {
      activeForceCount = Math.max(0, activeForceCount - 1);
      if (activeForceCount === 0 && loopActive && loopTickFn && !pollTimer) {
        const nextDelay = loopResolveDelayFn ? loopResolveDelayFn() : loopIntervalMs;
        pollTimer = setTimeout(loopTickFn, nextDelay);
      }
    }
  }
}

async function saveSettingsPatch(patch) {
  const safePatch = patch && typeof patch === 'object' ? { ...patch } : {};
  if (Object.prototype.hasOwnProperty.call(safePatch, 'language')) {
    safePatch.language = normalizeI18nLanguage(safePatch.language);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'themeAccent')) {
    safePatch.themeAccent = normalizeClientThemeAccent(safePatch.themeAccent);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'fontScale')) {
    safePatch.fontScale = normalizeClientFontScale(safePatch.fontScale);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'weeklyLimitMode')) {
    const mode = safePatch.weeklyLimitMode;
    safePatch.weeklyLimitMode =
      mode === 'custom_tokens' || mode === 'custom_cost' ? mode : 'official';
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'moveComposerPermissionLeft')) {
    safePatch.moveComposerPermissionLeft = Boolean(safePatch.moveComposerPermissionLeft);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'showTopbarMultiSession')) {
    safePatch.showTopbarMultiSession = Boolean(safePatch.showTopbarMultiSession);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'showStepTurnRail')) {
    safePatch.showStepTurnRail = Boolean(safePatch.showStepTurnRail);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'showStepAgentBadge')) {
    safePatch.showStepAgentBadge = Boolean(safePatch.showStepAgentBadge);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'showStepSpeedColor')) {
    safePatch.showStepSpeedColor = Boolean(safePatch.showStepSpeedColor);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'topbarCapsuleSlots')) {
    safePatch.topbarCapsuleSlots = normalizeClientTopbarSlots(safePatch.topbarCapsuleSlots);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'hoverModules')) {
    safePatch.hoverModules = normalizeClientHoverModules(safePatch.hoverModules);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'overviewModules')) {
    safePatch.overviewModules = normalizeClientOverviewModules(safePatch.overviewModules);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'overviewMetrics')) {
    safePatch.overviewMetrics = normalizeClientOverviewMetrics(safePatch.overviewMetrics);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'stepTableColumns')) {
    safePatch.stepTableColumns = normalizeClientStepColumns(safePatch.stepTableColumns);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'stepTokenComboFormat')) {
    safePatch.stepTokenComboFormat = normalizeClientStepTokenComboFormat(
      safePatch.stepTokenComboFormat
    );
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'modelDisplayMode')) {
    const normDisp = normalizeClientModelDisplayMode(
      safePatch.modelDisplayMode,
      safePatch.showUpstreamModel
    );
    safePatch.modelDisplayMode = normDisp;
    safePatch.showUpstreamModel = normDisp !== 'short';
  } else if (Object.prototype.hasOwnProperty.call(safePatch, 'showUpstreamModel')) {
    safePatch.showUpstreamModel = Boolean(safePatch.showUpstreamModel);
    safePatch.modelDisplayMode = safePatch.showUpstreamModel ? 'upstream' : 'short';
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'popoverWidthMode')) {
    safePatch.popoverWidthMode = normalizeClientPopoverWidthMode(safePatch.popoverWidthMode);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'popoverWidth')) {
    safePatch.popoverWidth = normalizeClientPopoverWidth(safePatch.popoverWidth);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'contextWindowRiskAccepted')) {
    safePatch.contextWindowRiskAccepted = Boolean(safePatch.contextWindowRiskAccepted);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'orchestratorIdMode')) {
    safePatch.orchestratorIdMode = normalizeClientOrchestratorIdMode(safePatch.orchestratorIdMode);
  }
  if (Object.prototype.hasOwnProperty.call(safePatch, 'windowMountMode')) {
    const normMount = normalizeClientWindowMountMode(
      safePatch.windowMountMode,
      safePatch.enableWindowOverlay
    );
    safePatch.windowMountMode = normMount;
    safePatch.enableWindowOverlay = normMount !== 'sidebar';
  } else if (Object.prototype.hasOwnProperty.call(safePatch, 'enableWindowOverlay')) {
    safePatch.enableWindowOverlay = Boolean(safePatch.enableWindowOverlay);
    safePatch.windowMountMode = safePatch.enableWindowOverlay ? 'composer' : 'sidebar';
  }
  const prevTelemetry = telemetryStore.getState().telemetry;
  if (prevTelemetry?.settings) {
    telemetryStore.setState({
      telemetry: {
        ...prevTelemetry,
        settings: { ...prevTelemetry.settings, ...safePatch },
      },
    });
  }
  try {
    await callSidecarApi('/api/settings', { method: 'POST', body: safePatch });
  } catch (err) {
    if (prevTelemetry) {
      telemetryStore.setState({ telemetry: prevTelemetry });
    }
    throw err;
  }
  await fetchTelemetry({ force: true });
}

async function saveModelContextWindow(modelId, option) {
  const result = await callSidecarApi('/api/context-window', {
    method: 'POST',
    body: { modelId, option },
  });
  const telemetry = telemetryStore.getState().telemetry;
  if (telemetry?.settings) {
    telemetryStore.setState({
      telemetry: {
        ...telemetry,
        settings: { ...telemetry.settings, modelContextWindows: result.modelContextWindows },
      },
    });
  }
  return result.modelContextWindows;
}

async function resetAllSettings() {
  const res = await callSidecarApi('/api/settings/reset', { method: 'POST', body: {} });
  const prevTelemetry = telemetryStore.getState().telemetry;
  if (res?.settings && prevTelemetry) {
    telemetryStore.setState({
      telemetry: {
        ...prevTelemetry,
        settings: { ...res.settings },
      },
    });
  }
  await fetchTelemetry({ force: true });
  return res;
}

async function rebuildTrajectoryCache() {
  const res = await callSidecarApi('/api/cache/rebuild', { method: 'POST', body: {} });
  await fetchTelemetry({ force: true });
  return res;
}

async function triggerCloudSync(opts = {}) {
  const body = { checkRelease: opts?.checkRelease === true };
  const res = await callSidecarApi('/api/cloud-sync', { method: 'POST', body });
  await fetchTelemetry({ force: true });
  return res;
}

async function triggerPluginUpdate() {
  const res = await callSidecarApi('/api/plugin-update', { method: 'POST', body: {} });
  if (res?.ok && res?.restarting) {
    await new Promise((r) => setTimeout(r, 1100));
    if (
      !isWindowOverlayMode() &&
      typeof window !== 'undefined' &&
      typeof window.location?.reload === 'function'
    ) {
      window.location.reload();
      return res;
    }
  }
  await fetchTelemetry({ force: true });
  return res;
}

function startAsyncTelemetryLoop(intervalMs = 2000) {
  stopAsyncTelemetryLoop();
  loopActive = true;
  loopIntervalMs = intervalMs;

  const resolveNextDelay = () => {
    const isHidden =
      isWindowOverlayMode() && typeof document !== 'undefined' && document.hidden === true;
    return resolveAdaptivePollDelayMs(
      telemetryStore.getState().telemetry,
      loopIntervalMs,
      isHidden
    );
  };
  loopResolveDelayFn = resolveNextDelay;

  const tick = async () => {
    pollTimer = null;
    if (!loopActive) return;
    await fetchTelemetry({ force: false });
    if (!loopActive || activeForceCount > 0) return;
    if (!pollTimer) {
      pollTimer = setTimeout(tick, resolveNextDelay());
    }
  };
  loopTickFn = tick;

  tick();
  return () => {
    stopAsyncTelemetryLoop();
  };
}

function stopAsyncTelemetryLoop() {
  loopActive = false;
  loopTickFn = null;
  loopResolveDelayFn = null;
  if (pollTimer) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
    feedbackTimer = null;
  }
}

/**
 * 
 *
 * @param {number} [index=0]
 * @param {boolean} [isMain=false]
 * @returns {string}
 */
function getAgentBadgeClass(index = 0, isMain = false) {
  if (isMain || index <= 0) return 'badge-main';
  const slot = ((index - 1) % 3) + 1;
  return `badge-sub-${slot}`;
}

/**
 * / ` ` / ` 1` `Main` / `S1` 
 *
 * @param {object|null|undefined} agent
 * @returns {string}
 */
function formatAgentBadgeText(agent) {
  if (!agent || agent.isMain) return t('fmt.mainBadge');
  return agent.index ? t('fmt.subBadge', { index: agent.index }) : t('fmt.subBadgeShort');
}

function formatAgentLabel(agent) {
  if (!agent || agent.isMain) return t('fmt.mainAgent');
  const idx = Number(agent.index || 0);
  const baseLabel = idx > 0 ? `${t('fmt.subAgent')} #${idx}` : t('fmt.subAgent');
  const rolePart =
    agent.role && agent.role !== 'Subagent' && agent.role !== 'Subagent' ? ` · ${agent.role}` : '';
  return `${baseLabel}${rolePart}`;
}

/**
 * / 
 * `recentSteps` JSON 2-3 
 *
 * @param {object|null} telemetry
 * @param {string} [selectedAgentScope='all']
 * @param {string} [ctxInspectorAgentId='auto']
 * @param {boolean} [includeSteps=false] 
 */
function resolveScopedConversation(
  telemetry,
  selectedAgentScope = 'all',
  ctxInspectorAgentId = 'auto',
  includeSteps = false
) {
  const active = telemetry?.activeConversation || {};
  const agents = Array.isArray(active.agents) && active.agents.length > 0 ? active.agents : [];
  const hasSubagents = Boolean(active.hasSubagents && agents.length > 1);
  const subagents = agents.filter((a) => !a.isMain);
  const mainAgent = agents.find((a) => a.isMain) || active;
  if (includeSteps && !Array.isArray(mainAgent.recentSteps) && Array.isArray(active.recentSteps)) {
    mainAgent.recentSteps = active.recentSteps;
  }
  const aggregated = active.aggregated || active;
  if (includeSteps && hasSubagents && !Array.isArray(aggregated.recentSteps)) {
    const combined = [];
    for (const ag of agents) {
      const steps = ag.isMain ? ag.recentSteps || active.recentSteps || [] : ag.recentSteps || [];
      for (const step of steps) combined.push(step);
    }
    combined.sort(
      (a, b) =>
        (b.createdAtMs || 0) - (a.createdAtMs || 0) ||
        (b.agentIndex || 0) - (a.agentIndex || 0) ||
        (b.stepIndex || 0) - (a.stepIndex || 0)
    );
    aggregated.recentSteps = combined;
  }

  if (!hasSubagents) {
    return {
      hasSubagents: false,
      effectiveScope: 'main',
      effectiveCtxScope: 'main',
      agents,
      subagents: [],
      mainAgent,
      aggregated,
      scopedConv: active,
      ctxAgent: mainAgent,
    };
  }

  const isValidSub = subagents.some((s) => s.agentId === selectedAgentScope);
  const effectiveScope =
    selectedAgentScope === 'main'
      ? 'main'
      : isValidSub
        ? selectedAgentScope
        : 'all';

  const scopedConv =
    effectiveScope === 'all'
      ? aggregated
      : agents.find((a) => a.agentId === effectiveScope) || mainAgent;

  let ctxAgent = scopedConv;
  let effectiveCtxScope = effectiveScope;
  if (effectiveScope === 'all') {
    if (ctxInspectorAgentId && ctxInspectorAgentId !== 'auto') {
      const matched = agents.find((a) => a.agentId === ctxInspectorAgentId);
      if (matched) {
        ctxAgent = matched;
        effectiveCtxScope = matched.agentId;
      } else {
        effectiveCtxScope = 'auto';
      }
    } else {
      effectiveCtxScope = 'auto';
    }
    if (effectiveCtxScope === 'auto') {
      ctxAgent =
        agents.find((a) => a.agentId === aggregated.activeAgentId) ||
        agents.find((a) => a.isRunning) ||
        mainAgent;
    }
  }

  return {
    hasSubagents: true,
    effectiveScope,
    effectiveCtxScope,
    agents,
    subagents,
    mainAgent,
    aggregated,
    scopedConv,
    ctxAgent,
  };
}

// --- src/components/ui/TopLongPillNav.js ---
/**
 * @fileoverview Top Long-Pill Navigation Bar ( ).
 * Splits the application into focused single-viewport views and animates
 * the active glider using GPU-accelerated translate3d.
 */


const TopLongPillNav = defineComponent({
  name: 'TopLongPillNav',
  setup({ getProps, emit }) {
    const glider = h('div', { className: 'pill-glider', 'aria-hidden': 'true' });
    const navEl = h(
      'nav',
      {
        className: 'long-pill-nav',
        role: 'tablist',
        'aria-label': 'Main view navigation',
      },
      [glider]
    );

    const tabButtons = new Map();

    function selectValue(nextVal) {
      const current = getProps().modelValue;
      if (nextVal !== current) {
        emit('update:modelValue', nextVal);
      }
    }

    function syncTabs() {
      const { items = [], modelValue } = getProps();
      patchStyleVar(navEl, '--pill-count', Math.max(1, items.length));

      const validValues = new Set(items.map((it) => it.value));
      for (const [val, entry] of tabButtons.entries()) {
        if (!validValues.has(val)) {
          if (entry.btn?.parentNode === navEl) {
            navEl.removeChild(entry.btn);
          }
          tabButtons.delete(val);
        }
      }

      let activeIdx = 0;
      items.forEach((item, index) => {
        if (item.value === modelValue) {
          activeIdx = index;
        }
        let entry = tabButtons.get(item.value);
        if (!entry) {
          const iconEl = item.icon ? createSvgIcon(item.icon, { size: 14 }) : null;
          const labelEl = h('span', { className: 'pill-tab-label', text: item.label });
          const badgeEl = h('span', { className: 'pill-tab-badge', hidden: true });
          const btn = h(
            'button',
            {
              type: 'button',
              role: 'tab',
              className: 'pill-tab',
              dataset: { pillValue: item.value },
              onClick: () => selectValue(item.value),
              onKeydown: (e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  const curItems = getProps().items || [];
                  if (!curItems.length) return;
                  const curIndex = Math.max(
                    0,
                    curItems.findIndex((it) => it.value === item.value)
                  );
                  const delta = e.key === 'ArrowRight' ? 1 : -1;
                  const nextIndex = (curIndex + delta + curItems.length) % curItems.length;
                  const target = curItems[nextIndex];
                  if (target) {
                    selectValue(target.value);
                    tabButtons.get(target.value)?.btn?.focus();
                  }
                }
              },
            },
            [iconEl, labelEl, badgeEl]
          );
          entry = { btn, labelEl, badgeEl };
          tabButtons.set(item.value, entry);
          navEl.appendChild(btn);
        }

        patchText(entry.labelEl, item.label);
        if (item.badge !== undefined && item.badge !== null && item.badge !== '') {
          patchAttr(entry.badgeEl, 'hidden', false);
          patchText(entry.badgeEl, `(${item.badge})`);
        } else {
          patchAttr(entry.badgeEl, 'hidden', true);
        }

        const isActive = item.value === modelValue;
        patchClasses(entry.btn, { 'is-active': isActive });
        patchAttr(entry.btn, 'aria-selected', isActive ? 'true' : 'false');
        patchAttr(entry.btn, 'tabindex', isActive ? '0' : '-1');
      });

      patchStyleVar(navEl, '--active-index', activeIdx);
    }

    syncTabs();

    return {
      el: navEl,
      refs: { glider, tabButtons },
      onPropsChange: syncTabs,
      getValue: () => getProps().modelValue,
    };
  },
});

// --- src/components/ui/CustomSelect.js ---
/**
 * @fileoverview Bespoke CustomSelect dropdown component replacing native <select> / <option>.
 * Supports both single-select and multi-select (`multiple: true`) modes, with incremental
 * option patching while open without losing focus or closing the menu.
 */


function normalizeMultiSelection(rawValue, options = [], allValue = '') {
  const arr = Array.isArray(rawValue)
    ? rawValue
    : rawValue !== undefined && rawValue !== null && rawValue !== ''
      ? [rawValue]
      : [];
  const clean = [];
  const seen = new Set();
  for (const item of arr) {
    const str = String(item ?? '');
    if (!str || seen.has(str)) continue;
    seen.add(str);
    clean.push(str);
  }
  if (allValue && (clean.length === 0 || clean.includes(allValue))) {
    return [allValue];
  }
  if (options.length > 0) {
    const validSet = new Set(options.map((o) => String(o.value)));
    const filtered = clean.filter((v) => validSet.has(v));
    if (filtered.length > 0) return filtered;
    return allValue ? [allValue] : [];
  }
  return clean;
}

function sameStringArray(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

const CustomSelect = defineComponent({
  name: 'CustomSelect',
  setup({ getProps, setProps, emit, onCleanup }) {
    let isOpen = false;
    let focusedIndex = -1;

    const initialIcon = getProps().icon;
    const leadIcon = createSvgIcon(initialIcon || 'bolt', { size: 13 });
    patchAttr(leadIcon, 'hidden', !initialIcon);
    const triggerLabel = h('span', { className: 'select-label' });
    const chevronIcon = createSvgIcon('chevron-down', { size: 13 });

    const triggerBtn = h(
      'button',
      {
        type: 'button',
        className: 'select-trigger',
        role: 'combobox',
        'aria-expanded': 'false',
        'aria-haspopup': 'listbox',
        onClick: (e) => {
          e.stopPropagation();
          toggleOpen(!isOpen);
        },
        onKeydown: handleKeydown,
      },
      [leadIcon, triggerLabel, chevronIcon]
    );

    const menuEl = h('div', {
      className: 'select-menu',
      role: 'listbox',
      hidden: true,
    });

    const initialClass = [
      'custom-select',
      getProps().multiple ? 'is-multi' : '',
      getProps().className,
    ]
      .filter(Boolean)
      .join(' ');
    const rootEl = h('div', { className: initialClass }, [triggerBtn, menuEl]);

    function getSelectedSet() {
      const { multiple, modelValue, options = [], allValue = '' } = getProps();
      if (!multiple) {
        return new Set(modelValue !== undefined && modelValue !== null ? [modelValue] : []);
      }
      return new Set(normalizeMultiSelection(modelValue, options, allValue));
    }

    function toggleOpen(nextOpen) {
      isOpen = Boolean(nextOpen);
      if (isOpen) {
        const opts = getProps().options || [];
        const selSet = getSelectedSet();
        focusedIndex = Math.max(
          0,
          opts.findIndex((o) => selSet.has(o.value))
        );
        renderMenuOptions();
      }
      patchClasses(rootEl, { 'is-open': isOpen });
      patchAttr(triggerBtn, 'aria-expanded', isOpen ? 'true' : 'false');
      patchAttr(menuEl, 'hidden', !isOpen);
      patchSvgIcon(chevronIcon, isOpen ? 'chevron-up' : 'chevron-down');
    }

    function chooseOption(option) {
      if (!option) return;
      if (option.disabled && !getSelectedSet().has(option.value)) return;
      const { multiple, options = [], allValue = '', collapseAll = false } = getProps();
      if (!multiple) {
        const prevVal = getProps().modelValue;
        toggleOpen(false);
        if (option.value !== prevVal) {
          setProps({ modelValue: option.value });
          emit('update:modelValue', option.value);
        }
        return;
      }

      const prevList = normalizeMultiSelection(getProps().modelValue, options, allValue);
      const val = String(option.value);
      let nextList;
      if (allValue && val === allValue) {
        nextList = [allValue];
      } else {
        const base = prevList.filter((v) => v !== allValue);
        if (base.includes(val)) {
          const rest = base.filter((v) => v !== val);
          nextList = rest.length > 0 ? rest : allValue ? [allValue] : [val];
        } else {
          const addedSet = new Set([...base, val]);
          const ordered = options
            .filter((o) => String(o.value) !== allValue && addedSet.has(String(o.value)))
            .map((o) => String(o.value));
          nextList = ordered.length > 0 ? ordered : [...base, val];
          if (collapseAll && allValue) {
            const nonAllTotal = options.filter((o) => String(o.value) !== allValue).length;
            if (nonAllTotal > 0 && nextList.length >= nonAllTotal) {
              nextList = [allValue];
            }
          }
        }
      }

      if (!sameStringArray(prevList, nextList)) {
        setProps({ modelValue: nextList });
        emit('update:modelValue', nextList);
      } else {
        renderMenuOptions();
      }
    }

    function handleKeydown(e) {
      const opts = getProps().options || [];
      if (!opts.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) {
          toggleOpen(true);
        } else {
          focusedIndex = (focusedIndex + 1) % opts.length;
          renderMenuOptions();
          menuEl.children[focusedIndex]?.scrollIntoView?.({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) {
          toggleOpen(true);
        } else {
          focusedIndex = (focusedIndex - 1 + opts.length) % opts.length;
          renderMenuOptions();
          menuEl.children[focusedIndex]?.scrollIntoView?.({ block: 'nearest' });
        }
      } else if ((e.key === 'Enter' || (e.key === ' ' && isOpen && getProps().multiple)) && isOpen) {
        e.preventDefault();
        const target = opts[focusedIndex];
        if (target) chooseOption(target);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        toggleOpen(false);
      }
    }

    function renderMenuOptions() {
      const { options = [], multiple = false } = getProps();
      const selSet = getSelectedSet();
      patchAttr(menuEl, 'aria-multiselectable', multiple ? 'true' : null);
      patchKeyedList(menuEl, options, {
        keyFn: (opt) => opt.value,
        sigFn: (opt, idx) =>
          `${multiple}::${opt.value}::${opt.label}::${opt.meta || ''}::${Boolean(opt.disabled)}::${selSet.has(opt.value)}::${idx === focusedIndex}`,
        createRow: (opt) => {
          const checkboxIcon = createSvgIcon('check', { size: 10 });
          const checkboxBox = h('span', { className: 'select-checkbox', hidden: true }, [
            checkboxIcon,
          ]);
          const textSpan = h('span', { className: 'select-option-text' });
          const metaSpan = h('span', { className: 'text-muted select-option-meta' });
          const checkIcon = createSvgIcon('check', { size: 12 });
          const btn = h(
            'button',
            {
              type: 'button',
              role: 'option',
              className: 'select-option',
              onClick: (e) => {
                e.stopPropagation();
                const latestOpt =
                  (getProps().options || []).find((o) => o.value === opt.value) || opt;
                chooseOption(latestOpt);
              },
            },
            [checkboxBox, textSpan, metaSpan, checkIcon]
          );
          return { el: btn, refs: { checkboxBox, checkboxIcon, textSpan, metaSpan, checkIcon } };
        },
        updateRow: (refs, opt, idx, el) => {
          const isMulti = Boolean(getProps().multiple);
          const selected = selSet.has(opt.value);
          const focused = idx === focusedIndex;
          const isDisabled = Boolean(opt.disabled && !selected);
          patchAttr(refs.checkboxBox, 'hidden', !isMulti);
          patchClasses(refs.checkboxBox, { 'is-checked': selected });
          patchAttr(refs.checkboxIcon, 'hidden', !selected);
          patchText(refs.textSpan, opt.label);
          patchText(refs.metaSpan, opt.meta || '');
          patchAttr(refs.metaSpan, 'hidden', !opt.meta);
          patchAttr(refs.checkIcon, 'hidden', isMulti || !selected);
          patchClasses(el, {
            'is-selected': selected,
            'is-focused': focused,
            'is-disabled': isDisabled,
          });
          patchAttr(el, 'disabled', isDisabled);
          patchAttr(el, 'aria-disabled', isDisabled ? 'true' : null);
          patchAttr(el, 'aria-selected', selected ? 'true' : 'false');
          patchAttr(el, 'data-value', opt.value);
        },
      });
    }

    function syncTriggerAndMenu() {
      const {
        options = [],
        modelValue,
        placeholder = t('fmt.selectPlaceholder'),
        icon,
        multiple = false,
        allValue = '',
        multiUnit = isThaiLocale() ? 'รายการ' : 'items',
      } = getProps();
      patchClasses(rootEl, { 'is-multi': Boolean(multiple) });
      patchAttr(leadIcon, 'hidden', !icon);
      if (icon) {
        patchSvgIcon(leadIcon, icon);
      }

      let labelText = placeholder;
      let titleText = placeholder;

      if (multiple) {
        const vals = normalizeMultiSelection(modelValue, options, allValue);
        if ((allValue && vals.includes(allValue)) || vals.length === 0) {
          const allOpt = options.find((o) => String(o.value) === allValue);
          labelText = allOpt ? allOpt.label : placeholder;
          titleText = labelText;
        } else if (vals.length === 1) {
          const singleOpt = options.find((o) => String(o.value) === vals[0]);
          labelText = singleOpt ? singleOpt.label : vals[0];
          titleText = labelText;
        } else {
          const names = vals.map((v) => options.find((o) => String(o.value) === v)?.label || v);
          labelText = t('fmt.selectedCount', { count: vals.length, unit: multiUnit });
          titleText = t('fmt.selectedListTitle', {
            count: vals.length,
            names: names.join(isEnglishLocale() ? ', ' : '、'),
          });
        }
      } else {
        const matchedOpt = options.find((o) => o.value === modelValue);
        const selectedOpt = matchedOpt || (!modelValue ? options[0] : undefined);
        const fallbackText = modelValue
          ? `${placeholder} (${String(modelValue).slice(0, 8)})`
          : placeholder;
        labelText = selectedOpt ? selectedOpt.label : fallbackText;
        titleText = labelText;
      }

      patchText(triggerLabel, labelText);
      patchAttr(triggerBtn, 'title', titleText);
      if (isOpen) {
        renderMenuOptions();
      }
    }

    const handleDocClick = (e) => {
      if (isOpen && !isEventInside(e, rootEl)) {
        toggleOpen(false);
      }
    };

    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('click', handleDocClick, true);
      onCleanup(() => document.removeEventListener('click', handleDocClick, true));
    }

    syncTriggerAndMenu();

    return {
      el: rootEl,
      refs: { triggerBtn, triggerLabel, menuEl },
      onPropsChange: syncTriggerAndMenu,
      methods: {
        close: () => toggleOpen(false),
      },
    };
  },
});

// --- src/components/ui/CustomNumberInput.js ---
/**
 * @fileoverview Bespoke CustomNumberInput spinbutton & precision stepper.
 * Replaces native <input type="number"> with custom SVG step controls,
 * keyboard ArrowUp/ArrowDown (+Shift 10x), and min/max clamping.
 */


const CustomNumberInput = defineComponent({
  name: 'CustomNumberInput',
  setup({ getProps, setProps, emit }) {
    function clampValue(raw) {
      const { min = -Infinity, max = Infinity, precision = 0 } = getProps();
      const num = Number(raw);
      if (!Number.isFinite(num)) {
        return Number(getProps().modelValue ?? (Number.isFinite(min) ? min : 0));
      }
      const clamped = Math.min(max, Math.max(min, num));
      return precision > 0 ? Number(clamped.toFixed(precision)) : Math.round(clamped);
    }

    function applyStep(direction, multiplier = 1) {
      const { step = 1, modelValue = 0 } = getProps();
      const current = Number(modelValue) || 0;
      const next = clampValue(current + direction * step * multiplier);
      syncFieldDisplay(next);
      if (next !== current) {
        setProps({ modelValue: next });
        emit('update:modelValue', next);
      }
    }

    const decBtn = h(
      'button',
      {
        type: 'button',
        className: 'num-step-btn',
        'aria-label': 'Decrease value',
        onClick: (e) => {
          e.preventDefault();
          applyStep(-1, e.shiftKey ? 10 : 1);
        },
      },
      [createSvgIcon('minus', { size: 12 })]
    );

    const incBtn = h(
      'button',
      {
        type: 'button',
        className: 'num-step-btn',
        'aria-label': 'Increase value',
        onClick: (e) => {
          e.preventDefault();
          applyStep(1, e.shiftKey ? 10 : 1);
        },
      },
      [createSvgIcon('plus', { size: 12 })]
    );

    const textField = h('input', {
      type: 'text',
      inputmode: 'decimal',
      role: 'spinbutton',
      className: 'num-field',
      onKeydown: (e) => {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          applyStep(1, e.shiftKey ? 10 : 1);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          applyStep(-1, e.shiftKey ? 10 : 1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          commitManualInput();
        }
      },
      onChange: () => commitManualInput(),
      onBlur: () => commitManualInput(),
    });

    function commitManualInput() {
      const raw = String(textField.value ?? '').trim();
      if (!raw || !/\d/.test(raw)) {
        syncFieldDisplay(getProps().modelValue);
        return;
      }
      const cleaned = raw.replace(/[^0-9.-]/g, '');
      const parsed = Number(cleaned);
      if (!Number.isFinite(parsed)) {
        syncFieldDisplay(getProps().modelValue);
        return;
      }
      const next = clampValue(parsed);
      const prev = Number(getProps().modelValue);
      syncFieldDisplay(next);
      if (next !== prev) {
        setProps({ modelValue: next });
        emit('update:modelValue', next);
      }
    }

    function syncFieldDisplay(val = getProps().modelValue) {
      const { min, max, ariaLabel } = getProps();
      const normalized = clampValue(val);
      if (textField.value !== String(normalized)) {
        textField.value = String(normalized);
      }
      patchAttr(textField, 'aria-valuenow', normalized);
      if (ariaLabel) patchAttr(textField, 'aria-label', ariaLabel);
      if (Number.isFinite(min)) patchAttr(textField, 'aria-valuemin', min);
      if (Number.isFinite(max)) patchAttr(textField, 'aria-valuemax', max);
    }

    const rootEl = h('div', { className: 'number-input' }, [decBtn, textField, incBtn]);
    syncFieldDisplay();

    return {
      el: rootEl,
      refs: { decBtn, incBtn, textField },
      onPropsChange: () => syncFieldDisplay(),
      methods: {
        commit: () => commitManualInput(),
      },
    };
  },
});

// --- src/components/ui/CustomDateTimePicker.js ---
/**
 * @fileoverview Bespoke CustomDateTimePicker calendar matrix and hour/minute stepper.
 * Replaces native <input type="datetime-local"> and emits Unix epoch ms.
 */


function getPickerLocaleCopy() {
  if (isThaiLocale()) {
    return {
      weekdays: ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'],
      prevMonth: 'เดือนก่อน',
      nextMonth: 'เดือนถัดไป',
      timeLabel: 'ชม. / นาที',
    };
  }
  if (isThaiLocale()) {
    return {
      weekdays: ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'],
      prevMonth: 'เดือนก่อน',
      nextMonth: 'เดือนถัดไป',
      timeLabel: 'ชม. / นาที',
    };
  }
  return {
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    timeLabel: 'Hr / Min',
  };
}

function buildCalendarDays(viewYear, viewMonth, selectedDate) {
  const firstDay = new Date(viewYear, viewMonth, 1);
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;
  const cells = [];

  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(viewYear, viewMonth, 1 - startOffset + i);
    const y = cellDate.getFullYear();
    const m = cellDate.getMonth();
    const d = cellDate.getDate();
    const isCurrentMonth = m === viewMonth;
    const isSelected =
      selectedDate &&
      selectedDate.getFullYear() === y &&
      selectedDate.getMonth() === m &&
      selectedDate.getDate() === d;

    cells.push({
      key: `${y}-${m}-${d}`,
      year: y,
      month: m,
      day: d,
      isCurrentMonth,
      isSelected,
    });
  }
  return cells;
}

const CustomDateTimePicker = defineComponent({
  name: 'CustomDateTimePicker',
  setup({ getProps, emit, onCleanup }) {
    let isOpen = false;
    const initialDate = new Date(getProps().modelValue || Date.now());
    let viewYear = initialDate.getFullYear();
    let viewMonth = initialDate.getMonth();

    const triggerText = h('span', { className: 'text-mono' });
    const triggerBtn = h(
      'button',
      {
        type: 'button',
        className: 'dt-trigger',
        'aria-expanded': 'false',
        onClick: (e) => {
          e.stopPropagation();
          togglePopover(!isOpen);
        },
      },
      [createSvgIcon('calendar', { size: 13 }), triggerText]
    );

    const monthTitle = h('span', { className: 'text-mono' });
    const initCopy = getPickerLocaleCopy();
    const prevMonthBtn = h(
      'button',
      {
        type: 'button',
        className: 'icon-btn',
        'aria-label': initCopy.prevMonth,
        onClick: (e) => {
          e.stopPropagation();
          viewMonth -= 1;
          if (viewMonth < 0) {
            viewMonth = 11;
            viewYear -= 1;
          }
          renderCalendar();
        },
      },
      [createSvgIcon('chevron-left', { size: 12 })]
    );

    const nextMonthBtn = h(
      'button',
      {
        type: 'button',
        className: 'icon-btn',
        'aria-label': initCopy.nextMonth,
        onClick: (e) => {
          e.stopPropagation();
          viewMonth += 1;
          if (viewMonth > 11) {
            viewMonth = 0;
            viewYear += 1;
          }
          renderCalendar();
        },
      },
      [createSvgIcon('chevron-right', { size: 12 })]
    );

    const navBar = h('div', { className: 'dt-nav' }, [prevMonthBtn, monthTitle, nextMonthBtn]);

    const weekdaySpans = initCopy.weekdays.map((w) => h('span', { className: 'dt-weekday', text: w }));
    const weekdayRow = h('div', { className: 'dt-weekdays' }, weekdaySpans);

    const daysGrid = h('div', { className: 'dt-days' });

    const hourValSpan = h('strong', { className: 'text-mono', text: '00' });
    const minValSpan = h('strong', { className: 'text-mono', text: '00' });

    function adjustTime(part, delta) {
      const cur = new Date(getProps().modelValue || Date.now());
      if (part === 'hour') {
        cur.setHours(cur.getHours() + delta);
      } else {
        cur.setMinutes(cur.getMinutes() + delta);
      }
      const nextMs = cur.getTime();
      viewYear = cur.getFullYear();
      viewMonth = cur.getMonth();
      emit('update:modelValue', nextMs);
    }

    const timeRowLabel = h('span', { className: 'text-muted', text: initCopy.timeLabel });
    const timeRow = h('div', { className: 'dt-time-row' }, [
      timeRowLabel,
      h('div', { className: 'dt-time-controls' }, [
        h('div', { className: 'dt-mini-step' }, [
          h('button', {
            type: 'button',
            className: 'dt-mini-btn',
            text: '-',
            onClick: (e) => {
              e.stopPropagation();
              adjustTime('hour', -1);
            },
          }),
          hourValSpan,
          h('button', {
            type: 'button',
            className: 'dt-mini-btn',
            text: '+',
            onClick: (e) => {
              e.stopPropagation();
              adjustTime('hour', 1);
            },
          }),
        ]),
        h('span', { text: ':' }),
        h('div', { className: 'dt-mini-step' }, [
          h('button', {
            type: 'button',
            className: 'dt-mini-btn',
            text: '-',
            onClick: (e) => {
              e.stopPropagation();
              adjustTime('minute', -5);
            },
          }),
          minValSpan,
          h('button', {
            type: 'button',
            className: 'dt-mini-btn',
            text: '+',
            onClick: (e) => {
              e.stopPropagation();
              adjustTime('minute', 5);
            },
          }),
        ]),
      ]),
    ]);

    const popoverEl = h(
      'div',
      {
        className: 'dt-popover',
        hidden: true,
      },
      [navBar, weekdayRow, daysGrid, timeRow]
    );

    const rootEl = h('div', { className: 'datetime-picker' }, [triggerBtn, popoverEl]);

    function togglePopover(nextOpen) {
      isOpen = Boolean(nextOpen);
      patchAttr(popoverEl, 'hidden', !isOpen);
      patchAttr(triggerBtn, 'aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        const cur = new Date(getProps().modelValue || Date.now());
        viewYear = cur.getFullYear();
        viewMonth = cur.getMonth();
        renderCalendar();
      }
    }

    function selectDay(cell) {
      const cur = new Date(getProps().modelValue || Date.now());
      cur.setFullYear(cell.year, cell.month, cell.day);
      const nextMs = cur.getTime();
      viewYear = cell.year;
      viewMonth = cell.month;
      emit('update:modelValue', nextMs);
    }

    function renderCalendar() {
      const copy = getPickerLocaleCopy();
      patchAttr(prevMonthBtn, 'aria-label', copy.prevMonth);
      patchAttr(nextMonthBtn, 'aria-label', copy.nextMonth);
      patchText(timeRowLabel, copy.timeLabel);
      copy.weekdays.forEach((w, idx) => {
        if (weekdaySpans[idx]) patchText(weekdaySpans[idx], w);
      });
      const cur = new Date(getProps().modelValue || Date.now());
      const pad = (n) => String(n).padStart(2, '0');
      patchText(monthTitle, `${viewYear}-${pad(viewMonth + 1)}`);
      patchText(hourValSpan, pad(cur.getHours()));
      patchText(minValSpan, pad(cur.getMinutes()));

      const cells = buildCalendarDays(viewYear, viewMonth, cur);
      patchKeyedList(daysGrid, cells, {
        keyFn: (c) => c.key,
        sigFn: (c) => `${c.key}:${c.isCurrentMonth}:${c.isSelected}`,
        createRow: (cell) => {
          const btn = h('button', {
            type: 'button',
            className: 'dt-day',
            onClick: (e) => {
              e.stopPropagation();
              selectDay(cell);
            },
          });
          return { el: btn, refs: {} };
        },
        updateRow: (_refs, cell, _idx, el) => {
          patchText(el, cell.day);
          patchClasses(el, {
            'is-selected': cell.isSelected,
            'is-outside': !cell.isCurrentMonth,
          });
          patchAttr(el, 'data-date-key', cell.key);
        },
      });
    }

    function syncDisplay() {
      const ms = Number(getProps().modelValue || Date.now());
      patchText(triggerText, formatCompactDateTime(ms));
      if (isOpen) {
        renderCalendar();
      }
    }

    const handleDocClick = (e) => {
      if (isOpen && !isEventInside(e, rootEl)) {
        togglePopover(false);
      }
    };

    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('click', handleDocClick, true);
      onCleanup(() => document.removeEventListener('click', handleDocClick, true));
    }

    syncDisplay();

    return {
      el: rootEl,
      refs: { triggerBtn, triggerText, popoverEl, daysGrid, hourValSpan, minValSpan },
      onPropsChange: syncDisplay,
    };
  },
});

// --- src/components/ui/CustomScrollbar.js ---
/**
 * @fileoverview Bespoke custom scrollbar component ( ).
 * Hides native OS scrollbars completely and renders a precision 4px floating
 * rail + GPU-translated thumb with drag and track-jump support.
 */


const CustomScrollbar = defineComponent({
  name: 'CustomScrollbar',
  setup({ getProps, onCleanup }) {
    const contentEl = getProps().contentEl || h('div');
    contentEl.classList.add('custom-scroll-content');

    const thumbEl = h('div', { className: 'scrollbar-thumb' });
    const railEl = h(
      'div',
      {
        className: 'scrollbar-rail is-inactive',
        'aria-hidden': 'true',
      },
      [thumbEl]
    );

    const hostEl = h(
      'div',
      {
        className: `custom-scroll-host ${getProps().className || ''}`.trim(),
      },
      [contentEl, railEl]
    );

    let isDragging = false;
    let dragStartY = 0;
    let dragStartScrollTop = 0;

    function syncThumb() {
      const scrollHeight = Number(contentEl.scrollHeight || 0);
      const clientHeight = Number(contentEl.clientHeight || 0);
      const scrollTop = Number(contentEl.scrollTop || 0);
      const overflow = scrollHeight - clientHeight;

      if (overflow <= 1 || clientHeight <= 0) {
        patchClasses(railEl, { 'is-inactive': true });
        patchStyleVar(thumbEl, '--thumb-h', '0px');
        patchStyleVar(thumbEl, '--thumb-y', '0px');
        return;
      }

      patchClasses(railEl, { 'is-inactive': false });
      const railHeight = Math.max(24, clientHeight - 4);
      const thumbHeight = Math.max(24, Math.round((clientHeight / scrollHeight) * railHeight));
      const maxThumbTop = Math.max(0, railHeight - thumbHeight);
      const ratio = Math.max(0, Math.min(1, scrollTop / overflow));
      const thumbTop = Math.round(ratio * maxThumbTop);

      patchStyleVar(thumbEl, '--thumb-h', `${thumbHeight}px`);
      patchStyleVar(thumbEl, '--thumb-y', `${thumbTop}px`);
    }

    function onContentScroll() {
      syncThumb();
    }

    function onDocMouseMove(e) {
      if (!isDragging) return;
      const clientHeight = Number(contentEl.clientHeight || 0);
      const scrollHeight = Number(contentEl.scrollHeight || 0);
      const overflow = scrollHeight - clientHeight;
      if (overflow <= 1) return;

      const railHeight = Math.max(24, clientHeight - 4);
      const thumbHeight = Math.max(24, Math.round((clientHeight / scrollHeight) * railHeight));
      const maxThumbTop = Math.max(1, railHeight - thumbHeight);

      const deltaY = (e.clientY || 0) - dragStartY;
      const scrollDelta = (deltaY / maxThumbTop) * overflow;
      contentEl.scrollTop = Math.max(0, Math.min(overflow, dragStartScrollTop + scrollDelta));
      syncThumb();
    }

    function onDocMouseUp() {
      if (!isDragging) return;
      isDragging = false;
      patchClasses(railEl, { 'is-dragging': false });
      if (typeof document !== 'undefined') {
        document.removeEventListener('mousemove', onDocMouseMove);
        document.removeEventListener('mouseup', onDocMouseUp);
      }
    }

    thumbEl.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      isDragging = true;
      dragStartY = e.clientY || 0;
      dragStartScrollTop = Number(contentEl.scrollTop || 0);
      patchClasses(railEl, { 'is-dragging': true });
      if (typeof document !== 'undefined') {
        document.addEventListener('mousemove', onDocMouseMove);
        document.addEventListener('mouseup', onDocMouseUp);
      }
    });

    railEl.addEventListener('mousedown', (e) => {
      if (e.target === thumbEl) return;
      e.preventDefault();
      const rect = railEl.getBoundingClientRect ? railEl.getBoundingClientRect() : null;
      if (!rect || rect.height <= 0) return;
      const clickOffset = (e.clientY || 0) - rect.top;
      const ratio = Math.max(0, Math.min(1, clickOffset / rect.height));
      const overflow = Math.max(0, (contentEl.scrollHeight || 0) - (contentEl.clientHeight || 0));
      contentEl.scrollTop = Math.round(ratio * overflow);
      syncThumb();
    });

    contentEl.addEventListener('scroll', onContentScroll);
    hostEl.addEventListener('mouseenter', syncThumb);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => syncThumb());
      resizeObserver.observe(hostEl);
      resizeObserver.observe(contentEl);
    }

    syncThumb();

    onCleanup(() => {
      onDocMouseUp();
      contentEl.removeEventListener('scroll', onContentScroll);
      hostEl.removeEventListener('mouseenter', syncThumb);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    });

    let pendingSync = false;
    function scheduleSyncThumb() {
      if (typeof queueMicrotask === 'function') {
        if (pendingSync) return;
        pendingSync = true;
        queueMicrotask(() => {
          pendingSync = false;
          syncThumb();
        });
      } else {
        syncThumb();
      }
    }

    return {
      el: hostEl,
      refs: { contentEl, railEl, thumbEl },
      onPropsChange: scheduleSyncThumb,
      methods: {
        refresh() {
          scheduleSyncThumb();
        },
      },
    };
  },
});

// --- src/components/ui/SegmentedControl.js ---
/**
 * @fileoverview Micro-bezel (2px radius) SegmentedControl switcher
 * for time-range filtering, context limit selection, and sub-table switching.
 */


const SegmentedControl = defineComponent({
  name: 'SegmentedControl',
  setup({ getProps, setProps, emit }) {
    const rootEl = h('div', {
      className: 'segmented',
      role: 'group',
      'aria-label': getProps().ariaLabel || 'Segmented switcher',
    });

    function syncSegments() {
      const { options = [], modelValue } = getProps();
      patchKeyedList(rootEl, options, {
        keyFn: (opt) => opt.value,
        sigFn: (opt) => `${opt.value}::${opt.label}::${opt.value === modelValue}`,
        createRow: (opt) => {
          const btn = h('button', {
            type: 'button',
            className: 'seg-btn',
            onClick: (e) => {
              e.stopPropagation();
              if (getProps().modelValue !== opt.value) {
                setProps({ modelValue: opt.value });
                emit('update:modelValue', opt.value);
              }
            },
          });
          return { el: btn, refs: {} };
        },
        updateRow: (_refs, opt, _idx, el) => {
          const active = opt.value === modelValue;
          patchText(el, opt.label);
          patchClasses(el, { 'is-active': active });
          patchAttr(el, 'aria-pressed', active ? 'true' : 'false');
          patchAttr(el, 'data-seg-value', opt.value);
        },
      });
    }

    syncSegments();

    return {
      el: rootEl,
      refs: {},
      onPropsChange: syncSegments,
      getValue: () => getProps().modelValue,
    };
  },
});

// --- src/components/ui/ContextSegmentMeter.js ---
/**
 * @fileoverview 10-channel segmented context window progress bar updated via
 * CSS custom variables against the current model's automatic compaction baseline,
 * dynamically ordered from largest to smallest segment.
 */


const SEGMENT_DEFS = [
  { key: 'assistant', cls: 'seg-assistant', getVal: (c) => Number(c.assistantTokens || 0) },
  { key: 'toolResults', cls: 'seg-tool-results', getVal: (c) => Number(c.toolResultsTokens || 0) },
  {
    key: 'userInput',
    cls: 'seg-user-input',
    getVal: (c) => Number(c.userInputTokens ?? c.messagesTokens ?? 0),
  },
  { key: 'subagent', cls: 'seg-subagent-msg', getVal: (c) => Number(c.subagentTokens || 0) },
  { key: 'checkpoint', cls: 'seg-checkpoint', getVal: (c) => Number(c.checkpointTokens || 0) },
  { key: 'systemPrompt', cls: 'seg-system-prompt', getVal: (c) => Number(c.systemPromptTokens || 0) },
  { key: 'systemTools', cls: 'seg-system-tools', getVal: (c) => Number(c.systemToolsTokens || 0) },
  { key: 'mcpTools', cls: 'seg-mcp-tools', getVal: (c) => Number(c.mcpToolsTokens || 0) },
  { key: 'skills', cls: 'seg-skills', getVal: (c) => Number(c.skillsTokens || 0) },
  { key: 'userRules', cls: 'seg-user-rules', getVal: (c) => Number(c.userRulesTokens || 0) },
];

const ContextSegmentMeter = defineComponent({
  name: 'ContextSegmentMeter',
  setup({ getProps }) {
    // 10 appendChild DOM CSS transition
    const slotEls = SEGMENT_DEFS.map((def) =>
      h('div', { className: `progress-seg ${def.cls}` })
    );

    const trackEl = h(
      'div',
      {
        className: 'progress-track',
        role: 'progressbar',
        'aria-valuemin': '0',
        'aria-valuemax': '100',
      },
      slotEls
    );

    let lastOrderSig = '';

    function syncMeter() {
      const ctx = getProps().context || {};
      const limit = Math.max(1, Number(ctx.compactionLimitTokens || ctx.limitTokens || 256000));
      const scored = SEGMENT_DEFS.map((def, defaultOrder) => {
        const val = def.getVal(ctx);
        const pct = Math.min(100, (val / limit) * 100);
        return { def, defaultOrder, val, pct };
      });

      scored.sort((a, b) => b.val - a.val || a.defaultOrder - b.defaultOrder);
      // 0.05s
      const activeOrderSig = scored
        .filter((x) => x.val > 0)
        .map((x) => x.def.key)
        .join(',');
      const orderChanged = Boolean(lastOrderSig && activeOrderSig && activeOrderSig !== lastOrderSig);
      if (activeOrderSig) {
        lastOrderSig = activeOrderSig;
      }

      patchClasses(trackEl, { 'is-reordering': orderChanged });

      for (let i = 0; i < slotEls.length; i++) {
        const slotEl = slotEls[i];
        const item = scored[i];
        patchAttr(slotEl, 'class', `progress-seg ${item.def.cls}`);
        patchStyleVar(slotEl, '--seg-w', `${item.pct.toFixed(2)}%`);
      }

      patchAttr(trackEl, 'aria-valuenow', Math.round(ctx.compactionUsedPct ?? ctx.usedPct ?? 0));
    }

    syncMeter();

    return {
      el: trackEl,
      refs: { segments: slotEls },
      onPropsChange: syncMeter,
    };
  },
});

// --- src/components/ui/FourSegmentBar.js ---
/**
 * @fileoverview 4 Token (FourSegmentBar).
 * 
 * (Input) (Cached) (Output) (Thinking) Token 
 */


/**
 * 4 
 * `--seg-w` CSS 
 *
 * @returns {{
 * el: HTMLElement,
 * update: (metrics: {
 * inputTokens?: number,
 * cacheReadTokens?: number,
 * responseTokens?: number,
 * thinkingTokens?: number
 * }) => void
 * }} 
 */
function createFourSegmentBar() {
  const segInput = h('div', { className: 'progress-seg seg-input' });
  const segCached = h('div', { className: 'progress-seg seg-cached' });
  const segOutput = h('div', { className: 'progress-seg seg-output' });
  const segThinking = h('div', { className: 'progress-seg seg-thinking' });
  const el = h('div', { className: 'progress-track cons-seg-bar' }, [
    segInput,
    segCached,
    segOutput,
    segThinking,
  ]);

  /**
 * Token 
 */
  function update({ inputTokens = 0, cacheReadTokens = 0, responseTokens = 0, thinkingTokens = 0 }) {
    const total = Math.max(1, inputTokens + cacheReadTokens + responseTokens + thinkingTokens);
    patchStyleVar(segInput, '--seg-w', `${((inputTokens / total) * 100).toFixed(2)}%`);
    patchStyleVar(segCached, '--seg-w', `${((cacheReadTokens / total) * 100).toFixed(2)}%`);
    patchStyleVar(segOutput, '--seg-w', `${((responseTokens / total) * 100).toFixed(2)}%`);
    patchStyleVar(segThinking, '--seg-w', `${((thinkingTokens / total) * 100).toFixed(2)}%`);
  }

  return { el, update };
}

// --- src/components/charts/TrendAreaChart.js ---
/**
 * @fileoverview (TrendAreaChart).
 * 
 * 1. <= 90 
 * 2. > 90 GitHub 7 × 5 
 * 3. / Token 
 */


const TREND_MONTH_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const TREND_MONTH_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getTrendCopy() {
  if (isThaiLocale()) {
    return {
      weekdays: ['จ', '', 'พ', '', 'ศ', '', 'อา'],
      gridAria: 'Heatmap การใช้งานรายวัน',
      less: 'น้อย',
      more: 'มาก',
      callsSuffix: ' ครั้ง',
      inLbl: 'In',
      cacheLbl: 'Cache',
      outLbl: 'Out',
      activeLbl: 'ใช้งาน',
      daysUnit: 'วัน',
      peakLbl: 'สูงสุด',
      formatMonth: (m, year, showYear) => {
        const name = TREND_MONTH_TH[m - 1] || String(m);
        return showYear ? `${name} ${String(year).slice(-2)}` : name;
      },
    };
  }
  if (isEnglishLocale()) {
    return {
      weekdays: ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'],
      gridAria: 'Daily usage heatmap',
      less: 'Less',
      more: 'More',
      callsSuffix: ' calls',
      inLbl: 'In',
      cacheLbl: 'Cache',
      outLbl: 'Out',
      activeLbl: 'Active',
      daysUnit: 'd',
      peakLbl: 'Peak',
      formatMonth: (m, year, showYear) => {
        const name = TREND_MONTH_EN[m - 1] || String(m);
        return showYear ? `${name} '${String(year).slice(-2)}` : name;
      },
    };
  }
  return {
    weekdays: ['Mo', '', 'We', '', 'Fr', '', 'Su'],
    gridAria: 'Daily usage activity heatmap',
    less: 'Less',
    more: 'More',
    callsSuffix: ' calls',
    inLbl: 'In',
    cacheLbl: 'Cache',
    outLbl: 'Out',
    activeLbl: 'Active',
    daysUnit: 'days',
    peakLbl: 'Peak',
    formatMonth: (m, year, showYear) => {
      const name = TREND_MONTH_EN[m - 1] || String(m);
      return showYear ? `${name} '${String(year).slice(-2)}` : name;
    },
  };
}

/** > 90 GitHub */
const HEATMAP_DAYS_THRESHOLD = 90;

let chartUidCounter = 0;

function safeSlotTokens(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * SVG (`M ... C ...`) 
 * X `0.42` Y 
 * (Overshoot) 
 *
 * @param {Array<{ x: number, y: number }>} points SVG >= 2 
 * @returns {string} SVG `<path>` `d` 
 */
function buildSmoothSplinePath(points) {
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpx1 = p0.x + (p1.x - p0.x) * 0.42;
    const cpx2 = p1.x - (p1.x - p0.x) * 0.42;
    d += ` C ${cpx1.toFixed(1)} ${p0.y.toFixed(1)}, ${cpx2.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

/**
 * X 
 *
 * @param {Array<{ label?: string }>} slots
 * @returns {number[]}
 */
function computeTickIndices(slots) {
  const n = slots.length;
  if (n <= 1) return [0];
  if (n <= 8) {
    return Array.from({ length: n }, (_, i) => i);
  }
  const sampleLabel = String(slots[Math.floor(n / 2)]?.label || slots[0]?.label || '');
  const maxTicks = sampleLabel.length > 6 ? 5 : 6;
  const set = new Set();
  for (let k = 0; k < maxTicks; k++) {
    const idx = Math.round((k / (maxTicks - 1)) * (n - 1));
    set.add(idx);
  }
  return Array.from(set).sort((a, b) => a - b);
}

/**
 * 5 0 ~ 4 
 *
 * @param {number[]} nonZeroValues Token 
 * @param {number} maxTokens
 * @returns {{ q1: number, q2: number, q3: number, maxTokens: number, count: number }}
 */
function computeHeatmapThresholds(nonZeroValues, maxTokens) {
  const n = nonZeroValues.length;
  if (n === 0 || maxTokens <= 0) {
    return { q1: 0, q2: 0, q3: 0, maxTokens: 0, count: 0 };
  }
  if (n < 4) {
    return {
      q1: maxTokens * 0.25,
      q2: maxTokens * 0.5,
      q3: maxTokens * 0.75,
      maxTokens,
      count: n,
    };
  }
  return {
    q1: nonZeroValues[Math.floor((n - 1) * 0.25)],
    q2: nonZeroValues[Math.floor((n - 1) * 0.5)],
    q3: nonZeroValues[Math.floor((n - 1) * 0.75)],
    maxTokens,
    count: n,
  };
}

function resolveHeatmapLevel(tokens, thresholds) {
  if (tokens <= 0 || thresholds.maxTokens <= 0) return 0;
  if (tokens >= thresholds.maxTokens || tokens > thresholds.q3) return 4;
  if (tokens > thresholds.q2) return 3;
  if (tokens > thresholds.q1) return 2;
  return 1;
}

/**
 * `startMs` `label` 
 *
 * @param {object} slot
 * @returns {{ year: number, month: number, day: number }}
 */
function parseSlotCalendarParts(slot) {
  const sMs = Number(slot?.startMs);
  if (Number.isFinite(sMs) && sMs > 0) {
    const d = new Date(sMs);
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
  }
  const m = String(slot?.label || '').match(/^(\d{1,2})\/(\d{1,2})$/);
  if (m) {
    return { year: new Date().getFullYear(), month: Number(m[1]), day: Number(m[2]) };
  }
  return { year: new Date().getFullYear(), month: 0, day: 0 };
}

/**
 * 
 *
 * @param {Array<object>} slots
 * @param {number} firstDow 0 = .. 6 = 
 * @param {number} totalWeeks 
 * @returns {Array<{ col: number, text: string }>}
 */
function buildHeatmapMonthTicks(slots, firstDow, totalWeeks) {
  if (!slots.length || totalWeeks <= 0) return [];
  const firstParts = parseSlotCalendarParts(slots[0]);
  const lastParts = parseSlotCalendarParts(slots[slots.length - 1]);
  const crossYear = firstParts.year !== lastParts.year;

  const candidates = [];
  let prevMonthKey = '';

  for (let col = 0; col < totalWeeks; col++) {
    let chosenParts = null;
    for (let row = 0; row < 7; row++) {
      const idx = col * 7 + row - firstDow;
      if (idx < 0 || idx >= slots.length) continue;
      const parts = parseSlotCalendarParts(slots[idx]);
      if (!parts.month) continue;
      const mKey = `${parts.year}-${parts.month}`;
      if (col === 0 && !chosenParts) {
        chosenParts = parts;
        prevMonthKey = mKey;
        break;
      }
      if (mKey !== prevMonthKey) {
        chosenParts = parts;
        prevMonthKey = mKey;
        break;
      }
    }
    if (chosenParts && chosenParts.month > 0) {
      candidates.push({ col, year: chosenParts.year, month: chosenParts.month });
    }
  }

  const baseMinGap = totalWeeks > 40 ? 4 : 3;
  if (
    candidates.length >= 2 &&
    candidates[0].col === 0 &&
    candidates[1].col - candidates[0].col < baseMinGap
  ) {
    candidates.shift();
  }

  const ticks = [];
  let nextAllowedCol = 0;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    if (totalWeeks > 16 && c.col >= totalWeeks - 1) continue;
    if (ticks.length > 0 && c.col < nextAllowedCol) continue;
    const showYear = crossYear && (c.month === 1 || ticks.length === 0);
    const text = getTrendCopy().formatMonth(c.month, c.year, showYear);
    ticks.push({ col: c.col, text });
    nextAllowedCol = c.col + (showYear ? baseMinGap + 1 : baseMinGap);
  }
  return ticks;
}

/**
 * <=90 SVG >90 GitHub 
 *
 * @returns {{
 * el: HTMLElement,
 * update: (series?: Array<object>) => void
 * }}
 */
function createTrendAreaChart() {
  const DEFAULT_VIEW_W = 460;
  const VIEW_H = 120;
  const TOP_Y = 24;
  const BOTTOM_Y = 102;
  const SPAN_Y = BOTTOM_Y - TOP_Y;

  let viewW = DEFAULT_VIEW_W;

  function resolvePlotBounds(w) {
    const leftX = 1;
    const rightX = Math.max(leftX + 20, w - 1);
    return { leftX, rightX, spanX: rightX - leftX };
  }

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
  svg.setAttribute('class', 'trend-svg');
  svg.setAttribute('aria-hidden', 'true');

  // ID SVG url(#...)
  const gradId = `trend-area-grad-${++chartUidCounter}`;
  const defs = document.createElementNS(SVG_NS, 'defs');
  const grad = document.createElementNS(SVG_NS, 'linearGradient');
  grad.setAttribute('id', gradId);
  grad.setAttribute('x1', '0');
  grad.setAttribute('y1', '0');
  grad.setAttribute('x2', '0');
  grad.setAttribute('y2', '1');

  const stop1 = document.createElementNS(SVG_NS, 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', 'var(--ctx-cached)');
  stop1.setAttribute('stop-opacity', '0.34');

  const stop2 = document.createElementNS(SVG_NS, 'stop');
  stop2.setAttribute('offset', '100%');
  stop2.setAttribute('stop-color', 'var(--ctx-cached)');
  stop2.setAttribute('stop-opacity', '0.0');

  grad.appendChild(stop1);
  grad.appendChild(stop2);
  defs.appendChild(grad);
  svg.appendChild(defs);

  // 0..viewW
  const hGridGroup = document.createElementNS(SVG_NS, 'g');
  hGridGroup.setAttribute('class', 'trend-grid');
  const hGridLines = [];
  for (const y of [TOP_Y, Math.round((TOP_Y + BOTTOM_Y) / 2), BOTTOM_Y]) {
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', '0');
    line.setAttribute('y1', String(y));
    line.setAttribute('x2', String(viewW));
    line.setAttribute('y2', String(y));
    hGridGroup.appendChild(line);
    hGridLines.push(line);
  }
  svg.appendChild(hGridGroup);

  const vGridGroup = document.createElementNS(SVG_NS, 'g');
  vGridGroup.setAttribute('class', 'trend-grid trend-v-grid');
  svg.appendChild(vGridGroup);

  const areaPath = document.createElementNS(SVG_NS, 'path');
  areaPath.setAttribute('fill', `url(#${gradId})`);
  svg.appendChild(areaPath);

  const linePath = document.createElementNS(SVG_NS, 'path');
  linePath.setAttribute('class', 'trend-line');
  linePath.setAttribute('fill', 'none');
  svg.appendChild(linePath);

  const dotsGroup = document.createElementNS(SVG_NS, 'g');
  dotsGroup.setAttribute('class', 'trend-dots-group');
  svg.appendChild(dotsGroup);

  const peakDot = document.createElementNS(SVG_NS, 'circle');
  peakDot.setAttribute('r', '3');
  peakDot.setAttribute('class', 'trend-peak-dot');
  svg.appendChild(peakDot);

  
  const hoverLine = document.createElementNS(SVG_NS, 'line');
  hoverLine.setAttribute('class', 'trend-hover-line');
  hoverLine.setAttribute('y1', '12');
  hoverLine.setAttribute('y2', String(BOTTOM_Y));
  hoverLine.setAttribute('hidden', 'true');
  svg.appendChild(hoverLine);

  const hoverDot = document.createElementNS(SVG_NS, 'circle');
  hoverDot.setAttribute('r', '3.2');
  hoverDot.setAttribute('class', 'trend-hover-dot');
  hoverDot.setAttribute('hidden', 'true');
  svg.appendChild(hoverDot);

  const peakPill = h('span', { className: 'trend-peak-pill text-mono', text: '0' });

  
  const tipTimeEl = h('span', { className: 'trend-tip-time text-mono' });
  const tipCallsEl = h('span', { className: 'trend-tip-calls text-mono' });
  const tipTokensEl = h('strong', { className: 'trend-tip-tokens text-mono' });
  const tipCostEl = h('span', { className: 'trend-tip-cost text-mono' });
  const tipSubEl = h('div', { className: 'trend-tip-sub text-mono', hidden: true });

  const tooltipEl = h(
    'div',
    { className: 'trend-tooltip', hidden: true },
    [
      h('div', { className: 'trend-tip-head' }, [tipTimeEl, tipCallsEl]),
      h('div', { className: 'trend-tip-main' }, [tipTokensEl, tipCostEl]),
      tipSubEl,
    ]
  );

  
  const xAxisEl = h('div', { className: 'trend-x-axis' });
  const plotStage = h('div', { className: 'trend-plot-stage' }, [peakPill, svg]);

  // GitHub > 90
  const initTrendCopy = getTrendCopy();
  const hmWeekdaySpans = initTrendCopy.weekdays.map((txt) =>
    h('span', { className: 'trend-hm-wday', text: txt })
  );
  const hmWeekdaysEl = h('div', { className: 'trend-hm-weekdays', 'aria-hidden': 'true' }, [
    h('span', { className: 'trend-hm-month-spacer' }),
    ...hmWeekdaySpans,
  ]);
  const hmMonthsEl = h('div', { className: 'trend-hm-months' });
  const hmGridEl = h('div', { className: 'trend-hm-grid', role: 'grid', 'aria-label': initTrendCopy.gridAria });
  const hmTrackEl = h('div', { className: 'trend-hm-track' }, [hmMonthsEl, hmGridEl]);
  const hmScrollEl = h('div', { className: 'trend-hm-scroll' }, [hmTrackEl]);
  const hmBodyEl = h('div', { className: 'trend-heatmap-body' }, [hmWeekdaysEl, hmScrollEl]);

  const hmSummaryEl = h('span', { className: 'trend-hm-summary text-mono', text: '' });
  const hmLessEl = h('span', { text: initTrendCopy.less });
  const hmMoreEl = h('span', { text: initTrendCopy.more });
  const hmLegendEl = h('span', { className: 'trend-hm-legend', 'aria-hidden': 'true' }, [
    hmLessEl,
    h('span', { className: 'trend-hm-swatch lv-0' }),
    h('span', { className: 'trend-hm-swatch lv-1' }),
    h('span', { className: 'trend-hm-swatch lv-2' }),
    h('span', { className: 'trend-hm-swatch lv-3' }),
    h('span', { className: 'trend-hm-swatch lv-4' }),
    hmMoreEl,
  ]);
  const hmFooterEl = h('div', { className: 'trend-hm-footer' }, [hmSummaryEl, hmLegendEl]);
  const heatmapStage = h('div', { className: 'trend-heatmap-stage', hidden: true }, [
    hmBodyEl,
    hmFooterEl,
  ]);

  const chartWrap = h('div', { className: 'trend-chart-wrap' }, [
    plotStage,
    xAxisEl,
    heatmapStage,
    tooltipEl,
  ]);

  let currentSlots = [];
  let currentPts = [];
  let currentIsHeatmap = false;
  let currentHeatmapWeeks = 0;
  let currentCellEls = [];
  let tickElsByIdx = new Map();
  let hoveredIdx = -1;
  let hoveredCellEl = null;
  let lastRenderSig = '';

  function populateTooltipContent(slot) {
    const tc = getTrendCopy();
    patchText(tipTimeEl, slot.fullLabel || slot.label || '--');
    patchText(tipCallsEl, `${Math.max(0, Math.floor(Number(slot.calls) || 0))}${tc.callsSuffix}`);
    const slotTok = safeSlotTokens(slot.tokens);
    patchText(tipTokensEl, `${formatTokensPrecise(slotTok)} tok`);
    const slotCost = Number.isFinite(Number(slot.costUsd)) ? Math.max(0, Number(slot.costUsd)) : 0;
    patchText(
      tipCostEl,
      formatUsd(slotCost, {
        precise: slotCost > 0 && slotCost < 0.1,
      })
    );

    const hasSubBreakdown =
      slotTok > 0 &&
      (slot.inputTokens !== undefined ||
        slot.cacheReadTokens !== undefined ||
        slot.outputTokens !== undefined);
    patchAttr(tipSubEl, 'hidden', !hasSubBreakdown);
    if (hasSubBreakdown) {
      patchText(
        tipSubEl,
        `${tc.inLbl} ${formatTokensPrecise(safeSlotTokens(slot.inputTokens))} · ${tc.cacheLbl} ${formatTokensPrecise(safeSlotTokens(slot.cacheReadTokens))} · ${tc.outLbl} ${formatTokensPrecise(safeSlotTokens(slot.outputTokens))}`
      );
    }
  }

  function showLineHoverAtIndex(idx) {
    if (currentIsHeatmap || idx < 0 || idx >= currentSlots.length || !currentPts[idx]) {
      clearHover();
      return;
    }
    hoveredIdx = idx;
    const slot = currentSlots[idx];
    const pt = currentPts[idx];

    patchAttr(hoverLine, 'hidden', false);
    patchAttr(hoverLine, 'x1', pt.x.toFixed(1));
    patchAttr(hoverLine, 'x2', pt.x.toFixed(1));

    patchAttr(hoverDot, 'hidden', false);
    patchAttr(hoverDot, 'cx', pt.x.toFixed(1));
    patchAttr(hoverDot, 'cy', pt.y.toFixed(1));

    patchAttr(peakPill, 'hidden', true);
    patchClasses(tooltipEl, { 'is-hm-bottom': false, 'is-hm-top': false });
    patchAttr(tooltipEl, 'hidden', false);
    populateTooltipContent(slot);

    const rawPct = (pt.x / viewW) * 100;
    const clampedPct = Math.max(1, Math.min(99, rawPct));
    patchStyleVar(tooltipEl, '--tip-x', `${clampedPct.toFixed(1)}%`);
    patchStyleVar(tooltipEl, '--tip-shift', `-${clampedPct.toFixed(1)}%`);

    for (const [tIdx, el] of tickElsByIdx.entries()) {
      patchClasses(el, { 'is-hovered': tIdx === idx });
    }
  }

  function showHeatmapHoverAtIndex(idx, cellEl) {
    if (!currentIsHeatmap || idx < 0 || idx >= currentSlots.length) {
      clearHover();
      return;
    }
    const targetCell = cellEl || currentCellEls[idx] || null;
    if (!targetCell) {
      clearHover();
      return;
    }
    hoveredIdx = idx;
    if (hoveredCellEl && hoveredCellEl !== targetCell) {
      patchClasses(hoveredCellEl, { 'is-hovered': false });
    }
    hoveredCellEl = targetCell;
    patchClasses(targetCell, { 'is-hovered': true });

    const slot = currentSlots[idx];
    const row = Number(targetCell.getAttribute('data-hm-row') || 0);
    const col = Number(targetCell.getAttribute('data-hm-col') || 0);

    // ~ ~
    patchClasses(tooltipEl, {
      'is-hm-bottom': row <= 3,
      'is-hm-top': row > 3,
    });
    patchAttr(tooltipEl, 'hidden', false);
    populateTooltipContent(slot);

    const wrapRect = chartWrap.getBoundingClientRect();
    const cellRect = targetCell.getBoundingClientRect();
    let rawPct = 50;
    if (
      wrapRect &&
      wrapRect.width > 0 &&
      cellRect &&
      cellRect.width > 0 &&
      cellRect.width < wrapRect.width
    ) {
      rawPct = ((cellRect.left + cellRect.width / 2 - wrapRect.left) / wrapRect.width) * 100;
    } else if (currentHeatmapWeeks > 0) {
      rawPct = ((col + 0.5) / currentHeatmapWeeks) * 100;
    }
    const clampedPct = Math.max(1, Math.min(99, rawPct));
    patchStyleVar(tooltipEl, '--tip-x', `${clampedPct.toFixed(1)}%`);
    patchStyleVar(tooltipEl, '--tip-shift', `-${clampedPct.toFixed(1)}%`);
  }

  function clearHover() {
    hoveredIdx = -1;
    patchAttr(hoverLine, 'hidden', true);
    patchAttr(hoverDot, 'hidden', true);
    patchAttr(tooltipEl, 'hidden', true);
    patchClasses(tooltipEl, { 'is-hm-bottom': false, 'is-hm-top': false });
    if (!currentIsHeatmap) {
      patchAttr(peakPill, 'hidden', false);
    }
    if (hoveredCellEl) {
      patchClasses(hoveredCellEl, { 'is-hovered': false });
      hoveredCellEl = null;
    }
    for (const el of tickElsByIdx.values()) {
      patchClasses(el, { 'is-hovered': false });
    }
  }

  function syncViewWidth() {
    const measured = Math.round(
      plotStage.clientWidth ||
        svg.clientWidth ||
        plotStage.getBoundingClientRect?.()?.width ||
        0
    );
    if (measured >= 160 && measured !== viewW) {
      viewW = measured;
      svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
      for (const line of hGridLines) {
        line.setAttribute('x1', '0');
        line.setAttribute('x2', String(viewW));
      }
      return true;
    }
    return false;
  }

  function handlePointerMove(e) {
    if (currentIsHeatmap || !currentSlots.length) return;
    const rect = svg.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * viewW;
    const { leftX, spanX } = resolvePlotBounds(viewW);
    const ratio = (relX - leftX) / Math.max(1, spanX);
    const idx = Math.max(
      0,
      Math.min(currentSlots.length - 1, Math.round(ratio * (currentSlots.length - 1)))
    );
    showLineHoverAtIndex(idx);
  }

  function findHeatmapCellFromEvent(e) {
    let cur = e?.target || null;
    while (cur && cur !== hmGridEl) {
      const idxAttr = cur.getAttribute?.('data-slot-idx');
      if (idxAttr !== null && idxAttr !== undefined && idxAttr !== '') {
        return { idx: Number(idxAttr), cellEl: cur };
      }
      cur = cur.parentNode || null;
    }
    return null;
  }

  function handleHeatmapPointer(e) {
    if (!currentIsHeatmap || !currentSlots.length) return;
    const hit = findHeatmapCellFromEvent(e);
    if (!hit || !Number.isFinite(hit.idx)) {
      clearHover();
      return;
    }
    if (hit.idx !== hoveredIdx || hit.cellEl !== hoveredCellEl) {
      showHeatmapHoverAtIndex(hit.idx, hit.cellEl);
    }
  }

  function handleHeatmapWheel(e) {
    if (!currentIsHeatmap) return;
    const maxScrollLeft = (hmScrollEl.scrollWidth || 0) - (hmScrollEl.clientWidth || 0);
    if (maxScrollLeft <= 2) return;
    const dy = Number(e.deltaY || 0);
    const dx = Number(e.deltaX || 0);
    if (Math.abs(dy) > Math.abs(dx) && dy !== 0) {
      const prev = hmScrollEl.scrollLeft || 0;
      const next = Math.max(0, Math.min(maxScrollLeft, prev + dy));
      if (next !== prev) {
        hmScrollEl.scrollLeft = next;
        e.preventDefault?.();
      }
    }
  }

  plotStage.addEventListener('mousemove', handlePointerMove);
  plotStage.addEventListener('mouseleave', clearHover);

  hmGridEl.addEventListener('mouseover', handleHeatmapPointer);
  hmGridEl.addEventListener('mousemove', handleHeatmapPointer);
  hmGridEl.addEventListener('click', handleHeatmapPointer);
  hmGridEl.addEventListener('mouseleave', clearHover);
  hmScrollEl.addEventListener('wheel', handleHeatmapWheel);

  let resizeObs = null;
  let onWinResize = null;
  if (typeof ResizeObserver === 'function') {
    resizeObs = new ResizeObserver(() => {
      if (!currentIsHeatmap && syncViewWidth() && currentSlots.length > 0) {
        lastRenderSig = '';
        update(currentSlots);
      }
    });
    resizeObs.observe(plotStage);
  } else if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    onWinResize = () => {
      if (!currentIsHeatmap && syncViewWidth() && currentSlots.length > 0) {
        lastRenderSig = '';
        update(currentSlots);
      }
    };
    window.addEventListener('resize', onWinResize);
  }

  function destroy() {
    resizeObs?.disconnect();
    resizeObs = null;
    if (onWinResize && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('resize', onWinResize);
      onWinResize = null;
    }
  }

  /**
 * <=90 / GitHub >90 
 */
  function update(series = []) {
    const slots =
      Array.isArray(series) && series.length >= 1
        ? series
        : [
            { label: '00:00', fullLabel: '00:00 - 01:00', tokens: 0, calls: 0, costUsd: 0 },
            { label: '06:00', fullLabel: '06:00 - 07:00', tokens: 0, calls: 0, costUsd: 0 },
            { label: '12:00', fullLabel: '12:00 - 13:00', tokens: 0, calls: 0, costUsd: 0 },
            { label: '18:00', fullLabel: '18:00 - 19:00', tokens: 0, calls: 0, costUsd: 0 },
          ];
    currentSlots = slots;

    const isHourly =
      slots[0]?.granularity === 'hour' || String(slots[0]?.label || '').includes(':');
    const useHeatmap = !isHourly && slots.length > HEATMAP_DAYS_THRESHOLD;
    const modeChanged = useHeatmap !== currentIsHeatmap;
    currentIsHeatmap = useHeatmap;

    if (modeChanged) {
      clearHover();
    }
    patchClasses(chartWrap, { 'is-heatmap': useHeatmap });
    patchAttr(plotStage, 'hidden', useHeatmap);
    patchAttr(xAxisEl, 'hidden', useHeatmap);
    patchAttr(heatmapStage, 'hidden', !useHeatmap);

    if (!useHeatmap) {
      syncViewWidth();
    }

    let maxTokens = 0;
    let peakIdx = 0;
    let activeDays = 0;
    const nonZeroVals = [];

    for (let i = 0; i < slots.length; i++) {
      const t = safeSlotTokens(slots[i]?.tokens);
      if (t > 0) {
        activeDays++;
        nonZeroVals.push(t);
      }
      if (t >= maxTokens) {
        maxTokens = t;
        peakIdx = i;
      }
    }

    const tc = getTrendCopy();
    const sig =
      `${getEffectiveLocale()}|${useHeatmap ? 'hm' : `line:${viewW}`}|` +
      slots
        .map(
          (s) =>
            `${s?.startMs || ''}:${s?.label || ''}:${s?.fullLabel || ''}:${safeSlotTokens(s?.tokens)}:${Number(s?.costUsd || 0)}:${Number(s?.calls || 0)}`
        )
        .join('|');

    if (useHeatmap) {
      tc.weekdays.forEach((txt, idx) => {
        if (hmWeekdaySpans[idx]) patchText(hmWeekdaySpans[idx], txt);
      });
      patchAttr(hmGridEl, 'aria-label', tc.gridAria);
      patchText(hmLessEl, tc.less);
      patchText(hmMoreEl, tc.more);
      currentPts = [];
      if (sig !== lastRenderSig) {
        lastRenderSig = sig;
        nonZeroVals.sort((a, b) => a - b);
        const thresholds = computeHeatmapThresholds(nonZeroVals, maxTokens);

        const firstStartMs = Number(slots[0]?.startMs);
        const firstDow =
          Number.isFinite(firstStartMs) && firstStartMs > 0
            ? (new Date(firstStartMs).getDay() + 6) % 7
            : 0;
        const totalCells = firstDow + slots.length;
        const totalWeeks = Math.max(1, Math.ceil(totalCells / 7));
        currentHeatmapWeeks = totalWeeks;

        patchStyleVar(hmBodyEl, '--hm-weeks', String(totalWeeks));
        patchStyleVar(hmBodyEl, '--hm-gap', totalWeeks > 42 ? '1.5px' : '2px');

        
        while (hmMonthsEl.firstChild) hmMonthsEl.removeChild(hmMonthsEl.firstChild);
        const monthTicks = buildHeatmapMonthTicks(slots, firstDow, totalWeeks);
        for (const mt of monthTicks) {
          const mEl = h('span', { className: 'trend-hm-month text-mono', text: mt.text });
          patchStyleVar(mEl, '--hm-col', String(mt.col));
          hmMonthsEl.appendChild(mEl);
        }

        // 7 × N
        while (hmGridEl.firstChild) hmGridEl.removeChild(hmGridEl.firstChild);
        hoveredCellEl = null;
        currentCellEls = new Array(slots.length);

        for (let pad = 0; pad < firstDow; pad++) {
          hmGridEl.appendChild(
            h('span', { className: 'trend-hm-cell is-pad', 'aria-hidden': 'true' })
          );
        }

        for (let i = 0; i < slots.length; i++) {
          const slot = slots[i];
          const tok = safeSlotTokens(slot?.tokens);
          const lv = resolveHeatmapLevel(tok, thresholds);
          const gridPos = firstDow + i;
          const col = Math.floor(gridPos / 7);
          const row = gridPos % 7;
          const cellEl = h('span', {
            className: `trend-hm-cell lv-${lv}`,
            'data-slot-idx': String(i),
            'data-hm-col': String(col),
            'data-hm-row': String(row),
            role: 'gridcell',
          });
          hmGridEl.appendChild(cellEl);
          currentCellEls[i] = cellEl;
        }

        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            if (hmScrollEl.scrollWidth > hmScrollEl.clientWidth) {
              hmScrollEl.scrollLeft = hmScrollEl.scrollWidth;
            }
          });
        }
      }

      const peakSlot = slots[peakIdx];
      const summaryText =
        maxTokens > 0 && peakSlot?.label
          ? `${tc.activeLbl} ${activeDays}/${slots.length} ${tc.daysUnit} · ${tc.peakLbl} ${peakSlot.label} · ${formatTokensPrecise(maxTokens)}`
          : `${tc.activeLbl} 0/${slots.length} ${tc.daysUnit}`;
      patchText(hmSummaryEl, summaryText);

      if (hoveredIdx >= slots.length) {
        clearHover();
      } else if (hoveredIdx >= 0) {
        showHeatmapHoverAtIndex(hoveredIdx, currentCellEls[hoveredIdx]);
      }
      return;
    }

    // --- <= 90 1:1 ---
    currentCellEls = [];
    const { leftX, rightX, spanX } = resolvePlotBounds(viewW);
    const denom = Math.max(1, maxTokens);
    const isSingle = slots.length === 1;
    const pts = slots.map((s, idx) => {
      const tok = safeSlotTokens(s?.tokens);
      const x = isSingle
        ? (leftX + rightX) / 2
        : leftX + (idx / Math.max(1, slots.length - 1)) * spanX;
      const ratio = maxTokens > 0 ? tok / denom : 0;
      const y = BOTTOM_Y - ratio * SPAN_Y;
      return { x, y, tokens: tok };
    });
    currentPts = pts;

    if (sig !== lastRenderSig) {
      lastRenderSig = sig;
      let lineD;
      let areaD;
      if (isSingle) {
        const yStr = pts[0].y.toFixed(1);
        lineD = `M ${leftX.toFixed(1)} ${yStr} L ${rightX.toFixed(1)} ${yStr}`;
        areaD = `${lineD} L ${rightX.toFixed(1)} ${BOTTOM_Y} L ${leftX.toFixed(1)} ${BOTTOM_Y} Z`;
      } else {
        lineD = buildSmoothSplinePath(pts);
        areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${BOTTOM_Y} L ${pts[0].x.toFixed(1)} ${BOTTOM_Y} Z`;
      }
      patchAttr(linePath, 'd', lineD);
      patchAttr(areaPath, 'd', areaD);

      
      const tickIndices = computeTickIndices(slots);
      while (vGridGroup.firstChild) vGridGroup.removeChild(vGridGroup.firstChild);
      while (xAxisEl.firstChild) xAxisEl.removeChild(xAxisEl.firstChild);
      tickElsByIdx = new Map();

      for (let i = 0; i < tickIndices.length; i++) {
        const tIdx = tickIndices[i];
        const pt = pts[tIdx];
        const slot = slots[tIdx];
        if (!pt || !slot) continue;

        if (i > 0 && i < tickIndices.length - 1) {
          const vLine = document.createElementNS(SVG_NS, 'line');
          vLine.setAttribute('x1', pt.x.toFixed(1));
          vLine.setAttribute('y1', '16');
          vLine.setAttribute('x2', pt.x.toFixed(1));
          vLine.setAttribute('y2', String(BOTTOM_Y));
          vGridGroup.appendChild(vLine);
        }

        const isFirst = !isSingle && i === 0;
        const isLast = !isSingle && i === tickIndices.length - 1;
        const pct = isFirst ? 0 : isLast ? 100 : (pt.x / viewW) * 100;
        const tickEl = h('span', {
          className: `trend-x-tick text-mono${isFirst ? ' is-start' : isLast ? ' is-end' : ''}`,
          text: slot.label || '',
          title: slot.fullLabel || slot.label || '',
        });
        patchStyleVar(tickEl, '--tick-x', `${pct.toFixed(2)}%`);
        tickEl.onclick = () => showLineHoverAtIndex(tIdx);
        xAxisEl.appendChild(tickEl);
        tickElsByIdx.set(tIdx, tickEl);
      }

      // <= 36 /
      while (dotsGroup.firstChild) dotsGroup.removeChild(dotsGroup.firstChild);
      if (pts.length <= 36) {
        for (let i = 0; i < pts.length; i++) {
          if (pts[i].tokens <= 0) continue;
          const dot = document.createElementNS(SVG_NS, 'circle');
          dot.setAttribute('cx', pts[i].x.toFixed(1));
          dot.setAttribute('cy', pts[i].y.toFixed(1));
          dot.setAttribute('r', '2');
          dot.setAttribute('class', 'trend-node-dot');
          dotsGroup.appendChild(dot);
        }
      }
    }

    const peakPt = pts[peakIdx] || { x: viewW / 2, y: BOTTOM_Y };
    patchAttr(peakDot, 'cx', peakPt.x.toFixed(1));
    patchAttr(peakDot, 'cy', peakPt.y.toFixed(1));

    const peakSlot = slots[peakIdx];
    const peakText =
      maxTokens > 0 && peakSlot?.label
        ? `${tc.peakLbl} ${peakSlot.label} · ${formatTokensPrecise(maxTokens)}`
        : formatTokensPrecise(maxTokens);
    patchText(peakPill, peakText);
    const pctLeft = Math.max(12, Math.min(88, (peakPt.x / viewW) * 100));
    patchStyleVar(peakPill, '--peak-x', `${pctLeft.toFixed(1)}%`);

    if (hoveredIdx >= slots.length) {
      clearHover();
    } else if (hoveredIdx >= 0) {
      showLineHoverAtIndex(hoveredIdx);
    }
  }

  return { el: chartWrap, update, destroy };
}

// --- src/components/charts/SessionStepCharts.js ---
/**
 * @fileoverview (SessionStepCharts).
 *
 * 
 * 1. `createSessionLineChart` / / 
 * ` Token` ` ` `TPS` ` ` ` ` 
 * 2. `createModelFitChart` `TPS` ` ` ` ` ` ` LOWESS + OLS 
 * 
 */


let sessionChartUid = 0;

function chartL10n(th, en) {
  return isThaiLocale() ? th : en;
}

const MODEL_COLOR_VARS = Object.freeze([
  'var(--ctx-cached)',
  'var(--ctx-skills)',
  'var(--ctx-user-input)',
  'var(--ctx-checkpoint)',
  'var(--ctx-tool-results)',
  'var(--ctx-subagent-msg)',
]);

function getStepModelGroupKey(step) {
  if (!step || typeof step !== 'object') return 'Unknown Model';
  const rawLabel = String(step.modelLabel || step.label || '')
    .replace(/\s*\[Auto-Compact\]\s*$/iu, '')
    .replace(/\s*\((?:Max|XHigh|High|Medium|Low|Thinking|Extra Low|Tiered)\)\s*$/i, '')
    .trim();
  if (rawLabel) return rawLabel;
  const rawShort = String(step.modelShort || step.shortName || '')
    .replace(/·Compact\s*$/iu, '')
    .trim();
  return rawShort || 'Unknown Model';
}

/**
 * -> 
 *
 * @param {Array<object>} steps
 * @param {boolean} isMergedAllAgents
 * @returns {Array<object>}
 */
function toChronologicalSteps(steps, isMergedAllAgents = false) {
  if (!Array.isArray(steps) || steps.length === 0) return [];
  const copy = steps.slice();
  if (isMergedAllAgents) {
    copy.sort(
      (a, b) =>
        (Number(a?.createdAtMs) || 0) - (Number(b?.createdAtMs) || 0) ||
        (Number(a?.agentIndex) || 0) - (Number(b?.agentIndex) || 0) ||
        (Number(a?.stepIndex) || 0) - (Number(b?.stepIndex) || 0)
    );
    return copy;
  }
  copy.sort(
    (a, b) =>
      (Number(a?.stepIndex) || 0) - (Number(b?.stepIndex) || 0) ||
      (Number(a?.createdAtMs) || 0) - (Number(b?.createdAtMs) || 0)
  );
  return copy;
}

function clampValue(v, minVal = 0, maxVal = Infinity) {
  if (!Number.isFinite(v)) return minVal;
  return Math.max(minVal, Math.min(maxVal, v));
}

/**
 * 95% Student-t t_{0.975, df} 
 *
 * @param {number} df 
 * @returns {number}
 */
function tCritical95(df) {
  if (!Number.isFinite(df) || df <= 1.5) return 3.182;
  if (df <= 2.5) return 3.182 + (2.5 - df) * 0.9;
  if (df <= 3.5) return 2.776 + (3.5 - df) * 0.406;
  if (df <= 4.5) return 2.571 + (4.5 - df) * 0.205;
  if (df <= 6) return 2.447;
  if (df <= 8) return 2.306;
  if (df <= 10) return 2.228;
  if (df <= 15) return 2.131;
  if (df <= 20) return 2.086;
  if (df <= 30) return 2.042;
  if (df <= 60) return 2.0;
  if (df <= 120) return 1.98;
  return 1.96;
}

/**
 * OLS: y = intercept + slope * x 
 *
 * @param {number[]} ys 
 * @param {{ minVal?: number, maxVal?: number, xs?: number[] }} [options]
 * @returns {{ values: number[], slope: number, intercept: number, mean: number, r: number, r2: number }}
 */
function computeLinearFit(ys, { minVal = 0, maxVal = Infinity, xs = null } = {}) {
  const n = Array.isArray(ys) ? ys.length : 0;
  if (n === 0) {
    return { values: [], slope: 0, intercept: 0, mean: 0, r: 0, r2: 0 };
  }
  const xArr =
    Array.isArray(xs) && xs.length === n ? xs : Array.from({ length: n }, (_, idx) => idx);
  const meanY = ys.reduce((acc, v) => acc + v, 0) / n;
  if (n === 1) {
    const c = clampValue(ys[0], minVal, maxVal);
    return { values: [c], slope: 0, intercept: c, mean: c, r: 0, r2: 0 };
  }
  const meanX = xArr.reduce((acc, v) => acc + v, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xArr[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const slope = sxx > 1e-12 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const r =
    sxx > 1e-12 && syy > 1e-12 ? clampValue(sxy / Math.sqrt(sxx * syy), -1, 1) : 0;
  const values = xArr.map((x) => clampValue(intercept + slope * x, minVal, maxVal));
  return { values, slope, intercept, mean: meanY, r, r2: r * r };
}

/**
 * 95% Cleveland & Devlin LOESS + 
 * n <= 5 OLS t 95% R `ggplot2::geom_smooth(se = TRUE)` 
 *
 * @param {number[]} xs 
 * @param {number[]} ys 
 * @param {{ minVal?: number, maxVal?: number, gridSize?: number, span?: number }} [options]
 */
function computePublicationFit(
  xs,
  ys,
  { minVal = 0, maxVal = Infinity, gridSize = 64, span = 0.5 } = {}
) {
  const n = Math.min(Array.isArray(xs) ? xs.length : 0, Array.isArray(ys) ? ys.length : 0);
  if (n === 0) {
    return {
      method: 'OLS',
      mean: 0,
      sd: 0,
      slope: 0,
      intercept: 0,
      r: 0,
      r2: 0,
      sampleFits: [],
      sampleCiLow: [],
      sampleCiHigh: [],
      sampleCiHalf: [],
      grid: [],
    };
  }

  const ols = computeLinearFit(ys, { minVal, maxVal, xs });
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dy = ys[i] - ols.mean;
    syy += dy * dy;
  }
  const sd = n > 1 ? Math.sqrt(syy / (n - 1)) : 0;

  if (n === 1) {
    const val = clampValue(ys[0], minVal, maxVal);
    return {
      method: 'OLS',
      mean: val,
      sd: 0,
      slope: 0,
      intercept: val,
      r: 0,
      r2: 0,
      sampleFits: [val],
      sampleCiLow: [val],
      sampleCiHigh: [val],
      sampleCiHalf: [0],
      grid: [{ x: xs[0], fit: val, ciLow: val, ciHigh: val }],
    };
  }

  const xMin = xs[0];
  const xMax = xs[n - 1];
  const xSpan = Math.max(1e-9, xMax - xMin);
  const M = Math.max(2, gridSize);
  const gridXs = Array.from({ length: M }, (_, k) => xMin + (k / (M - 1)) * xSpan);

  // n <= 5 OLS Student-t 95% CI
  if (n <= 5) {
    const meanX = xs.reduce((a, b) => a + b, 0) / n;
    let sxx = 0;
    let sse = 0;
    for (let i = 0; i < n; i++) {
      const dx = xs[i] - meanX;
      sxx += dx * dx;
      const resid = ys[i] - (ols.intercept + ols.slope * xs[i]);
      sse += resid * resid;
    }
    const df = n - 2;
    const seResid = df >= 1 ? Math.sqrt(sse / df) : 0;
    const tCrit = df >= 1 ? tCritical95(df) : 0;

    const evalOlsAt = (x0) => {
      const rawFit = ols.intercept + ols.slope * x0;
      const sePred =
        seResid > 0
          ? seResid * Math.sqrt(1 / n + (sxx > 1e-12 ? ((x0 - meanX) * (x0 - meanX)) / sxx : 0))
          : 0;
      const half = tCrit * sePred;
      return {
        fit: clampValue(rawFit, minVal, maxVal),
        ciLow: clampValue(rawFit - half, minVal, maxVal),
        ciHigh: clampValue(rawFit + half, minVal, maxVal),
        half,
      };
    };

    const sampleEval = xs.map(evalOlsAt);
    const grid = gridXs.map((gx) => {
      const g = evalOlsAt(gx);
      return { x: gx, fit: g.fit, ciLow: g.ciLow, ciHigh: g.ciHigh };
    });

    return {
      method: 'OLS',
      mean: ols.mean,
      sd,
      slope: ols.slope,
      intercept: ols.intercept,
      r: ols.r,
      r2: ols.r2,
      sampleFits: sampleEval.map((e) => e.fit),
      sampleCiLow: sampleEval.map((e) => e.ciLow),
      sampleCiHigh: sampleEval.map((e) => e.ciHigh),
      sampleCiHalf: sampleEval.map((e) => e.half),
      grid,
    };
  }

  // n >= 6 Cleveland LOESS + 95% CI
  const q = Math.max(5, Math.min(n, Math.ceil(span * n)));
  const wBuf = new Float64Array(n);
  const sortedXs = q <= n && xs.slice(0, n).every(
    (x, i) => Number.isFinite(x) && (i === 0 || xs[i - 1] <= x)
  );

  function loessBandwidth(x0) {
    // x q
    let left = 0;
    let right = n - q;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (x0 - xs[mid] > xs[mid + q] - x0) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return Math.max(Math.abs(xs[left] - x0), Math.abs(xs[left + q - 1] - x0));
  }

  function evalLoessPoint(x0, diagIdx = -1) {
    let h;
    if (sortedXs) {
      h = loessBandwidth(x0);
      if (h <= 1e-9) {
        h = Math.max(Math.abs(xs[0] - x0), Math.abs(xs[n - 1] - x0), xSpan * 0.05, 1e-6);
      }
    } else {
      const sortedDists = Array.from({ length: n }, (_, j) => Math.abs(xs[j] - x0)).sort((a, b) => a - b);
      h = sortedDists[q - 1];
      if (h <= 1e-9) {
        h = Math.max(sortedDists[n - 1], xSpan * 0.05, 1e-6);
      }
    }
    const maxDist = h * 1.0001;
    let start = 0;
    let end = n;
    if (sortedXs) {
      
      let right = n;
      while (start < right) {
        const mid = (start + right) >>> 1;
        if (x0 - xs[mid] >= maxDist) start = mid + 1;
        else right = mid;
      }
      let left = start;
      while (left < end) {
        const mid = (left + end) >>> 1;
        if (xs[mid] - x0 < maxDist) left = mid + 1;
        else end = mid;
      }
    }

    let sw = 0;
    let swx = 0;
    for (let j = start; j < end; j++) {
      const u = Math.abs(xs[j] - x0) / maxDist;
      const base = 1 - u * u * u;
      const w = u >= 1 ? 0 : base * base * base;
      wBuf[j] = w;
      sw += w;
      swx += w * xs[j];
    }

    if (sw <= 1e-12) {
      const fallbackVal = ols.intercept + ols.slope * x0;
      return { rawFit: fallbackVal, leverageNormSq: 1 / n, diagHat: 1 / n };
    }

    const mx = swx / sw;
    let sxxW = 0;
    for (let j = start; j < end; j++) {
      const w = wBuf[j];
      if (w <= 0) continue;
      const dx = xs[j] - mx;
      sxxW += w * dx * dx;
    }

    const dx0 = x0 - mx;
    const useSlope = sxxW > 1e-12;
    const inverseWeightSum = 1 / sw;
    const slopeScale = useSlope ? dx0 / sxxW : 0;
    let rawFit = 0;
    let leverageNormSq = 0;
    let diagHat = 0;

    for (let j = start; j < end; j++) {
      const w = wBuf[j];
      if (w <= 0) continue;
      const lj = w * inverseWeightSum + (useSlope ? w * (xs[j] - mx) * slopeScale : 0);
      rawFit += lj * ys[j];
      leverageNormSq += lj * lj;
      if (j === diagIdx) diagHat = lj;
    }

    return { rawFit, leverageNormSq, diagHat };
  }

  const rawSampleFits = new Float64Array(n);
  const sampleLevSq = new Float64Array(n);
  let sse = 0;
  let traceL = 0;

  for (let i = 0; i < n; i++) {
    const res = evalLoessPoint(xs[i], i);
    rawSampleFits[i] = res.rawFit;
    sampleLevSq[i] = res.leverageNormSq;
    traceL += res.diagHat;
    const diff = ys[i] - res.rawFit;
    sse += diff * diff;
  }

  const dfRes = Math.max(1, n - traceL);
  const sigmaHat = Math.sqrt(sse / dfRes);
  const tCrit = tCritical95(dfRes);

  const sampleFits = new Array(n);
  const sampleCiLow = new Array(n);
  const sampleCiHigh = new Array(n);
  const sampleCiHalf = new Array(n);
  let clampedSse = 0;

  for (let i = 0; i < n; i++) {
    const fitVal = clampValue(rawSampleFits[i], minVal, maxVal);
    const half = tCrit * sigmaHat * Math.sqrt(sampleLevSq[i]);
    sampleFits[i] = fitVal;
    sampleCiLow[i] = clampValue(rawSampleFits[i] - half, minVal, maxVal);
    sampleCiHigh[i] = clampValue(rawSampleFits[i] + half, minVal, maxVal);
    sampleCiHalf[i] = half;
    const d = ys[i] - fitVal;
    clampedSse += d * d;
  }

  const grid = gridXs.map((gx) => {
    const res = evalLoessPoint(gx, -1);
    const half = tCrit * sigmaHat * Math.sqrt(res.leverageNormSq);
    return {
      x: gx,
      fit: clampValue(res.rawFit, minVal, maxVal),
      ciLow: clampValue(res.rawFit - half, minVal, maxVal),
      ciHigh: clampValue(res.rawFit + half, minVal, maxVal),
    };
  });

  const r2Loess = syy > 1e-12 ? clampValue(1 - clampedSse / syy, 0, 1) : 1;

  return {
    method: 'LOESS',
    mean: ols.mean,
    sd,
    slope: ols.slope,
    intercept: ols.intercept,
    r: ols.r,
    r2: r2Loess,
    sampleFits,
    sampleCiLow,
    sampleCiHigh,
    sampleCiHalf,
    grid,
  };
}

/**
 * 
 *
 * @param {number[]} ys
 * @param {{ minVal?: number, maxVal?: number, xs?: number[] }} [bounds]
 * @returns {number[]}
 */
function computeLoessFit(ys, { minVal = 0, maxVal = Infinity, xs = null } = {}) {
  const n = Array.isArray(ys) ? ys.length : 0;
  if (n === 0) return [];
  const xArr =
    Array.isArray(xs) && xs.length === n ? xs : Array.from({ length: n }, (_, idx) => idx);
  return computePublicationFit(xArr, ys, { minVal, maxVal }).sampleFits;
}

/**
 * Heckbert 
 */
function niceStepNumber(range, round) {
  if (!Number.isFinite(range) || range <= 0) return 1;
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / 10 ** exponent;
  let niceFraction;
  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else if (fraction <= 1) niceFraction = 1;
  else if (fraction <= 2) niceFraction = 2;
  else if (fraction <= 5) niceFraction = 5;
  else niceFraction = 10;
  return niceFraction * 10 ** exponent;
}

function computeNiceYScale(dataMin, dataMax, { minBound = 0, maxBound = Infinity, tickCount = 4 } = {}) {
  let lo = Number.isFinite(dataMin) ? dataMin : 0;
  let hi = Number.isFinite(dataMax) ? dataMax : 1;
  if (minBound === 0 && lo >= 0 && hi > 0 && lo <= hi * 0.32) {
    lo = 0;
  }
  if (hi - lo <= 1e-9) {
    const pad = lo > 0 ? lo * 0.15 : 1;
    lo = Math.max(minBound, lo - pad);
    hi = Math.min(maxBound, hi + pad);
    if (hi - lo <= 1e-9) {
      lo = Math.max(minBound, hi - 1);
    }
  } else {
    const pad = (hi - lo) * 0.05;
    lo = Math.max(minBound, lo - (lo === 0 ? 0 : pad));
    hi = Math.min(maxBound, hi + pad);
  }

  const rawRange = niceStepNumber(hi - lo, false);
  const step = niceStepNumber(rawRange / Math.max(2, tickCount - 1), true);
  let graphMin = Math.max(minBound, Math.floor(lo / step) * step);
  let graphMax = Math.min(maxBound, Math.ceil(hi / step) * step);
  if (graphMax - graphMin <= 1e-9) {
    graphMax = graphMin + step;
  }

  const ticks = [];
  for (let v = graphMin; v <= graphMax + step * 0.25; v += step) {
    const clamped = clampValue(+v.toPrecision(10), minBound, maxBound);
    if (ticks.length === 0 || Math.abs(clamped - ticks[ticks.length - 1]) > step * 1e-4) {
      ticks.push(clamped);
    }
    if (ticks.length >= 8) break;
  }
  return {
    min: ticks[0] ?? graphMin,
    max: ticks[ticks.length - 1] ?? graphMax,
    step,
    ticks,
  };
}

function computeNiceXStepTicks(xs) {
  const n = xs.length;
  if (n === 0) return [];
  if (n <= 5) {
    return Array.from(new Set(xs.map((x) => Math.round(x))));
  }
  const xMin = xs[0];
  const xMax = xs[n - 1];
  const span = xMax - xMin;
  if (span <= 5) {
    return Array.from(new Set(xs.map((x) => Math.round(x))));
  }
  const step = Math.max(1, Math.round(niceStepNumber(span / 4.5, true)));
  const firstTick = Math.ceil(xMin / step) * step;
  const ticks = [];
  if (firstTick - xMin > step * 0.45) {
    ticks.push(Math.round(xMin));
  }
  for (let v = firstTick; v <= xMax + 1e-6; v += step) {
    ticks.push(Math.round(v));
    if (ticks.length >= 7) break;
  }
  if (ticks.length === 0) {
    return [Math.round(xMin), Math.round(xMax)];
  }
  return ticks;
}

function formatYAxisTick(metric, val, step) {
  if (!Number.isFinite(val)) return '';
  if (Math.abs(val) < 1e-9) {
    return metric === 'cost' ? '$0' : metric === 'cache' ? '0%' : metric === 'ttft' ? '0s' : '0';
  }
  if (metric === 'tps') {
    return step >= 1 ? `${Math.round(val)}` : val.toFixed(1);
  }
  if (metric === 'ttft') {
    return step >= 1 ? `${Math.round(val)}s` : `${val.toFixed(1)}s`;
  }
  if (metric === 'cache') {
    return step >= 1 ? `${Math.round(val)}%` : `${val.toFixed(1)}%`;
  }
  if (metric === 'cost') {
    if (step >= 1) return `$${Math.round(val)}`;
    if (step >= 0.1) return `$${val.toFixed(1)}`;
    if (step >= 0.01) return `$${val.toFixed(2)}`;
    return `$${val.toFixed(3)}`;
  }
  return String(val);
}

function buildPolylinePath(points) {
  if (!points.length) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    d += ` L ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}`;
  }
  return d;
}

function buildSplinePath(points) {
  if (!points.length) return '';
  if (points.length === 1) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  }
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpx1 = p0.x + (p1.x - p0.x) * 0.38;
    const cpx2 = p1.x - (p1.x - p0.x) * 0.38;
    d += ` C ${cpx1.toFixed(1)} ${p0.y.toFixed(1)}, ${cpx2.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

function computeStepTickIndices(count) {
  if (count <= 0) return [];
  if (count <= 6) return Array.from({ length: count }, (_, i) => i);
  const maxTicks = 6;
  const set = new Set();
  for (let k = 0; k < maxTicks; k++) {
    set.add(Math.round((k / (maxTicks - 1)) * (count - 1)));
  }
  return Array.from(set).sort((a, b) => a - b);
}

function formatStepAxisTag(st, showAgentPrefix) {
  const num = `#${Number(st?.stepIndex ?? 0)}`;
  if (!showAgentPrefix) return num;
  const badge =
    st?.agentBadge ||
    (st?.isSubagent ? chartL10n('Sub', 'Sub') : chartL10n('Main', 'Main'));
  return `${badge}${num}`;
}

function formatChartMetricValue(metric, val) {
  if (!Number.isFinite(val)) return '—';
  switch (metric) {
    case 'totalTokens':
    case 'context':
      return `${formatTokensPrecise(val)} tok`;
    case 'tps':
      return `${val.toFixed(1)} tok/s`;
    case 'ttft':
      return `${val.toFixed(1)}s`;
    case 'cache':
      return `${val.toFixed(1)}%`;
    case 'cost':
      return formatUsd(val, { precise: true });
    default:
      return String(val);
  }
}

function formatChartMetricCompact(metric, val) {
  if (!Number.isFinite(val)) return '—';
  switch (metric) {
    case 'totalTokens':
    case 'context':
      return formatTokens(val);
    case 'tps':
      return `${val.toFixed(1)} tok/s`;
    case 'ttft':
      return `${val.toFixed(1)}s`;
    case 'cache':
      return `${val.toFixed(1)}%`;
    case 'cost':
      return formatUsd(val, { precise: true });
    default:
      return String(val);
  }
}

/**
 * `totalTokens` | `context` | `tps` | `ttft` | `cost` 1:1 
 */
function createSessionLineChart() {
  const DEFAULT_VIEW_W = 460;
  const VIEW_H = 106;
  const TOP_Y = 18;
  const BOTTOM_Y = 94;
  const SPAN_Y = BOTTOM_Y - TOP_Y;

  let viewW = DEFAULT_VIEW_W;

  function resolvePlotBounds(w) {
    const leftX = 1;
    const rightX = Math.max(leftX + 20, w - 1);
    return { leftX, rightX, spanX: rightX - leftX };
  }

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
  svg.setAttribute('class', 'sstep-svg');
  svg.setAttribute('aria-hidden', 'true');

  const gradId = `sstep-line-grad-${++sessionChartUid}`;
  const defs = document.createElementNS(SVG_NS, 'defs');
  const grad = document.createElementNS(SVG_NS, 'linearGradient');
  grad.setAttribute('id', gradId);
  grad.setAttribute('x1', '0');
  grad.setAttribute('y1', '0');
  grad.setAttribute('x2', '0');
  grad.setAttribute('y2', '1');
  const stop1 = document.createElementNS(SVG_NS, 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', 'var(--ctx-cached)');
  stop1.setAttribute('stop-opacity', '0.28');
  const stop2 = document.createElementNS(SVG_NS, 'stop');
  stop2.setAttribute('offset', '100%');
  stop2.setAttribute('stop-color', 'var(--ctx-cached)');
  stop2.setAttribute('stop-opacity', '0.0');
  grad.appendChild(stop1);
  grad.appendChild(stop2);
  defs.appendChild(grad);
  svg.appendChild(defs);

  const gridGroup = document.createElementNS(SVG_NS, 'g');
  gridGroup.setAttribute('class', 'trend-grid');
  const gridLines = [];
  for (const y of [TOP_Y, Math.round((TOP_Y + BOTTOM_Y) / 2), BOTTOM_Y]) {
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', '0');
    line.setAttribute('y1', String(y));
    line.setAttribute('x2', String(viewW));
    line.setAttribute('y2', String(y));
    gridGroup.appendChild(line);
    gridLines.push(line);
  }
  svg.appendChild(gridGroup);

  const areaPath = document.createElementNS(SVG_NS, 'path');
  areaPath.setAttribute('fill', `url(#${gradId})`);
  svg.appendChild(areaPath);

  const multiAreaGroup = document.createElementNS(SVG_NS, 'g');
  multiAreaGroup.setAttribute('class', 'sstep-multi-area-group');
  svg.appendChild(multiAreaGroup);

  const linePath = document.createElementNS(SVG_NS, 'path');
  linePath.setAttribute('class', 'trend-line');
  linePath.setAttribute('fill', 'none');
  svg.appendChild(linePath);

  const multiLineGroup = document.createElementNS(SVG_NS, 'g');
  multiLineGroup.setAttribute('class', 'sstep-multi-line-group');
  svg.appendChild(multiLineGroup);

  const dotsGroup = document.createElementNS(SVG_NS, 'g');
  svg.appendChild(dotsGroup);

  const hoverLine = document.createElementNS(SVG_NS, 'line');
  hoverLine.setAttribute('class', 'trend-hover-line');
  hoverLine.setAttribute('y1', '10');
  hoverLine.setAttribute('y2', String(BOTTOM_Y));
  hoverLine.setAttribute('hidden', 'true');
  svg.appendChild(hoverLine);

  const hoverDot = document.createElementNS(SVG_NS, 'circle');
  hoverDot.setAttribute('r', '3.4');
  hoverDot.setAttribute('class', 'trend-hover-dot');
  hoverDot.setAttribute('hidden', 'true');
  svg.appendChild(hoverDot);

  const emptyHintEl = h('div', {
    className: 'sstep-empty-hint text-muted',
    text: chartL10n('ไม่มี Step การเรียกใช้งานในช่วงที่เลือก', 'No call steps in current range'),
    hidden: true,
  });

  const peakPill = h('span', { className: 'trend-peak-pill text-mono', hidden: true });

  const tipHeadLeft = h('span', { className: 'trend-tip-time text-mono' });
  const tipHeadRight = h('span', { className: 'trend-tip-calls text-mono' });
  const tipMainLeft = h('strong', { className: 'trend-tip-tokens text-mono' });
  const tipMainRight = h('span', { className: 'trend-tip-cost text-mono' });
  const tipSub = h('div', { className: 'trend-tip-sub text-mono', hidden: true });
  const tooltipEl = h('div', { className: 'trend-tooltip', hidden: true }, [
    h('div', { className: 'trend-tip-head' }, [tipHeadLeft, tipHeadRight]),
    h('div', { className: 'trend-tip-main' }, [tipMainLeft, tipMainRight]),
    tipSub,
  ]);

  const xAxisEl = h('div', { className: 'trend-x-axis' });
  const modelLegendEl = h('div', { className: 'sstep-model-legend', hidden: true });
  const plotStage = h('div', { className: 'sstep-plot-stage' }, [
    peakPill,
    emptyHintEl,
    tooltipEl,
    svg,
  ]);
  const rootEl = h('div', { className: 'sstep-chart-wrap' }, [
    plotStage,
    xAxisEl,
    modelLegendEl,
  ]);

  let currentPoints = [];
  let currentMetric = 'totalTokens';
  let hoveredIdx = -1;
  let tickElsByIdx = new Map();
  let lastSig = '';
  let lastUpdateParams = null;

  function syncViewWidth() {
    const measured = Math.round(
      plotStage.clientWidth ||
        svg.clientWidth ||
        plotStage.getBoundingClientRect?.()?.width ||
        0
    );
    if (measured >= 160 && measured !== viewW) {
      viewW = measured;
      svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
      for (const line of gridLines) {
        line.setAttribute('x1', '0');
        line.setAttribute('x2', String(viewW));
      }
      return true;
    }
    return false;
  }

  function showHoverAt(idx) {
    if (idx < 0 || idx >= currentPoints.length) {
      clearHover();
      return;
    }
    hoveredIdx = idx;
    const pt = currentPoints[idx];
    patchAttr(hoverLine, 'hidden', false);
    patchAttr(hoverLine, 'x1', pt.x.toFixed(1));
    patchAttr(hoverLine, 'x2', pt.x.toFixed(1));

    patchAttr(hoverDot, 'hidden', false);
    patchAttr(hoverDot, 'cx', pt.x.toFixed(1));
    patchAttr(hoverDot, 'cy', pt.y.toFixed(1));
    patchStyleVar(hoverDot, '--hover-dot-color', pt.hoverColor || 'var(--ctx-cached)');

    patchAttr(peakPill, 'hidden', true);
    patchAttr(tooltipEl, 'hidden', false);

    const stepTimeStr = formatStepDateTime(pt.st?.createdAtMs);
    patchText(tipHeadLeft, stepTimeStr ? `${pt.stepTag} · ${stepTimeStr}` : pt.stepTag);
    patchText(tipHeadRight, pt.modelText);
    patchText(
      tipMainLeft,
      pt.valid ? formatChartMetricValue(currentMetric, pt.value) : chartL10n('ไม่รวม', 'Excluded')
    );
    patchText(tipMainRight, pt.secondaryRight || '');
    patchAttr(tipSub, 'hidden', !pt.subDetail);
    if (pt.subDetail) {
      patchText(tipSub, pt.subDetail);
    }

    const rawPct = (pt.x / viewW) * 100;
    const clampedPct = Math.max(1, Math.min(99, rawPct));
    patchStyleVar(tooltipEl, '--tip-x', `${clampedPct.toFixed(1)}%`);
    patchStyleVar(tooltipEl, '--tip-shift', `-${clampedPct.toFixed(1)}%`);

    for (const [tIdx, el] of tickElsByIdx.entries()) {
      patchClasses(el, { 'is-hovered': tIdx === idx });
    }
  }

  function clearHover() {
    hoveredIdx = -1;
    patchAttr(hoverLine, 'hidden', true);
    patchAttr(hoverDot, 'hidden', true);
    patchAttr(tooltipEl, 'hidden', true);
    if (currentPoints.some((p) => p.valid)) {
      patchAttr(peakPill, 'hidden', false);
    }
    for (const el of tickElsByIdx.values()) {
      patchClasses(el, { 'is-hovered': false });
    }
  }

  plotStage.addEventListener('mousemove', (e) => {
    if (!currentPoints.length) return;
    const rect = svg.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * viewW;
    const { leftX, spanX } = resolvePlotBounds(viewW);
    const ratio = (relX - leftX) / Math.max(1, spanX);
    const idx = Math.max(
      0,
      Math.min(currentPoints.length - 1, Math.round(ratio * (currentPoints.length - 1)))
    );
    showHoverAt(idx);
  });
  plotStage.addEventListener('mouseleave', clearHover);

  let resizeObs = null;
  let onWinResize = null;
  if (typeof ResizeObserver === 'function') {
    resizeObs = new ResizeObserver(() => {
      if (syncViewWidth() && lastUpdateParams) {
        lastSig = '';
        update(lastUpdateParams);
      }
    });
    resizeObs.observe(plotStage);
  } else if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    onWinResize = () => {
      if (syncViewWidth() && lastUpdateParams) {
        lastSig = '';
        update(lastUpdateParams);
      }
    };
    window.addEventListener('resize', onWinResize);
  }

  function destroy() {
    resizeObs?.disconnect();
    resizeObs = null;
    if (onWinResize && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('resize', onWinResize);
      onWinResize = null;
    }
  }

  /**
   * @param {{
   *   steps: Array<object>,
   *   modelGroupKey?: string,
   *   modelGroupKeys?: string[]|null,
   *   modelColorByGroup?: Map<string, string>|null,
   *   metric: 'totalTokens'|'context'|'tps'|'ttft'|'cost',
   *   showAgentPrefix?: boolean,
   *   displaySettings?: object,
   * }} params
   * @returns {{ summaryBadge: string }}
   */
  function update({
    steps = [],
    modelGroupKey = '__all__',
    modelGroupKeys = null,
    modelColorByGroup = null,
    metric = 'totalTokens',
    showAgentPrefix = false,
    displaySettings = {},
  } = {}) {
    lastUpdateParams = {
      steps,
      modelGroupKey,
      modelGroupKeys,
      modelColorByGroup,
      metric,
      showAgentPrefix,
      displaySettings,
    };
    currentMetric = metric;
    syncViewWidth();

    const accentColor = 'var(--ctx-cached)';
    patchAttr(stop1, 'stop-color', accentColor);
    patchAttr(stop2, 'stop-color', accentColor);
    patchStyleVar(rootEl, '--sstep-accent', accentColor);

    const rawKeys =
      Array.isArray(modelGroupKeys) && modelGroupKeys.length > 0
        ? modelGroupKeys
        : [modelGroupKey || '__all__'];
    const isPooledAll = rawKeys.includes('__all__');
    const targetKeys = isPooledAll
      ? ['__all__']
      : Array.from(new Set(rawKeys.map((k) => String(k || '')).filter(Boolean)));
    const targetKeySet = new Set(targetKeys);
    const isMultiCompare = !isPooledAll && targetKeys.length >= 2;

    const matchedSteps = isPooledAll
      ? steps
      : steps.filter((st) => st && targetKeySet.has(getStepModelGroupKey(st)));

    patchText(
      emptyHintEl,
      chartL10n('ไม่มี Step การเรียกใช้งานในช่วงที่เลือก', 'No call steps in current range')
    );

    if (!matchedSteps.length) {
      currentPoints = [];
      lastSig = 'empty';
      patchAttr(areaPath, 'd', '');
      patchAttr(linePath, 'd', '');
      while (multiAreaGroup.firstChild) multiAreaGroup.removeChild(multiAreaGroup.firstChild);
      while (multiLineGroup.firstChild) multiLineGroup.removeChild(multiLineGroup.firstChild);
      while (dotsGroup.firstChild) dotsGroup.removeChild(dotsGroup.firstChild);
      while (xAxisEl.firstChild) xAxisEl.removeChild(xAxisEl.firstChild);
      patchAttr(modelLegendEl, 'hidden', true);
      patchAttr(peakPill, 'hidden', true);
      patchAttr(emptyHintEl, 'hidden', false);
      clearHover();
      return { summaryBadge: chartL10n('0 Step', '0 steps') };
    }

    const modelColorMap = new Map();
    const modelLabelByGroup = new Map();
    if (isMultiCompare) {
      for (let i = 0; i < targetKeys.length; i++) {
        const gk = targetKeys[i];
        const colorVar =
          modelColorByGroup?.get(gk) || MODEL_COLOR_VARS[i % MODEL_COLOR_VARS.length];
        modelColorMap.set(gk, colorVar);
        const disp = resolveModelDisplayInfo({ modelLabel: gk, label: gk }, displaySettings, {
          fallback: gk,
        });
        modelLabelByGroup.set(gk, disp.text.replace(/·(?:บีบอัด|Cmp|Compact)\s*$/iu, '').trim() || gk);
      }
    }
    for (const st of matchedSteps) {
      const gk = getStepModelGroupKey(st);
      if (!modelColorMap.has(gk)) {
        const colorVar =
          modelColorByGroup?.get(gk) ||
          MODEL_COLOR_VARS[modelColorMap.size % MODEL_COLOR_VARS.length];
        modelColorMap.set(gk, colorVar);
      }
      if (!modelLabelByGroup.has(gk)) {
        const disp = resolveModelDisplayInfo(st, displaySettings, { fallback: gk });
        modelLabelByGroup.set(gk, disp.text.replace(/·(?:บีบอัด|Cmp|Compact)\s*$/iu, '').trim() || gk);
      }
    }

    let runningTokens = 0;
    let runningCost = 0;
    let validSum = 0;
    let validCount = 0;
    const perModelRunningTokens = new Map();
    const perModelRunningCost = new Map();
    const perModelPrevCtx = new Map();
    const perModelStats = new Map();

    const rawItems = matchedSteps.map((st, idx) => {
      const gk = getStepModelGroupKey(st);
      const inTok = Math.max(0, Number(st.inputTokens || 0));
      const cacheTok = Math.max(0, Number(st.cacheReadTokens || 0));
      const outTok = Math.max(0, Number(st.outputTokens || 0));
      const stepTotalTok = inTok + cacheTok + outTok;
      runningTokens += stepTotalTok;
      const modelCumTok = (perModelRunningTokens.get(gk) || 0) + stepTotalTok;
      perModelRunningTokens.set(gk, modelCumTok);

      const stepCost = Number.isFinite(Number(st.costUsd)) ? Math.max(0, Number(st.costUsd)) : null;
      if (stepCost !== null) {
        runningCost += stepCost;
        perModelRunningCost.set(gk, (perModelRunningCost.get(gk) || 0) + stepCost);
      }
      const modelCumCost = perModelRunningCost.get(gk) || 0;

      const ctxTok = Math.max(0, Number(st.contextTokens ?? stepTotalTok));
      const hasPrevModelCtx = perModelPrevCtx.has(gk);
      const prevSameModelCtx = hasPrevModelCtx ? perModelPrevCtx.get(gk) : ctxTok;
      perModelPrevCtx.set(gk, ctxTok);

      const prevGlobalCtx =
        idx > 0
          ? Math.max(
              0,
              Number(
                matchedSteps[idx - 1].contextTokens ??
                  Number(matchedSteps[idx - 1].inputTokens || 0) +
                    Number(matchedSteps[idx - 1].cacheReadTokens || 0) +
                    Number(matchedSteps[idx - 1].outputTokens || 0)
              )
            )
          : ctxTok;
      const hasPrevCtx = isMultiCompare ? hasPrevModelCtx : idx > 0;
      const ctxDelta = isMultiCompare ? ctxTok - prevSameModelCtx : idx > 0 ? ctxTok - prevGlobalCtx : 0;

      const disp = resolveModelDisplayInfo(st, displaySettings, { fallback: '—' });
      const stepTag = formatStepAxisTag(st, showAgentPrefix);

      let valid = true;
      let value = 0;
      let secondaryRight = '';
      let subDetail = '';

      if (metric === 'totalTokens') {
        value = isMultiCompare ? modelCumTok : runningTokens;
        secondaryRight = chartL10n(
          `Step นี้ +${formatTokens(stepTotalTok)}`,
          `Step +${formatTokens(stepTotalTok)}`
        );
        subDetail = chartL10n(
          `In ${formatTokens(inTok)} · Cache ${formatTokens(cacheTok)} · Out ${formatTokens(outTok)}`,
          `In ${formatTokens(inTok)} · Cache ${formatTokens(cacheTok)} · Out ${formatTokens(outTok)}`
        );
      } else if (metric === 'context') {
        value = ctxTok;
        if (hasPrevCtx) {
          const sign = ctxDelta >= 0 ? '+' : '-';
          secondaryRight = `${sign}${formatTokens(Math.abs(ctxDelta))}`;
        } else {
          secondaryRight = `${chartL10n('Cache', 'Cache')} ${Number(st.cacheHitPct ?? 0)}%`;
        }
        subDetail = st.isCompactionStep
          ? chartL10n('Auto-Compact Checkpoint', 'Auto-compaction checkpoint')
          : chartL10n(
              `Cache Hit ${Number(st.cacheHitPct ?? 0)}% · Out +${formatTokens(outTok)}`,
              `Cache hit ${Number(st.cacheHitPct ?? 0)}% · Out +${formatTokens(outTok)}`
            );
      } else if (metric === 'tps') {
        valid = !st.isCompactionStep && Number.isFinite(st.tokPerSec) && st.tokPerSec > 0;
        value = valid ? Number(st.tokPerSec) : 0;
        secondaryRight = Number.isFinite(st.ttftSec)
          ? `${chartL10n('TTFT', 'TTFT')} ${st.ttftSec.toFixed(1)}s`
          : '';
        subDetail = valid
          ? chartL10n(
              `Out ${formatTokens(outTok)} · Context ${formatTokens(ctxTok)}`,
              `Out ${formatTokens(outTok)} · Ctx ${formatTokens(ctxTok)}`
            )
          : speedReasonText(st.selectedSpeedReason) ||
            (st.isCompactionStep
              ? chartL10n('Step ทำ Compact', 'Compaction step')
              : chartL10n('ไม่มีตัวอย่างความเร็ว', 'No speed sample'));
      } else if (metric === 'ttft') {
        valid = !st.isCompactionStep && Number.isFinite(st.ttftSec) && st.ttftSec >= 0;
        value = valid ? Number(st.ttftSec) : 0;
        secondaryRight = Number.isFinite(st.tokPerSec) ? `${st.tokPerSec.toFixed(1)} tok/s` : '';
        subDetail = valid
          ? chartL10n(
              `Context ${formatTokens(ctxTok)} · Cache ${Number(st.cacheHitPct ?? 0)}%`,
              `Ctx ${formatTokens(ctxTok)} · Cache ${Number(st.cacheHitPct ?? 0)}%`
            )
          : st.isCompactionStep
            ? chartL10n('Step ทำ Compact', 'Compaction step')
            : chartL10n('ไม่มีตัวอย่าง TTFT', 'No TTFT sample');
      } else if (metric === 'cost') {
        valid = stepCost !== null;
        value = valid ? stepCost : 0;
        const shownCumCost = isMultiCompare ? modelCumCost : runningCost;
        secondaryRight = `${chartL10n('รวม', 'Total')} ${formatUsd(shownCumCost, { precise: shownCumCost > 0 && shownCumCost < 0.1 })}`;
        subDetail = chartL10n(
          `Cache ${Number(st.cacheHitPct ?? 0)}% · Step นี้ ${formatTokens(stepTotalTok)}`,
          `Cache ${Number(st.cacheHitPct ?? 0)}% · Step ${formatTokens(stepTotalTok)}`
        );
      }

      if (valid) {
        validSum += value;
        validCount += 1;
        let stStat = perModelStats.get(gk);
        if (!stStat) {
          stStat = { count: 0, sum: 0, max: 0, last: 0, cumTok: 0, cumCost: 0 };
          perModelStats.set(gk, stStat);
        }
        stStat.count += 1;
        stStat.sum += value;
        if (value > stStat.max) stStat.max = value;
        stStat.last = value;
        stStat.cumTok = modelCumTok;
        stStat.cumCost = modelCumCost;
      }

      const dotColor = modelColorMap.get(gk) || accentColor;
      return {
        idx,
        st,
        stepTag,
        modelGroupKey: gk,
        modelText: disp.text,
        dotColor,
        hoverColor: isMultiCompare ? dotColor : accentColor,
        valid,
        value,
        secondaryRight,
        subDetail,
      };
    });

    let maxVal = 0;
    let peakIdx = -1;
    for (let i = 0; i < rawItems.length; i++) {
      if (rawItems[i].valid && rawItems[i].value >= maxVal) {
        maxVal = rawItems[i].value;
        peakIdx = i;
      }
    }

    const { leftX, rightX, spanX } = resolvePlotBounds(viewW);
    const denom = maxVal > 0 ? maxVal : 1;
    const isSingle = rawItems.length === 1;
    const points = rawItems.map((item, i) => {
      const x = isSingle
        ? (leftX + rightX) / 2
        : leftX + (i / Math.max(1, rawItems.length - 1)) * spanX;
      const ratio = item.valid && maxVal > 0 ? item.value / denom : 0;
      const y = item.valid ? BOTTOM_Y - ratio * SPAN_Y : BOTTOM_Y;
      return { ...item, x, y };
    });
    currentPoints = points;

    const validPoints = points.filter((p) => p.valid);
    patchAttr(emptyHintEl, 'hidden', validPoints.length > 0);

    const colorSig = Array.from(modelColorMap.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join(',');
    const sig =
      `${getEffectiveLocale()}|${viewW}|${metric}|${showAgentPrefix}|${isMultiCompare ? 'multi' : 'single'}:${targetKeys.join(',')}|${colorSig}|` +
      points
        .map((p) => `${p.stepTag}:${p.modelText}:${p.valid ? p.value.toFixed(4) : 'x'}`)
        .join('|');

    if (sig !== lastSig) {
      lastSig = sig;
      while (multiAreaGroup.firstChild) multiAreaGroup.removeChild(multiAreaGroup.firstChild);
      while (multiLineGroup.firstChild) multiLineGroup.removeChild(multiLineGroup.firstChild);
      while (dotsGroup.firstChild) dotsGroup.removeChild(dotsGroup.firstChild);

      if (isMultiCompare) {
        patchAttr(linePath, 'd', '');
        patchAttr(areaPath, 'd', '');

        for (const gk of targetKeys) {
          const seriesColor = modelColorMap.get(gk) || accentColor;
          const seriesPts = points.filter((p) => p.modelGroupKey === gk && p.valid);
          if (seriesPts.length === 0) continue;

          if (seriesPts.length === 1) {
            const singleDot = document.createElementNS(SVG_NS, 'circle');
            singleDot.setAttribute('cx', seriesPts[0].x.toFixed(1));
            singleDot.setAttribute('cy', seriesPts[0].y.toFixed(1));
            singleDot.setAttribute('r', '3.1');
            singleDot.setAttribute('class', 'sstep-series-single-dot');
            patchStyleVar(singleDot, '--sstep-series-color', seriesColor);
            multiLineGroup.appendChild(singleDot);
          } else {
            const seriesLineD = buildSplinePath(seriesPts);
            const firstX = seriesPts[0].x.toFixed(1);
            const lastX = seriesPts[seriesPts.length - 1].x.toFixed(1);

            const mArea = document.createElementNS(SVG_NS, 'path');
            mArea.setAttribute('class', 'sstep-multi-area');
            mArea.setAttribute(
              'd',
              `${seriesLineD} L ${lastX} ${BOTTOM_Y} L ${firstX} ${BOTTOM_Y} Z`
            );
            patchStyleVar(mArea, '--sstep-series-color', seriesColor);
            multiAreaGroup.appendChild(mArea);

            const mLine = document.createElementNS(SVG_NS, 'path');
            mLine.setAttribute('class', 'sstep-fit-line');
            mLine.setAttribute('fill', 'none');
            mLine.setAttribute('d', seriesLineD);
            patchStyleVar(mLine, '--sstep-fit-accent', seriesColor);
            multiLineGroup.appendChild(mLine);

            if (seriesPts.length <= 36) {
              for (const pt of seriesPts) {
                const dot = document.createElementNS(SVG_NS, 'circle');
                dot.setAttribute('cx', pt.x.toFixed(1));
                dot.setAttribute('cy', pt.y.toFixed(1));
                dot.setAttribute('r', seriesPts.length > 20 ? '1.7' : '2.1');
                dot.setAttribute('class', 'sstep-node-dot');
                patchStyleVar(dot, '--dot-stroke', seriesColor);
                dotsGroup.appendChild(dot);
              }
            }
          }
        }
      } else {
        if (validPoints.length === 0) {
          patchAttr(linePath, 'd', '');
          patchAttr(areaPath, 'd', '');
        } else if (validPoints.length === 1) {
          const yStr = validPoints[0].y.toFixed(1);
          const lineD = `M ${leftX.toFixed(1)} ${yStr} L ${rightX.toFixed(1)} ${yStr}`;
          patchAttr(linePath, 'd', lineD);
          patchAttr(
            areaPath,
            'd',
            `${lineD} L ${rightX.toFixed(1)} ${BOTTOM_Y} L ${leftX.toFixed(1)} ${BOTTOM_Y} Z`
          );
        } else {
          const lineD = buildSplinePath(validPoints);
          const firstX = validPoints[0].x.toFixed(1);
          const lastX = validPoints[validPoints.length - 1].x.toFixed(1);
          patchAttr(linePath, 'd', lineD);
          patchAttr(areaPath, 'd', `${lineD} L ${lastX} ${BOTTOM_Y} L ${firstX} ${BOTTOM_Y} Z`);
        }

        if (points.length <= 64) {
          for (const pt of points) {
            const dot = document.createElementNS(SVG_NS, 'circle');
            dot.setAttribute('cx', pt.x.toFixed(1));
            dot.setAttribute('cy', pt.y.toFixed(1));
            if (pt.valid) {
              dot.setAttribute('r', points.length > 36 ? '1.8' : '2.3');
              dot.setAttribute('class', 'sstep-node-dot');
              patchStyleVar(
                dot,
                '--dot-stroke',
                modelColorMap.size > 1 ? pt.dotColor : accentColor
              );
            } else {
              dot.setAttribute('r', '1.6');
              dot.setAttribute('class', 'sstep-node-dot is-skipped');
            }
            dotsGroup.appendChild(dot);
          }
        }
      }

      const tickIndices = computeStepTickIndices(points.length);
      while (xAxisEl.firstChild) xAxisEl.removeChild(xAxisEl.firstChild);
      tickElsByIdx = new Map();
      for (let i = 0; i < tickIndices.length; i++) {
        const tIdx = tickIndices[i];
        const pt = points[tIdx];
        if (!pt) continue;
        const isFirst = !isSingle && i === 0;
        const isLast = !isSingle && i === tickIndices.length - 1;
        const pct = isFirst ? 0 : isLast ? 100 : (pt.x / viewW) * 100;
        const tickEl = h('span', {
          className: `trend-x-tick text-mono${isFirst ? ' is-start' : isLast ? ' is-end' : ''}`,
          text: pt.stepTag,
          title: `${pt.stepTag} · ${pt.modelText}`,
        });
        patchStyleVar(tickEl, '--tick-x', `${pct.toFixed(2)}%`);
        tickEl.onclick = () => showHoverAt(tIdx);
        xAxisEl.appendChild(tickEl);
        tickElsByIdx.set(tIdx, tickEl);
      }

      while (modelLegendEl.firstChild) modelLegendEl.removeChild(modelLegendEl.firstChild);
      if (isMultiCompare) {
        patchAttr(modelLegendEl, 'hidden', false);
        for (const gk of targetKeys) {
          const colorVar = modelColorMap.get(gk) || accentColor;
          const swatch = h('span', { className: 'sstep-legend-line' });
          patchStyleVar(swatch, '--swatch-bg', colorVar);
          const stStat = perModelStats.get(gk);
          const baseLabel = modelLabelByGroup.get(gk) || gk;
          let summarySuffix = chartL10n('ไม่มีตัวอย่าง', 'No sample');
          if (stStat && stStat.count > 0) {
            if (metric === 'totalTokens') {
              summarySuffix = formatTokens(stStat.cumTok);
            } else if (metric === 'context') {
              summarySuffix = `${chartL10n('สูงสุด', 'Peak')} ${formatTokens(stStat.max)}`;
            } else if (metric === 'tps' || metric === 'ttft') {
              summarySuffix = formatChartMetricCompact(metric, stStat.sum / stStat.count);
            } else if (metric === 'cost') {
              summarySuffix = formatUsd(stStat.cumCost, {
                precise: stStat.cumCost > 0 && stStat.cumCost < 0.1,
              });
            }
          }
          modelLegendEl.appendChild(
            h('span', { className: 'sstep-legend-item' }, [
              swatch,
              h('span', { text: `${baseLabel} (${summarySuffix})` }),
            ])
          );
        }
      } else {
        const showPooledDotLegend = points.length <= 64 && modelColorMap.size > 1;
        patchAttr(modelLegendEl, 'hidden', !showPooledDotLegend);
        if (showPooledDotLegend) {
          for (const [gk, colorVar] of modelColorMap.entries()) {
            const swatch = h('span', { className: 'sstep-legend-dot' });
            patchStyleVar(swatch, '--swatch-bg', colorVar);
            modelLegendEl.appendChild(
              h('span', { className: 'sstep-legend-item' }, [
                swatch,
                h('span', { text: modelLabelByGroup.get(gk) || gk }),
              ])
            );
          }
        }
      }
    }

    if (peakIdx >= 0 && validPoints.length > 0) {
      const peakPt = points[peakIdx];
      patchText(
        peakPill,
        `${chartL10n('สูงสุด', 'Peak')} ${peakPt.stepTag} · ${formatChartMetricCompact(metric, peakPt.value)}`
      );
      patchStyleVar(peakPill, '--sstep-accent', isMultiCompare ? peakPt.dotColor : accentColor);
      const pctLeft = Math.max(14, Math.min(86, (peakPt.x / viewW) * 100));
      patchStyleVar(peakPill, '--peak-x', `${pctLeft.toFixed(1)}%`);
      if (hoveredIdx < 0) patchAttr(peakPill, 'hidden', false);
    } else {
      patchAttr(peakPill, 'hidden', true);
    }

    if (hoveredIdx >= points.length) {
      clearHover();
    } else if (hoveredIdx >= 0) {
      showHoverAt(hoveredIdx);
    }

    let summaryBadge = `${matchedSteps.length}${chartL10n(' Step', ' steps')}`;
    const activeCompareCount = isMultiCompare ? targetKeys.length : 1;
    const multiPrefix = isMultiCompare
      ? chartL10n(`${activeCompareCount} โมเดล · `, `${activeCompareCount} models · `)
      : '';
    if (metric === 'totalTokens') {
      summaryBadge = `${multiPrefix}${chartL10n('รวม', 'Total')} ${formatTokens(runningTokens)}`;
    } else if (metric === 'context') {
      const lastCtx = points[points.length - 1]?.value || 0;
      summaryBadge = isMultiCompare
        ? `${multiPrefix}${chartL10n('สูงสุด', 'Peak')} ${formatTokens(maxVal)}`
        : `${chartL10n('ปัจจุบัน', 'Current')} ${formatTokens(lastCtx)}`;
    } else if (metric === 'tps') {
      summaryBadge =
        validCount > 0
          ? `${multiPrefix}${chartL10n('เฉลี่ย', 'Avg')} ${(validSum / validCount).toFixed(1)} tok/s`
          : chartL10n('ไม่มีตัวอย่างที่ใช้ได้', 'No valid sample');
    } else if (metric === 'ttft') {
      summaryBadge =
        validCount > 0
          ? `${multiPrefix}${chartL10n('เฉลี่ย', 'Avg')} ${(validSum / validCount).toFixed(1)}s`
          : chartL10n('ไม่มีตัวอย่างที่ใช้ได้', 'No valid sample');
    } else if (metric === 'cost') {
      summaryBadge = `${multiPrefix}${chartL10n('รวม', 'Total')} ${formatUsd(runningCost, { precise: runningCost > 0 && runningCost < 0.1 })}`;
    }

    return { summaryBadge };
  }

  return { el: rootEl, update, destroy };
}

/**
 * 95% 1:1 + 
 * - Y 
 * - 
 * - 95% CI y=0 
 * - LOESS, n >= 6 OLS, n <= 5 r R² 
 */
function createModelFitChart() {
  const DEFAULT_VIEW_W = 460;
  const VIEW_H = 136;
  const TOP_Y = 16;
  const BOTTOM_Y = 116;
  const SPAN_Y = BOTTOM_Y - TOP_Y;

  let viewW = DEFAULT_VIEW_W;

  function resolveFitBounds(w) {
    const plotLeft = 2;
    const plotRight = Math.max(plotLeft + 20, w - 2);
    return { plotLeft, plotRight, plotSpanX: plotRight - plotLeft };
  }

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
  svg.setAttribute('class', 'sstep-svg sstep-fit-svg');
  svg.setAttribute('aria-hidden', 'true');

  const gridGroup = document.createElementNS(SVG_NS, 'g');
  gridGroup.setAttribute('class', 'sstep-sci-grid');
  svg.appendChild(gridGroup);

  const axesGroup = document.createElementNS(SVG_NS, 'g');
  axesGroup.setAttribute('class', 'sstep-sci-axes');
  svg.appendChild(axesGroup);

  const multiBandGroup = document.createElementNS(SVG_NS, 'g');
  multiBandGroup.setAttribute('class', 'sstep-multi-band-group');
  svg.appendChild(multiBandGroup);

  const scatterGroup = document.createElementNS(SVG_NS, 'g');
  scatterGroup.setAttribute('class', 'sstep-scatter-group');
  svg.appendChild(scatterGroup);

  const multiCurveGroup = document.createElementNS(SVG_NS, 'g');
  multiCurveGroup.setAttribute('class', 'sstep-multi-curve-group');
  svg.appendChild(multiCurveGroup);

  const ciBandPath = document.createElementNS(SVG_NS, 'path');
  ciBandPath.setAttribute('class', 'sstep-ci-band');
  svg.appendChild(ciBandPath);

  const olsLine = document.createElementNS(SVG_NS, 'line');
  olsLine.setAttribute('class', 'sstep-ols-line');
  olsLine.setAttribute('hidden', 'true');
  svg.appendChild(olsLine);

  const fitPath = document.createElementNS(SVG_NS, 'path');
  fitPath.setAttribute('class', 'sstep-fit-line');
  fitPath.setAttribute('fill', 'none');
  svg.appendChild(fitPath);

  const hoverLine = document.createElementNS(SVG_NS, 'line');
  hoverLine.setAttribute('class', 'trend-hover-line');
  hoverLine.setAttribute('y1', String(TOP_Y));
  hoverLine.setAttribute('y2', String(BOTTOM_Y));
  hoverLine.setAttribute('hidden', 'true');
  svg.appendChild(hoverLine);

  const hoverRawDot = document.createElementNS(SVG_NS, 'circle');
  hoverRawDot.setAttribute('r', '3.0');
  hoverRawDot.setAttribute('class', 'sstep-hover-raw-dot');
  hoverRawDot.setAttribute('hidden', 'true');
  svg.appendChild(hoverRawDot);

  const hoverFitDot = document.createElementNS(SVG_NS, 'circle');
  hoverFitDot.setAttribute('r', '3.1');
  hoverFitDot.setAttribute('class', 'trend-hover-dot');
  hoverFitDot.setAttribute('hidden', 'true');
  svg.appendChild(hoverFitDot);

  const emptyHintEl = h('div', {
    className: 'sstep-empty-hint text-muted',
    text: chartL10n(
      'โมเดลนี้ไม่มีตัวอย่างที่ใช้คำนวณเส้นแนวโน้มได้',
      'No valid regression sample for this model'
    ),
    hidden: true,
  });

  const tipHeadLeft = h('span', { className: 'trend-tip-time text-mono' });
  const tipHeadRight = h('span', { className: 'trend-tip-calls text-mono' });
  const tipMainLeft = h('strong', { className: 'trend-tip-tokens text-mono' });
  const tipMainRight = h('span', { className: 'trend-tip-cost text-mono' });
  const tipSub = h('div', { className: 'trend-tip-sub text-mono', hidden: true });
  const tooltipEl = h('div', { className: 'trend-tooltip', hidden: true }, [
    h('div', { className: 'trend-tip-head' }, [tipHeadLeft, tipHeadRight]),
    h('div', { className: 'trend-tip-main' }, [tipMainLeft, tipMainRight]),
    tipSub,
  ]);

  const fitMethodLabelEl = h('span', { text: chartL10n('LOESS Fit', 'LOESS Fit') });
  const olsLegendLabelEl = h('span', { text: chartL10n('OLS Linear', 'OLS Linear') });
  const olsLegendWrapEl = h('span', { className: 'sstep-fit-legend-ols' }, [
    h('span', { className: 'sstep-fit-swatch is-ols' }),
    olsLegendLabelEl,
  ]);
  const obsLegendLabelEl = h('span', { text: chartL10n('ค่าจริง', 'Observed') });
  const singleLegendEl = h('span', { className: 'sstep-fit-legend' }, [
    h('span', { className: 'sstep-fit-swatch is-scatter' }),
    obsLegendLabelEl,
    h('span', { className: 'sstep-fit-swatch is-curve' }),
    fitMethodLabelEl,
    h('span', { className: 'sstep-fit-swatch is-ci' }),
    h('span', { text: '95% CI' }),
    olsLegendWrapEl,
  ]);
  const multiLegendEl = h('div', { className: 'sstep-model-legend', hidden: true });
  const fitStatsEl = h('span', { className: 'sstep-fit-delta text-mono text-muted' });

  const fitLegendFoot = h('div', { className: 'sstep-fit-foot' }, [
    singleLegendEl,
    multiLegendEl,
    fitStatsEl,
  ]);

  const plotStage = h('div', { className: 'sstep-plot-stage' }, [emptyHintEl, tooltipEl, svg]);
  const rootEl = h('div', { className: 'sstep-chart-wrap' }, [plotStage, fitLegendFoot]);

  let currentSamples = [];
  let currentMetric = 'tps';
  let hoveredIdx = -1;
  let lastSig = '';
  let lastUpdateParams = null;
  let fitCacheMetric = '';
  const fitCache = new Map();

  function reusePublicationFit(key, xs, ys, maxVal, isMultiCompare) {
    const previous = fitCache.get(key);
    if (
      previous && previous.xs.length === xs.length &&
      xs.every((x, i) => x === previous.xs[i] && ys[i] === previous.ys[i])
    ) {
      return previous.result;
    }
    const result = computePublicationFit(xs, ys, {
      minVal: 0,
      maxVal,
      gridSize: isMultiCompare ? 56 : 64,
      span: 0.5,
    });
    fitCache.set(key, { xs, ys, result });
    return result;
  }

  function syncViewWidth() {
    const measured = Math.round(
      plotStage.clientWidth ||
        svg.clientWidth ||
        plotStage.getBoundingClientRect?.()?.width ||
        0
    );
    if (measured >= 160 && measured !== viewW) {
      viewW = measured;
      svg.setAttribute('viewBox', `0 0 ${viewW} ${VIEW_H}`);
      return true;
    }
    return false;
  }

  function showHoverAt(idx) {
    if (idx < 0 || idx >= currentSamples.length) {
      clearHover();
      return;
    }
    hoveredIdx = idx;
    const sp = currentSamples[idx];
    patchAttr(hoverLine, 'hidden', false);
    patchAttr(hoverLine, 'x1', sp.x.toFixed(1));
    patchAttr(hoverLine, 'x2', sp.x.toFixed(1));

    patchAttr(hoverFitDot, 'hidden', false);
    patchAttr(hoverFitDot, 'cx', sp.x.toFixed(1));
    patchAttr(hoverFitDot, 'cy', sp.fitY.toFixed(1));
    patchStyleVar(hoverFitDot, '--hover-dot-color', sp.seriesColor || 'var(--accent-primary)');

    patchAttr(hoverRawDot, 'hidden', false);
    patchAttr(hoverRawDot, 'cx', sp.x.toFixed(1));
    patchAttr(hoverRawDot, 'cy', sp.rawY.toFixed(1));

    patchAttr(tooltipEl, 'hidden', false);
    const stepTimeStr = formatStepDateTime(sp.st?.createdAtMs);
    patchText(tipHeadLeft, stepTimeStr ? `${sp.stepTag} · ${stepTimeStr}` : sp.stepTag);
    patchText(tipHeadRight, sp.modelText);
    patchText(tipMainLeft, `${chartL10n('Fit', 'Fit')} ${formatChartMetricValue(currentMetric, sp.fitVal)}`);
    patchText(tipMainRight, `${chartL10n('ค่าจริง', 'Obs')} ${formatChartMetricValue(currentMetric, sp.rawVal)}`);

    patchAttr(tipSub, 'hidden', false);
    if (sp.compareHint) {
      patchText(tipSub, sp.compareHint);
    } else if (currentSamples.length >= 3 && sp.ciHalf > 0) {
      patchText(
        tipSub,
        `95% CI [${formatChartMetricCompact(currentMetric, sp.ciLow)}, ${formatChartMetricCompact(currentMetric, sp.ciHigh)}]`
      );
    } else {
      const ctxTok = Math.max(0, Number(sp.st?.contextTokens || 0));
      patchText(
        tipSub,
        chartL10n(
          `Context ${formatTokens(ctxTok)} · Cache ${Number(sp.st?.cacheHitPct ?? 0)}%`,
          `Ctx ${formatTokens(ctxTok)} · Cache ${Number(sp.st?.cacheHitPct ?? 0)}%`
        )
      );
    }

    const rawPct = (sp.x / viewW) * 100;
    const clampedPct = Math.max(1, Math.min(99, rawPct));
    patchStyleVar(tooltipEl, '--tip-x', `${clampedPct.toFixed(1)}%`);
    patchStyleVar(tooltipEl, '--tip-shift', `-${clampedPct.toFixed(1)}%`);
  }

  function clearHover() {
    hoveredIdx = -1;
    patchAttr(hoverLine, 'hidden', true);
    patchAttr(hoverFitDot, 'hidden', true);
    patchAttr(hoverRawDot, 'hidden', true);
    patchAttr(tooltipEl, 'hidden', true);
  }

  plotStage.addEventListener('mousemove', (e) => {
    if (!currentSamples.length) return;
    const rect = svg.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * viewW;
    let bestIdx = 0;
    let bestDist = Math.abs(currentSamples[0].x - relX);
    for (let i = 1; i < currentSamples.length; i++) {
      const d = Math.abs(currentSamples[i].x - relX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    showHoverAt(bestIdx);
  });
  plotStage.addEventListener('mouseleave', clearHover);

  let resizeObs = null;
  let onWinResize = null;
  if (typeof ResizeObserver === 'function') {
    resizeObs = new ResizeObserver(() => {
      if (syncViewWidth() && lastUpdateParams) {
        lastSig = '';
        update(lastUpdateParams);
      }
    });
    resizeObs.observe(plotStage);
  } else if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    onWinResize = () => {
      if (syncViewWidth() && lastUpdateParams) {
        lastSig = '';
        update(lastUpdateParams);
      }
    };
    window.addEventListener('resize', onWinResize);
  }

  function destroy() {
    resizeObs?.disconnect();
    resizeObs = null;
    if (onWinResize && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('resize', onWinResize);
      onWinResize = null;
    }
  }

  /**
 * x0 x0 
 */
  function interpolateSeriesGridFit(grid, x0) {
    if (!Array.isArray(grid) || grid.length === 0) return null;
    if (grid.length === 1) {
      return Math.abs(grid[0].x - x0) < 1e-6 ? grid[0].fit : null;
    }
    const gMin = grid[0].x;
    const gMax = grid[grid.length - 1].x;
    if (x0 < gMin - 1e-6 || x0 > gMax + 1e-6) return null;
    if (x0 <= gMin) return grid[0].fit;
    if (x0 >= gMax) return grid[grid.length - 1].fit;
    for (let i = 0; i < grid.length - 1; i++) {
      const a = grid[i];
      const b = grid[i + 1];
      if (x0 >= a.x && x0 <= b.x) {
        const span = b.x - a.x;
        const t = span > 1e-9 ? (x0 - a.x) / span : 0;
        return a.fit + t * (b.fit - a.fit);
      }
    }
    return grid[grid.length - 1].fit;
  }

  /**
 * Y 
 */
  function renderFitAxesAndGrid({ yScale, mapY, mapX, xs, isSingle, plotLeft, plotRight, metric, showAgentPrefix }) {
    while (gridGroup.firstChild) gridGroup.removeChild(gridGroup.firstChild);
    while (axesGroup.firstChild) axesGroup.removeChild(axesGroup.firstChild);

    const xMin = xs[0];
    const xMax = xs[xs.length - 1];

    const xSpine = document.createElementNS(SVG_NS, 'line');
    xSpine.setAttribute('x1', '0');
    xSpine.setAttribute('y1', String(BOTTOM_Y));
    xSpine.setAttribute('x2', String(viewW));
    xSpine.setAttribute('y2', String(BOTTOM_Y));
    xSpine.setAttribute('class', 'sstep-axis-spine');
    axesGroup.appendChild(xSpine);

    for (const tv of yScale.ticks) {
      const ty = mapY(tv);
      if (Math.abs(ty - BOTTOM_Y) > 1.5) {
        const gLine = document.createElementNS(SVG_NS, 'line');
        gLine.setAttribute('x1', '0');
        gLine.setAttribute('y1', ty.toFixed(1));
        gLine.setAttribute('x2', String(viewW));
        gLine.setAttribute('y2', ty.toFixed(1));
        gridGroup.appendChild(gLine);
      }

      const labelEl = document.createElementNS(SVG_NS, 'text');
      labelEl.setAttribute('x', '0');
      labelEl.setAttribute('y', (ty - 3.5).toFixed(1));
      labelEl.setAttribute('text-anchor', 'start');
      labelEl.setAttribute('class', 'sstep-axis-label is-y-inline');
      labelEl.textContent = formatYAxisTick(metric, tv, yScale.step);
      axesGroup.appendChild(labelEl);
    }

    const xTickEntries = [];
    if (isSingle) {
      xTickEntries.push({
        xv: Math.round(xMin),
        tickX: mapX(xMin),
        labelX: mapX(xMin),
        anchor: 'middle',
      });
    } else {
      xTickEntries.push({
        xv: Math.round(xMin),
        tickX: plotLeft,
        labelX: 0,
        anchor: 'start',
      });
      const interiorTicks = computeNiceXStepTicks(xs);
      for (const xv of interiorTicks) {
        if (xv <= xMin || xv >= xMax) continue;
        const tx = mapX(xv);
        if (tx < plotLeft + 38 || tx > plotRight - 38) continue;
        xTickEntries.push({
          xv,
          tickX: tx,
          labelX: tx,
          anchor: 'middle',
        });
      }
      xTickEntries.push({
        xv: Math.round(xMax),
        tickX: plotRight,
        labelX: viewW,
        anchor: 'end',
      });
    }

    for (const xt of xTickEntries) {
      const tickMark = document.createElementNS(SVG_NS, 'line');
      tickMark.setAttribute('x1', xt.tickX.toFixed(1));
      tickMark.setAttribute('y1', String(BOTTOM_Y));
      tickMark.setAttribute('x2', xt.tickX.toFixed(1));
      tickMark.setAttribute('y2', (BOTTOM_Y + 3.2).toFixed(1));
      tickMark.setAttribute('class', 'sstep-axis-tick');
      axesGroup.appendChild(tickMark);

      const labelEl = document.createElementNS(SVG_NS, 'text');
      labelEl.setAttribute('x', xt.labelX.toFixed(1));
      labelEl.setAttribute('y', (BOTTOM_Y + 13.5).toFixed(1));
      labelEl.setAttribute('text-anchor', xt.anchor);
      labelEl.setAttribute('class', 'sstep-axis-label');
      labelEl.textContent = showAgentPrefix ? `${xt.xv}` : `#${xt.xv}`;
      axesGroup.appendChild(labelEl);
    }
  }

  /**
   * @param {{
   *   steps: Array<object>,
   *   modelGroupKey?: string,
   *   modelGroupKeys?: string[]|null,
   *   modelColorByGroup?: Map<string, string>|null,
   *   metric: 'tps'|'ttft'|'cache'|'cost',
   *   showAgentPrefix?: boolean,
   *   displaySettings?: object,
   * }} params
   * @returns {{ sampleCount: number, summaryBadge: string }}
   */
  function update({
    steps = [],
    modelGroupKey = '__all__',
    modelGroupKeys = null,
    modelColorByGroup = null,
    metric = 'tps',
    showAgentPrefix = false,
    displaySettings = {},
  } = {}) {
    lastUpdateParams = {
      steps,
      modelGroupKey,
      modelGroupKeys,
      modelColorByGroup,
      metric,
      showAgentPrefix,
      displaySettings,
    };
    currentMetric = metric;
    syncViewWidth();
    patchText(
      emptyHintEl,
      chartL10n(
        'โมเดลนี้ไม่มีตัวอย่างที่ใช้คำนวณเส้นแนวโน้มได้',
        'No valid regression sample for this model'
      )
    );
    patchText(olsLegendLabelEl, chartL10n('OLS Linear', 'OLS Linear'));
    patchText(obsLegendLabelEl, chartL10n('ค่าจริง', 'Observed'));

    patchStyleVar(rootEl, '--sstep-fit-accent', 'var(--ctx-cached)');

    const rawKeys =
      Array.isArray(modelGroupKeys) && modelGroupKeys.length > 0
        ? modelGroupKeys
        : [modelGroupKey || '__all__'];
    const isPooledAll = rawKeys.includes('__all__');
    const targetKeys = isPooledAll
      ? ['__all__']
      : Array.from(new Set(rawKeys.map((k) => String(k || '')).filter(Boolean)));
    const targetKeySet = new Set(targetKeys);
    const isMultiCompare = !isPooledAll && targetKeys.length >= 2;

    const matchedItems = [];
    let prevXVal = -Infinity;
    for (let idx = 0; idx < steps.length; idx++) {
      const st = steps[idx];
      if (!st || typeof st !== 'object') continue;
      let globalX = showAgentPrefix ? idx + 1 : Number(st.stepIndex ?? idx + 1);
      if (!Number.isFinite(globalX) || globalX <= prevXVal) {
        globalX = prevXVal === -Infinity ? idx + 1 : prevXVal + 1;
      }
      prevXVal = globalX;

      const gk = getStepModelGroupKey(st);
      if (!isPooledAll && !targetKeySet.has(gk)) {
        continue;
      }
      let valid = false;
      let rawVal = 0;
      if (metric === 'tps') {
        valid = !st.isCompactionStep && Number.isFinite(st.tokPerSec) && st.tokPerSec > 0;
        rawVal = valid ? Number(st.tokPerSec) : 0;
      } else if (metric === 'ttft') {
        valid = !st.isCompactionStep && Number.isFinite(st.ttftSec) && st.ttftSec >= 0;
        rawVal = valid ? Number(st.ttftSec) : 0;
      } else if (metric === 'cache') {
        valid = !st.isCompactionStep && Number.isFinite(st.cacheHitPct) && st.cacheHitPct >= 0;
        rawVal = valid ? Number(st.cacheHitPct) : 0;
      } else if (metric === 'cost') {
        valid = Number.isFinite(Number(st.costUsd)) && Number(st.costUsd) >= 0;
        rawVal = valid ? Number(st.costUsd) : 0;
      }
      if (valid) {
        const disp = resolveModelDisplayInfo(st, displaySettings, { fallback: '—' });
        matchedItems.push({
          st,
          gk,
          xVal: globalX,
          rawVal,
          stepTag: formatStepAxisTag(st, showAgentPrefix),
          modelText: disp.text.replace(/·(?:บีบอัด|Cmp|Compact)\s*$/iu, '').trim() || disp.text,
        });
      }
    }

    if (fitCacheMetric !== metric) {
      fitCache.clear();
      fitCacheMetric = metric;
    }
    for (const key of fitCache.keys()) {
      if (isMultiCompare ? !targetKeySet.has(key) : key !== null) fitCache.delete(key);
    }

    if (matchedItems.length === 0) {
      fitCache.clear();
      currentSamples = [];
      lastSig = 'empty';
      patchAttr(ciBandPath, 'd', '');
      patchAttr(fitPath, 'd', '');
      patchAttr(olsLine, 'hidden', true);
      while (multiBandGroup.firstChild) multiBandGroup.removeChild(multiBandGroup.firstChild);
      while (multiCurveGroup.firstChild) multiCurveGroup.removeChild(multiCurveGroup.firstChild);
      while (gridGroup.firstChild) gridGroup.removeChild(gridGroup.firstChild);
      while (axesGroup.firstChild) axesGroup.removeChild(axesGroup.firstChild);
      while (scatterGroup.firstChild) scatterGroup.removeChild(scatterGroup.firstChild);
      patchAttr(singleLegendEl, 'hidden', false);
      patchAttr(multiLegendEl, 'hidden', true);
      patchAttr(emptyHintEl, 'hidden', false);
      patchText(fitStatsEl, 'n = 0');
      clearHover();
      return { sampleCount: 0, summaryBadge: chartL10n('0 ตัวอย่าง', '0 samples') };
    }

    patchAttr(emptyHintEl, 'hidden', true);
    const minBound = 0;
    const maxBound = metric === 'cache' ? 100 : Infinity;

    // A >= 2
    if (isMultiCompare) {
      const seriesList = [];
      for (let kIdx = 0; kIdx < targetKeys.length; kIdx++) {
        const key = targetKeys[kIdx];
        const items = matchedItems.filter((it) => it.gk === key);
        if (items.length === 0) continue;
        const xs = items.map((d) => d.xVal);
        const rawYs = items.map((d) => d.rawVal);
        const pubFit = reusePublicationFit(key, xs, rawYs, maxBound, true);
        const colorVar =
          modelColorByGroup?.get(key) || MODEL_COLOR_VARS[kIdx % MODEL_COLOR_VARS.length];
        seriesList.push({
          key,
          label: items[0].modelText || key,
          colorVar,
          items,
          xs,
          rawYs,
          pubFit,
        });
      }

      patchAttr(singleLegendEl, 'hidden', true);
      patchAttr(multiLegendEl, 'hidden', false);
      patchAttr(ciBandPath, 'd', '');
      patchAttr(fitPath, 'd', '');
      patchAttr(olsLine, 'hidden', true);

      const allXs = matchedItems.map((d) => d.xVal);
      let dataMin = Infinity;
      let dataMax = -Infinity;
      for (const s of seriesList) {
        for (const v of s.rawYs) {
          if (v < dataMin) dataMin = v;
          if (v > dataMax) dataMax = v;
        }
        for (const g of s.pubFit.grid) {
          if (g.ciLow < dataMin) dataMin = g.ciLow;
          if (g.ciHigh > dataMax) dataMax = g.ciHigh;
        }
      }

      const yScale = computeNiceYScale(dataMin, dataMax, {
        minBound,
        maxBound,
        tickCount: 4,
      });
      const yRange = Math.max(1e-9, yScale.max - yScale.min);
      const mapY = (v) =>
        BOTTOM_Y - ((clampValue(v, yScale.min, yScale.max) - yScale.min) / yRange) * SPAN_Y;

      const { plotLeft, plotRight, plotSpanX } = resolveFitBounds(viewW);
      const xMin = allXs[0];
      const xMax = allXs[allXs.length - 1];
      const isSingle = matchedItems.length === 1 || xMax - xMin <= 1e-9;
      const mapX = (xv) =>
        isSingle
          ? (plotLeft + plotRight) / 2
          : plotLeft + ((xv - xMin) / (xMax - xMin)) * plotSpanX;

      const combinedSamples = [];
      for (const s of seriesList) {
        const sSamples = s.items.map((item, i) => {
          const x = mapX(item.xVal);
          const rawY = mapY(item.rawVal);
          const fitVal = s.pubFit.sampleFits[i];
          const fitY = mapY(fitVal);
          const peerParts = [];
          for (const other of seriesList) {
            if (other.key === s.key) continue;
            const interp = interpolateSeriesGridFit(other.pubFit.grid, item.xVal);
            if (interp !== null) {
              peerParts.push(`${other.label} ${formatChartMetricCompact(metric, interp)}`);
            } else {
              peerParts.push(
                `${other.label} ${chartL10n('เฉลี่ย', 'Avg')} ${formatChartMetricCompact(metric, other.pubFit.mean)}`
              );
            }
          }
          return {
            ...item,
            x,
            rawY,
            fitVal,
            fitY,
            ciLow: s.pubFit.sampleCiLow[i],
            ciHigh: s.pubFit.sampleCiHigh[i],
            ciHalf: s.pubFit.sampleCiHalf[i],
            seriesColor: s.colorVar,
            compareHint:
              peerParts.length > 0
                ? `${chartL10n('เปรียบเทียบ', 'Compare')}: ${peerParts.join(' · ')}`
                : '',
          };
        });
        s.samples = sSamples;
        combinedSamples.push(...sSamples);
      }
      combinedSamples.sort((a, b) => a.x - b.x || a.xVal - b.xVal);
      currentSamples = combinedSamples;

      const sig =
        `${getEffectiveLocale()}|multi|${viewW}|${targetKeys.join(',')}|${metric}|${showAgentPrefix}|${yScale.min.toFixed(4)}|${yScale.max.toFixed(4)}|` +
        seriesList
          .map(
            (s) =>
              `${s.key}:${s.colorVar}:` +
              s.samples.map((p) => `${p.xVal}:${p.rawVal.toFixed(3)}:${p.fitVal.toFixed(3)}`).join(',')
          )
          .join('||');

      if (sig !== lastSig) {
        lastSig = sig;
        renderFitAxesAndGrid({
          yScale,
          mapY,
          mapX,
          xs: allXs,
          isSingle,
          plotLeft,
          plotRight,
          metric,
          showAgentPrefix,
        });

        while (multiBandGroup.firstChild) multiBandGroup.removeChild(multiBandGroup.firstChild);
        while (scatterGroup.firstChild) scatterGroup.removeChild(scatterGroup.firstChild);
        while (multiCurveGroup.firstChild) multiCurveGroup.removeChild(multiCurveGroup.firstChild);

        const dotRadius =
          combinedSamples.length > 80 ? '1.8' : combinedSamples.length > 36 ? '2.1' : '2.4';

        for (const s of seriesList) {
          for (const sp of s.samples) {
            const dot = document.createElementNS(SVG_NS, 'circle');
            dot.setAttribute('cx', sp.x.toFixed(1));
            dot.setAttribute('cy', sp.rawY.toFixed(1));
            dot.setAttribute('r', dotRadius);
            dot.setAttribute('class', 'sstep-scatter-dot is-multi');
            patchStyleVar(dot, '--sstep-fit-accent', s.colorVar);
            scatterGroup.appendChild(dot);
          }

          if (s.samples.length === 1) {
            const sp = s.samples[0];
            const segHalf = Math.min(12, plotSpanX * 0.04);
            const x1 = Math.max(plotLeft, sp.x - segHalf).toFixed(1);
            const x2 = Math.min(plotRight, sp.x + segHalf).toFixed(1);
            const yStr = sp.fitY.toFixed(1);
            const lineEl = document.createElementNS(SVG_NS, 'path');
            lineEl.setAttribute('class', 'sstep-fit-line');
            lineEl.setAttribute('fill', 'none');
            lineEl.setAttribute('d', `M ${x1} ${yStr} L ${x2} ${yStr}`);
            patchStyleVar(lineEl, '--sstep-fit-accent', s.colorVar);
            multiCurveGroup.appendChild(lineEl);
          } else {
            const gridPts = s.pubFit.grid.map((g) => ({
              x: mapX(g.x),
              fitY: mapY(g.fit),
              lowY: mapY(g.ciLow),
              highY: mapY(g.ciHigh),
            }));

            if (s.samples.length >= 3) {
              let bandD = `M ${gridPts[0].x.toFixed(1)} ${gridPts[0].highY.toFixed(1)}`;
              for (let i = 1; i < gridPts.length; i++) {
                bandD += ` L ${gridPts[i].x.toFixed(1)} ${gridPts[i].highY.toFixed(1)}`;
              }
              for (let i = gridPts.length - 1; i >= 0; i--) {
                bandD += ` L ${gridPts[i].x.toFixed(1)} ${gridPts[i].lowY.toFixed(1)}`;
              }
              bandD += ' Z';
              const bandEl = document.createElementNS(SVG_NS, 'path');
              bandEl.setAttribute('class', 'sstep-ci-band is-multi');
              bandEl.setAttribute('d', bandD);
              patchStyleVar(bandEl, '--sstep-fit-accent', s.colorVar);
              multiBandGroup.appendChild(bandEl);
            }

            const curveEl = document.createElementNS(SVG_NS, 'path');
            curveEl.setAttribute('class', 'sstep-fit-line');
            curveEl.setAttribute('fill', 'none');
            curveEl.setAttribute(
              'd',
              buildPolylinePath(gridPts.map((p) => ({ x: p.x, y: p.fitY })))
            );
            patchStyleVar(curveEl, '--sstep-fit-accent', s.colorVar);
            multiCurveGroup.appendChild(curveEl);
          }
        }

        while (multiLegendEl.firstChild) multiLegendEl.removeChild(multiLegendEl.firstChild);
        for (const s of seriesList) {
          const swatch = h('span', { className: 'sstep-legend-line' });
          patchStyleVar(swatch, '--swatch-bg', s.colorVar);
          multiLegendEl.appendChild(
            h('span', { className: 'sstep-legend-item' }, [
              swatch,
              h('span', {
                text: `${s.label} (${formatChartMetricCompact(metric, s.pubFit.mean)})`,
              }),
            ])
          );
        }
      }

      const r2SummaryTitle = seriesList
        .map((s) => {
          const rSign = s.pubFit.r >= 0 ? '+' : '';
          return `${s.label}: n=${s.samples.length}, r=${rSign}${s.pubFit.r.toFixed(2)}, R²=${s.pubFit.r2.toFixed(2)}`;
        })
        .join(' | ');
      patchText(
        fitStatsEl,
        seriesList.length <= 2
          ? seriesList.map((s) => `R²=${s.pubFit.r2.toFixed(2)}`).join(' · ')
          : chartL10n(
              `${seriesList.length} เส้นแนวโน้ม`,
              `${seriesList.length} fits`
            )
      );
      patchAttr(fitStatsEl, 'title', r2SummaryTitle);

      if (hoveredIdx >= currentSamples.length) {
        clearHover();
      } else if (hoveredIdx >= 0) {
        showHoverAt(hoveredIdx);
      }

      return {
        sampleCount: combinedSamples.length,
        summaryBadge: chartL10n(
          `${combinedSamples.length} Step · เทียบ ${seriesList.length} โมเดล`,
          `${combinedSamples.length} steps · ${seriesList.length} models`
        ),
      };
    }

    // Mode B: single model or combined aggregate curve
    while (multiBandGroup.firstChild) multiBandGroup.removeChild(multiBandGroup.firstChild);
    while (multiCurveGroup.firstChild) multiCurveGroup.removeChild(multiCurveGroup.firstChild);
    patchAttr(singleLegendEl, 'hidden', false);
    patchAttr(multiLegendEl, 'hidden', true);

    const filtered = matchedItems;
    const xs = filtered.map((d) => d.xVal);
    const rawYs = filtered.map((d) => d.rawVal);
    const pubFit = reusePublicationFit(null, xs, rawYs, maxBound, false);

    patchText(
      fitMethodLabelEl,
      pubFit.method === 'LOESS'
        ? chartL10n('LOESS Fit', 'LOESS Fit')
        : chartL10n('OLS Regression', 'OLS Regression')
    );
    patchAttr(olsLegendWrapEl, 'hidden', filtered.length < 6);

    let dataMin = Infinity;
    let dataMax = -Infinity;
    for (let i = 0; i < filtered.length; i++) {
      if (rawYs[i] < dataMin) dataMin = rawYs[i];
      if (rawYs[i] > dataMax) dataMax = rawYs[i];
    }
    for (const g of pubFit.grid) {
      if (g.ciLow < dataMin) dataMin = g.ciLow;
      if (g.ciHigh > dataMax) dataMax = g.ciHigh;
    }

    const yScale = computeNiceYScale(dataMin, dataMax, {
      minBound,
      maxBound,
      tickCount: 4,
    });
    const yRange = Math.max(1e-9, yScale.max - yScale.min);
    const mapY = (v) =>
      BOTTOM_Y - ((clampValue(v, yScale.min, yScale.max) - yScale.min) / yRange) * SPAN_Y;

    const { plotLeft, plotRight, plotSpanX } = resolveFitBounds(viewW);
    const xMin = xs[0];
    const xMax = xs[xs.length - 1];
    const isSingle = filtered.length === 1 || xMax - xMin <= 1e-9;
    const mapX = (xv) =>
      isSingle
        ? (plotLeft + plotRight) / 2
        : plotLeft + ((xv - xMin) / (xMax - xMin)) * plotSpanX;

    const samples = filtered.map((item, i) => {
      const x = mapX(item.xVal);
      const rawY = mapY(item.rawVal);
      const fitVal = pubFit.sampleFits[i];
      const fitY = mapY(fitVal);
      return {
        ...item,
        x,
        rawY,
        fitVal,
        fitY,
        ciLow: pubFit.sampleCiLow[i],
        ciHigh: pubFit.sampleCiHigh[i],
        ciHalf: pubFit.sampleCiHalf[i],
        seriesColor: 'var(--accent-primary)',
        compareHint: '',
      };
    });
    currentSamples = samples;

    const sig =
      `${getEffectiveLocale()}|single|${viewW}|${targetKeys[0]}|${metric}|${showAgentPrefix}|${yScale.min.toFixed(4)}|${yScale.max.toFixed(4)}|` +
      samples.map((s) => `${s.xVal}:${s.rawVal.toFixed(4)}:${s.fitVal.toFixed(4)}`).join('|');

    if (sig !== lastSig) {
      lastSig = sig;
      renderFitAxesAndGrid({
        yScale,
        mapY,
        mapX,
        xs,
        isSingle,
        plotLeft,
        plotRight,
        metric,
        showAgentPrefix,
      });

      
      while (scatterGroup.firstChild) scatterGroup.removeChild(scatterGroup.firstChild);
      const dotRadius = samples.length > 80 ? '1.8' : samples.length > 36 ? '2.1' : '2.4';
      for (const s of samples) {
        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', s.x.toFixed(1));
        dot.setAttribute('cy', s.rawY.toFixed(1));
        dot.setAttribute('r', dotRadius);
        dot.setAttribute('class', 'sstep-scatter-dot');
        scatterGroup.appendChild(dot);
      }

      // 3. 95% CI X
      if (isSingle) {
        const yStr = samples[0].fitY.toFixed(1);
        patchAttr(fitPath, 'd', `M ${plotLeft.toFixed(1)} ${yStr} L ${plotRight.toFixed(1)} ${yStr}`);
        patchAttr(ciBandPath, 'd', '');
        patchAttr(olsLine, 'hidden', true);
      } else {
        const gridPts = pubFit.grid.map((g) => ({
          x: mapX(g.x),
          fitY: mapY(g.fit),
          lowY: mapY(g.ciLow),
          highY: mapY(g.ciHigh),
        }));

        patchAttr(
          fitPath,
          'd',
          buildPolylinePath(gridPts.map((p) => ({ x: p.x, y: p.fitY })))
        );

        if (samples.length >= 3) {
          let bandD = `M ${gridPts[0].x.toFixed(1)} ${gridPts[0].highY.toFixed(1)}`;
          for (let i = 1; i < gridPts.length; i++) {
            bandD += ` L ${gridPts[i].x.toFixed(1)} ${gridPts[i].highY.toFixed(1)}`;
          }
          for (let i = gridPts.length - 1; i >= 0; i--) {
            bandD += ` L ${gridPts[i].x.toFixed(1)} ${gridPts[i].lowY.toFixed(1)}`;
          }
          bandD += ' Z';
          patchAttr(ciBandPath, 'd', bandD);
        } else {
          patchAttr(ciBandPath, 'd', '');
        }

        const showOlsRef = samples.length >= 6;
        patchAttr(olsLine, 'hidden', !showOlsRef);
        if (showOlsRef) {
          const olsStartVal = clampValue(pubFit.intercept + pubFit.slope * xMin, minBound, maxBound);
          const olsEndVal = clampValue(pubFit.intercept + pubFit.slope * xMax, minBound, maxBound);
          patchAttr(olsLine, 'x1', plotLeft.toFixed(1));
          patchAttr(olsLine, 'y1', mapY(olsStartVal).toFixed(1));
          patchAttr(olsLine, 'x2', plotRight.toFixed(1));
          patchAttr(olsLine, 'y2', mapY(olsEndVal).toFixed(1));
        }
      }
    }

    const summaryBadge = chartL10n(
      `${samples.length} Step · เฉลี่ย ${formatChartMetricCompact(metric, pubFit.mean)}`,
      `${samples.length} steps · Avg ${formatChartMetricCompact(metric, pubFit.mean)}`
    );
    if (samples.length >= 2) {
      const rSign = pubFit.r >= 0 ? '+' : '';
      const slopeSign = pubFit.slope >= 0 ? '+' : '';
      patchText(fitStatsEl, `r = ${rSign}${pubFit.r.toFixed(2)} · R² = ${pubFit.r2.toFixed(2)}`);
      patchAttr(
        fitStatsEl,
        'title',
        `OLS: y = ${slopeSign}${pubFit.slope.toFixed(3)}x + ${pubFit.intercept.toFixed(2)} · ${chartL10n('Sample SD', 'Sample SD')} = ±${pubFit.sd.toFixed(2)}`
      );
    } else {
      patchText(fitStatsEl, `n = ${samples.length}`);
      patchAttr(fitStatsEl, 'title', '');
    }

    if (hoveredIdx >= samples.length) {
      clearHover();
    } else if (hoveredIdx >= 0) {
      showHoverAt(hoveredIdx);
    }

    return { sampleCount: samples.length, summaryBadge };
  }

  return { el: rootEl, update, destroy };
}

// --- src/registries/metricRegistry.js ---
/**
 * @fileoverview Decoupled Metric Registry (`metricRegistry.js`).
 * Centralizes presentation & option metadata for:
 * 1. Topbar / Composer Capsule Slots (1..5 items out of 13 metrics)
 * 2. Live Overview / Hover First-Row Metric Matrix (1..4 items out of 9 metrics)
 */


const CAPSULE_METRIC_KEYS = Object.freeze([
  'gemini_cycle',
  'context',
  'gemini_5h',
  'gemini_weekly',
  'claude_cycle',
  'claude_5h',
  'claude_weekly',
  'tps',
  'ttft',
  'avg_tps',
  'cost',
  'session_cost',
  'cache_hit',
  'session_tokens',
  'quota_auto',
]);

const OVERVIEW_METRIC_KEYS = Object.freeze([
  'tps',
  'ttft',
  'avg_tps',
  'step_cost',
  'session_cost',
  'cache_hit',
  'session_tokens',
  'context_usage',
  'quota_tightest',
]);

const THIRD_PARTY_FAMILY_RE = /claude|gpt|anthropic|openai|3p|sonnet|opus|haiku/i;

function getCapsuleMetricOptions() {
  return CAPSULE_METRIC_KEYS.map((key) => ({
    value: key,
    label: t(`capMetric.${key}`),
  }));
}

function getOverviewMetricOptions() {
  return OVERVIEW_METRIC_KEYS.map((key) => ({
    value: key,
    label: t(`ovMetric.${key}`),
  }));
}

function resolveQuotaCapsuleSummary(quotas) {
  if (!quotas) return null;
  const activePool = quotas.activePool;
  const weekly = quotas.weekly;
  const pools = Array.isArray(quotas.pools) ? quotas.pools : [];
  const candidates = [];
  const defaultPoolName = 'Active Pool';
  const wkTag = 'Wk';

  if (activePool && Number.isFinite(Number(activePool.remainingPct))) {
    candidates.push({
      pct: Number(activePool.remainingPct),
      label: activePool.poolLabel || activePool.family || defaultPoolName,
      windowTag: '5h',
    });
  }
  if (activePool && Number.isFinite(Number(activePool.weeklyRemainingPct))) {
    candidates.push({
      pct: Number(activePool.weeklyRemainingPct),
      label: activePool.poolLabel || activePool.family || defaultPoolName,
      windowTag: wkTag,
    });
  }
  if (!candidates.length && weekly && Number.isFinite(Number(weekly.remainingPct))) {
    candidates.push({
      pct: Number(weekly.remainingPct),
      label: weekly.poolFamily || (isThaiLocale() ? 'รายสัปดาห์' : 'Weekly'),
      windowTag: wkTag,
    });
  }
  if (!candidates.length && pools.length > 0) {
    for (const p of pools) {
      const pLabel = p?.poolLabel || p?.family || defaultPoolName;
      if (p && Number.isFinite(Number(p.remainingPct))) {
        candidates.push({ pct: Number(p.remainingPct), label: pLabel, windowTag: '5h' });
      }
      if (p && Number.isFinite(Number(p.weeklyRemainingPct))) {
        candidates.push({ pct: Number(p.weeklyRemainingPct), label: pLabel, windowTag: wkTag });
      }
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => a.pct - b.pct);
  const tightest = candidates[0];
  const runnerUp = candidates.length > 1 ? candidates[1] : null;
  const rounded = Math.max(0, Math.min(100, Math.round(tightest.pct)));
  const exactPct = Math.max(0, Math.min(100, +Number(tightest.pct).toFixed(2)));
  const runnerPct = runnerUp ? Math.max(0, Math.min(100, Math.round(runnerUp.pct))) : null;
  const subLabelText = runnerUp
    ? runnerUp.label === tightest.label
      ? `${tightest.label} ${tightest.windowTag} · ${runnerUp.windowTag} ${runnerPct}%`
      : `${tightest.label} ${tightest.windowTag} · ${runnerUp.label} ${runnerUp.windowTag} ${runnerPct}%`
    : `${tightest.label} · ${tightest.windowTag}`;
  return {
    roundedPct: rounded,
    exactPct,
    shortText: t('capsule.quotaLeft', { pct: rounded }),
    subLabelText,
    detailText: candidates
      .map((c) => {
        const cPct = Math.max(0, Math.min(100, Math.round(c.pct)));
        return `${c.label} ${c.windowTag} ${t('capsule.quotaLeft', { pct: cPct })}`;
      })
      .join(' · '),
  };
}

/**
 * Gemini Claude & GPT 5h 
 *
 * @param {object|null|undefined} quotas
 * @param {'gemini_5h'|'gemini_weekly'|'claude_5h'|'claude_weekly'} slotKey
 * @returns {{ roundedPct: number, shortText: string } | null}
 */
function resolveSpecificQuotaSlotSummary(quotas, slotKey) {
  if (!quotas) return null;
  const pools = Array.isArray(quotas.pools) ? quotas.pools : [];
  const activePool = quotas.activePool || null;
  const isClaude = slotKey.startsWith('claude_');
  const isWeekly = slotKey.endsWith('_weekly');
  let rawPct = null;

  if (isClaude) {
    const claudePool =
      pools.find((p) => p?.poolKey === 'Claude & GPT') ||
      pools.find((p) => THIRD_PARTY_FAMILY_RE.test(String(p?.poolKey || p?.poolLabel || '')));
    const cand = isWeekly ? claudePool?.weeklyRemainingPct : claudePool?.remainingPct;
    if (cand != null && Number.isFinite(Number(cand))) {
      rawPct = Number(cand);
    } else if (
      activePool &&
      THIRD_PARTY_FAMILY_RE.test(String(activePool.family || activePool.poolLabel || ''))
    ) {
      const fb = isWeekly ? activePool.weeklyRemainingPct : activePool.remainingPct;
      if (fb != null && Number.isFinite(Number(fb))) {
        rawPct = Number(fb);
      }
    }
  } else {
    const stdGemini =
      pools.find((p) => p?.poolKey === 'Gemini') ||
      pools.find(
        (p) =>
          /gemini/i.test(String(p?.poolKey || p?.poolLabel || '')) &&
          !/carbon|argon/i.test(String(p?.poolKey || ''))
      );
    const geminiFamilyPools = pools.filter((p) =>
      /gemini|carbon|argon/i.test(String(p?.poolKey || p?.poolLabel || ''))
    );
    const primaryCand = isWeekly ? stdGemini?.weeklyRemainingPct : stdGemini?.remainingPct;
    if (primaryCand != null && Number.isFinite(Number(primaryCand))) {
      rawPct = Number(primaryCand);
    } else {
      const familyVals = geminiFamilyPools
        .map((p) => (isWeekly ? p?.weeklyRemainingPct : p?.remainingPct))
        .filter((v) => v != null && Number.isFinite(Number(v)))
        .map(Number);
      if (familyVals.length > 0) {
        rawPct = Math.min(...familyVals);
      } else if (
        activePool &&
        !THIRD_PARTY_FAMILY_RE.test(String(activePool.family || activePool.poolLabel || ''))
      ) {
        const fb = isWeekly ? activePool.weeklyRemainingPct : activePool.remainingPct;
        if (fb != null && Number.isFinite(Number(fb))) {
          rawPct = Number(fb);
        }
      }
      if (
        rawPct == null &&
        isWeekly &&
        quotas.weekly &&
        !THIRD_PARTY_FAMILY_RE.test(String(quotas.weekly.poolFamily || '')) &&
        quotas.weekly.remainingPct != null &&
        Number.isFinite(Number(quotas.weekly.remainingPct))
      ) {
        rawPct = Number(quotas.weekly.remainingPct);
      }
    }
  }

  if (rawPct == null || !Number.isFinite(rawPct)) return null;
  const rounded = Math.max(0, Math.min(100, Math.round(rawPct)));
  const exactPct = Math.max(0, Math.min(100, +Number(rawPct).toFixed(2)));
  return {
    roundedPct: rounded,
    exactPct,
    shortText: t('capsule.quotaLeft', { pct: rounded }),
  };
}

function formatCompactCapsuleCost(costUsd) {
  if (costUsd == null || !Number.isFinite(Number(costUsd))) return '--';
  const val = Math.max(0, Number(costUsd));
  if (val === 0) return '$0.00';
  if (val < 0.001) return '<$0.001';
  if (val < 1) return `$${val.toFixed(3)}`;
  if (val < 100) return `$${val.toFixed(2)}`;
  return `$${Math.round(val)}`;
}

function formatCapsulePctText(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return '--%';
  const clamped = Math.max(0, Math.min(100, num));
  const fixed2 = +clamped.toFixed(2);
  if (fixed2 >= 100) return '100%';
  return `${fixed2.toFixed(2)}%`;
}

function formatCapsuleTpsText(val) {
  const num = Number(val);
  return `${num >= 100 ? Math.round(num) : num.toFixed(1)} t/s`;
}

function formatCapsuleIntPctText(val) {
  return `${Math.round(Number(val || 0))}%`;
}

function formatCompactCapsuleTtft(ttftSec) {
  if (ttftSec == null || !Number.isFinite(Number(ttftSec)) || Number(ttftSec) < 0) return '--s';
  const val = Number(ttftSec);
  if (val < 1) return `${val.toFixed(2)}s`;
  if (val < 100) return `${val.toFixed(1)}s`;
  return `${Math.round(val)}s`;
}

const CTX_RING_SEGMENT_DEFS = [
  { key: 'assistant', cls: 'seg-assistant', getVal: (c) => Number(c.assistantTokens || 0) },
  { key: 'toolResults', cls: 'seg-tool-results', getVal: (c) => Number(c.toolResultsTokens || 0) },
  {
    key: 'userInput',
    cls: 'seg-user-input',
    getVal: (c) => Number(c.userInputTokens ?? c.messagesTokens ?? 0),
  },
  { key: 'subagent', cls: 'seg-subagent-msg', getVal: (c) => Number(c.subagentTokens || 0) },
  { key: 'checkpoint', cls: 'seg-checkpoint', getVal: (c) => Number(c.checkpointTokens || 0) },
  { key: 'systemPrompt', cls: 'seg-system-prompt', getVal: (c) => Number(c.systemPromptTokens || 0) },
  { key: 'systemTools', cls: 'seg-system-tools', getVal: (c) => Number(c.systemToolsTokens || 0) },
  { key: 'mcpTools', cls: 'seg-mcp-tools', getVal: (c) => Number(c.mcpToolsTokens || 0) },
  { key: 'skills', cls: 'seg-skills', getVal: (c) => Number(c.skillsTokens || 0) },
  { key: 'userRules', cls: 'seg-user-rules', getVal: (c) => Number(c.userRulesTokens || 0) },
];

function resolveContextRingSegments(contextData, usedPct, ringCircumference) {
  if (!contextData || typeof contextData !== 'object') return null;
  const pct = Math.max(0, Math.min(100, Number(usedPct || 0)));
  if (!(pct > 0) || !(ringCircumference > 0)) return null;

  const active = [];
  let totalVal = 0;
  for (let i = 0; i < CTX_RING_SEGMENT_DEFS.length; i += 1) {
    const def = CTX_RING_SEGMENT_DEFS[i];
    const val = Math.max(0, Number(def.getVal(contextData) || 0));
    if (val > 0) {
      totalVal += val;
      active.push({ cls: def.cls, val, defaultOrder: i });
    }
  }
  if (!(totalVal > 0) || active.length === 0) return null;

  active.sort((a, b) => b.val - a.val || a.defaultOrder - b.defaultOrder);
  const totalArc = ringCircumference * (pct / 100);
  const gapStr = (ringCircumference + 2).toFixed(2);
  let cumOffset = 0;
  return active.map((seg) => {
    const segArc = totalArc * (seg.val / totalVal);
    const out = {
      cls: seg.cls,
      dashArray: `${segArc.toFixed(2)} ${gapStr}`,
      dashOffset: (-cumOffset).toFixed(2),
    };
    cumOffset += segArc;
    return out;
  });
}

/**
 * / 
 *
 * @param {string} metricKey
 * @param {object} slotCtx
 * @param {number} ringCircumference
 */
function resolveCapsuleMetricPresentation(metricKey, slotCtx, ringCircumference) {
  if (!metricKey || metricKey === 'none') {
    return {
      hidden: true,
      metric: 'none',
      segClass: 'wm-cap-slot',
      textClass: 'wm-slot-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: '',
      toneClass: '',
      running: false,
      warn: false,
      danger: false,
    };
  }

  if (metricKey === 'context') {
    if (!slotCtx.hasTelemetry) {
      return {
        hidden: false,
        metric: 'context',
        segClass: 'wm-cap-slot wm-ctx-seg',
        textClass: 'wm-slot-text wm-ctx-pct',
        showRing: true,
        dashOffset: ringCircumference,
        text: '--%',
        toneClass: '',
        running: false,
        warn: false,
        danger: false,
      };
    }
    const isDanger = slotCtx.usedPct >= 88;
    const isWarn = !isDanger && slotCtx.usedPct >= 70;
    const toneClass = isDanger ? 'tone-danger' : isWarn ? 'tone-warn' : '';
    const ringSegments = resolveContextRingSegments(
      slotCtx.context,
      slotCtx.usedPct,
      ringCircumference
    );
    return {
      hidden: false,
      metric: 'context',
      segClass: 'wm-cap-slot wm-ctx-seg',
      textClass: 'wm-slot-text wm-ctx-pct',
      showRing: true,
      ringSegments,
      dashOffset: slotCtx.dashOffset,
      text: formatCapsulePctText(slotCtx.usedPct),
      animSpec: Number.isFinite(Number(slotCtx.usedPct))
        ? { value: Math.max(0, Math.min(100, Number(slotCtx.usedPct))), format: formatCapsulePctText }
        : null,
      toneClass,
      running: false,
      warn: isWarn,
      danger: isDanger,
    };
  }

  if (metricKey === 'tps') {
    if (!slotCtx.hasTelemetry) {
      return {
        hidden: false,
        metric: 'tps',
        segClass: 'wm-cap-slot wm-seg-speed',
        textClass: 'wm-slot-text wm-speed-text',
        showRing: false,
        dashOffset: ringCircumference,
        text: '-- t/s',
        toneClass: '',
        running: false,
        warn: false,
        danger: false,
      };
    }
    const hasValidTps = Number.isFinite(slotCtx.tps) && slotCtx.tps > 0;
    const toneClass = hasValidTps ? getSpeedToneClass(slotCtx.tps) : '';
    const tpsText = hasValidTps
      ? formatCapsuleTpsText(slotCtx.tps)
      : slotCtx.isRunning
        ? t('capsule.tpsRunning')
        : t('capsule.tpsIdle');
    return {
      hidden: false,
      metric: 'tps',
      segClass: 'wm-cap-slot wm-seg-speed',
      textClass: 'wm-slot-text wm-speed-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: tpsText,
      animSpec: hasValidTps ? { value: Number(slotCtx.tps), format: formatCapsuleTpsText } : null,
      toneClass,
      running: Boolean(slotCtx.isRunning),
      warn: toneClass === 'tone-warn',
      danger: toneClass === 'tone-danger',
    };
  }

  if (metricKey === 'avg_tps') {
    const avgVal = slotCtx.hasTelemetry ? slotCtx.avgTps : null;
    const valid = Number.isFinite(avgVal) && avgVal > 0;
    const toneClass = valid ? getSpeedToneClass(avgVal) : '';
    return {
      hidden: false,
      metric: 'avg_tps',
      segClass: 'wm-cap-slot wm-seg-speed',
      textClass: 'wm-slot-text wm-speed-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: valid ? formatCapsuleTpsText(avgVal) : '-- t/s',
      animSpec: valid ? { value: Number(avgVal), format: formatCapsuleTpsText } : null,
      toneClass,
      running: false,
      warn: toneClass === 'tone-warn',
      danger: toneClass === 'tone-danger',
    };
  }

  if (metricKey === 'ttft') {
    const val = slotCtx.hasTelemetry ? slotCtx.ttft : null;
    const valid = val != null && Number.isFinite(Number(val)) && Number(val) >= 0;
    const numVal = valid ? Number(val) : 0;
    const toneClass = valid ? getTtftToneClass(numVal) : '';
    return {
      hidden: false,
      metric: 'ttft',
      segClass: 'wm-cap-slot wm-seg-ttft',
      textClass: 'wm-slot-text wm-ttft-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: valid ? formatCompactCapsuleTtft(numVal) : '--s',
      animSpec: valid ? { value: numVal, format: formatCompactCapsuleTtft } : null,
      toneClass,
      running: false,
      warn: toneClass === 'tone-warn',
      danger: toneClass === 'tone-danger',
    };
  }

  if (metricKey === 'cost' || metricKey === 'session_cost') {
    const costVal = !slotCtx.hasTelemetry
      ? null
      : metricKey === 'session_cost'
        ? slotCtx.sessionCost
        : slotCtx.stepCost;
    const toneClass =
      metricKey === 'cost' && slotCtx.hasTelemetry && costVal != null
        ? getStepCostToneClass(costVal)
        : '';
    return {
      hidden: false,
      metric: metricKey,
      segClass: 'wm-cap-slot wm-seg-cost',
      textClass: 'wm-slot-text wm-cost-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: slotCtx.hasTelemetry ? formatCompactCapsuleCost(costVal) : '--',
      animSpec:
        slotCtx.hasTelemetry && costVal != null && Number.isFinite(Number(costVal)) && Number(costVal) >= 0.001
          ? { value: Number(costVal), format: formatCompactCapsuleCost }
          : null,
      toneClass,
      running: false,
      warn: toneClass === 'tone-warn',
      danger: toneClass === 'tone-danger',
    };
  }

  if (metricKey === 'cache_hit') {
    const cachePct = slotCtx.hasTelemetry ? slotCtx.cacheHitPct : null;
    const valid = cachePct != null && Number.isFinite(Number(cachePct));
    const numVal = valid ? Number(cachePct) : 0;
    const toneClass = valid ? getCacheToneClass(numVal, slotCtx.latestPromptTokens) : '';
    return {
      hidden: false,
      metric: 'cache_hit',
      segClass: 'wm-cap-slot wm-seg-cache',
      textClass: 'wm-slot-text wm-cache-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: valid ? formatCapsuleIntPctText(numVal) : '--%',
      animSpec: valid ? { value: numVal, format: formatCapsuleIntPctText } : null,
      toneClass,
      running: false,
      warn: toneClass === 'tone-warn',
      danger: toneClass === 'tone-danger',
    };
  }

  if (metricKey === 'session_tokens') {
    const tokVal = slotCtx.hasTelemetry ? slotCtx.sessionTokens : null;
    const valid = tokVal != null && Number.isFinite(Number(tokVal)) && Number(tokVal) >= 0;
    return {
      hidden: false,
      metric: 'session_tokens',
      segClass: 'wm-cap-slot wm-seg-tokens',
      textClass: 'wm-slot-text wm-tokens-text',
      showRing: false,
      dashOffset: ringCircumference,
      text: valid ? formatTokens(Number(tokVal)) : '--',
      animSpec: valid ? { value: Number(tokVal), format: formatTokens } : null,
      toneClass: '',
      running: false,
      warn: false,
      danger: false,
    };
  }

  const isCycleQuota = metricKey === 'gemini_cycle' || metricKey === 'claude_cycle';
  const cyclePrefix = metricKey === 'claude_cycle' ? 'claude' : 'gemini';
  const cyclePhase = slotCtx.quotaCyclePhase === 'weekly' ? 'weekly' : '5h';

  let quotaSum = null;
  let windowTag = '';
  let canCycle = false;
  let cycleLayers = null;
  const quotaMode = slotCtx.quotaDisplayMode === 'used' ? 'used' : 'left';
  const buildQuotaDisplay = (sum) => {
    if (!sum) return { text: '--%', toneClass: '' };
    const rem = Math.max(0, Math.min(100, sum.exactPct ?? sum.roundedPct));
    const disp = Math.max(
      0,
      Math.min(100, +(quotaMode === 'used' ? 100 - rem : rem).toFixed(2))
    );
    const danger = rem <= 15;
    const warn = !danger && rem <= 30;
    return {
      text: formatCapsulePctText(disp),
      toneClass: danger ? 'tone-danger' : warn ? 'tone-warn' : '',
    };
  };

  if (slotCtx.hasTelemetry) {
    if (isCycleQuota) {
      const sum5h = resolveSpecificQuotaSlotSummary(slotCtx.quotas, `${cyclePrefix}_5h`);
      const sumWk = resolveSpecificQuotaSlotSummary(slotCtx.quotas, `${cyclePrefix}_weekly`);
      canCycle = Boolean(sum5h && sumWk);
      if (canCycle) {
        quotaSum = cyclePhase === 'weekly' ? sumWk : sum5h;
        windowTag = cyclePhase === 'weekly' ? '7d' : '5h';
        cycleLayers = {
          activePhase: cyclePhase,
          p5h: { tag: '5h', ...buildQuotaDisplay(sum5h) },
          pWk: { tag: '7d', ...buildQuotaDisplay(sumWk) },
        };
      } else if (sum5h) {
        quotaSum = sum5h;
        windowTag = '5h';
        cycleLayers = {
          activePhase: '5h',
          p5h: { tag: '5h', ...buildQuotaDisplay(sum5h) },
          pWk: null,
        };
      } else if (sumWk) {
        quotaSum = sumWk;
        windowTag = '7d';
        cycleLayers = {
          activePhase: 'weekly',
          p5h: null,
          pWk: { tag: '7d', ...buildQuotaDisplay(sumWk) },
        };
      }
    } else if (metricKey === 'quota_auto') {
      quotaSum = resolveQuotaCapsuleSummary(slotCtx.quotas);
    } else {
      quotaSum = resolveSpecificQuotaSlotSummary(slotCtx.quotas, metricKey);
    }
  } else if (isCycleQuota) {
    windowTag = cyclePhase === 'weekly' ? '7d' : '5h';
    cycleLayers = {
      activePhase: '5h',
      p5h: { tag: '5h', text: '--%', toneClass: '' },
      pWk: null,
    };
  }

  const segClassBase = isCycleQuota
    ? 'wm-cap-slot wm-ctx-seg wm-seg-quota has-win-tag'
    : 'wm-cap-slot wm-ctx-seg wm-seg-quota';
  if (!quotaSum) {
    return {
      hidden: false,
      metric: metricKey,
      segClass: segClassBase,
      textClass: 'wm-slot-text wm-ctx-pct wm-quota-text',
      showRing: true,
      windowTag,
      canCycle: false,
      cycleLayers,
      dashOffset: ringCircumference,
      text: '--%',
      toneClass: '',
      running: false,
      warn: false,
      danger: false,
    };
  }
  const remainingPct = Math.max(0, Math.min(100, quotaSum.exactPct ?? quotaSum.roundedPct));
  const displayPct = Math.max(
    0,
    Math.min(100, +(quotaMode === 'used' ? 100 - remainingPct : remainingPct).toFixed(2))
  );
  const quotaDashOffset = +(ringCircumference * (1 - displayPct / 100)).toFixed(2);
  const isDanger = remainingPct <= 15;
  const isWarn = !isDanger && remainingPct <= 30;
  const toneClass = isDanger ? 'tone-danger' : isWarn ? 'tone-warn' : '';
  return {
    hidden: false,
    metric: metricKey,
    segClass: segClassBase,
    textClass: 'wm-slot-text wm-ctx-pct wm-quota-text',
    showRing: true,
    windowTag,
    canCycle,
    cycleLayers,
    dashOffset: quotaDashOffset,
    text: formatCapsulePctText(displayPct),
    animSpec: { value: displayPct, format: formatCapsulePctText },
    toneClass,
    running: false,
    warn: isWarn,
    danger: isDanger,
  };
}

function translateRawAgentBadge(rawBadge) {
  if (!rawBadge) return '';
  const str = String(rawBadge).trim();
  if (str === 'Main') return t('fmt.mainBadge');
  const m = str.match(/^Sub\s*(\d+)$/i);
  if (m) return t('fmt.subBadge', { index: m[1] });
  if (str.toLowerCase() === 'sub') return t('fmt.subBadgeShort');
  return str;
}

/**
 * 
 *
 * @param {string} metricKey
 * @param {{ active?: object, ctx?: object, quotas?: object, settings?: object, hasSubagents?: boolean }} cellCtx
 */
function resolveOverviewMetricCell(metricKey, cellCtx = {}) {
  const active = cellCtx.active || {};
  const ctx = cellCtx.ctx || active.context || {};
  const quotas = cellCtx.quotas || {};
  const settings = cellCtx.settings || {};
  const hasSubagents = Boolean(cellCtx.hasSubagents);
  const hasAnySteps = Number(active.stepCount || 0) > 0;

  if (metricKey === 'tps') {
    const activeModelDisplay = resolveModelDisplayInfo(active, settings, {
      fallback: t('fmt.unknownModel'),
    }).text;
    const reason = speedReasonText(active.latestSpeedReason);
    const badgeStr = translateRawAgentBadge(active.activeAgentBadge);
    const modelAndAgent =
      hasSubagents && badgeStr ? `[${badgeStr}] ${activeModelDisplay}` : activeModelDisplay;
    const hasSpeed = Number.isFinite(active.latestTokPerSec) && Number(active.latestTokPerSec) > 0;
    const speedTone = hasAnySteps && hasSpeed ? getSpeedToneClass(active.latestTokPerSec) : '';
    return {
      key: 'tps',
      label: t('ovMetric.tps'),
      icon: 'dot',
      iconSize: 10,
      isPulsing: Boolean(active.isRunning),
      valueText: formatMetric(active.latestTokPerSec, ' tok/s'),
      valueClass: speedTone ? `cell-value ${speedTone}` : 'cell-value',
      subText: reason
        ? !hasSpeed
          ? `${reason} · ${modelAndAgent}`
          : `${modelAndAgent} · ${reason}`
        : modelAndAgent,
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'ttft') {
    const ttftTone = hasAnySteps ? getTtftToneClass(active.latestTtftSec) : '';
    return {
      key: 'ttft',
      label: t('ovMetric.ttft'),
      icon: 'clock',
      iconSize: 11,
      isPulsing: false,
      valueText: formatMetric(active.latestTtftSec, 's'),
      valueClass: ttftTone ? `cell-value ${ttftTone}` : 'cell-value',
      subText: t('ovMetric.subAvgTtft', {
        val: formatMetric(active.ttftSummary?.avgSec, 's'),
      }),
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'avg_tps') {
    const hasAvgSpeed = Number.isFinite(active.avgTokPerSec) && Number(active.avgTokPerSec) > 0;
    const avgSpeedTone = hasAnySteps && hasAvgSpeed ? getSpeedToneClass(active.avgTokPerSec) : '';
    return {
      key: 'avg_tps',
      label: t('ovMetric.avg_tps'),
      icon: 'pulse',
      iconSize: 11,
      isPulsing: false,
      valueText: formatMetric(active.avgTokPerSec, ' tok/s'),
      valueClass: avgSpeedTone ? `cell-value ${avgSpeedTone}` : 'cell-value',
      subText: t('ovMetric.subValidSamples', {
        samples: sampleSummary(active.speedSummary),
      }),
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'step_cost' || metricKey === 'session_cost') {
    const stepCost = active.latestStepCostUsd;
    const sessCost = Number(active.sessionCostUsd || 0);
    const stepCnt = Number(active.stepCount || 0);
    const isAllUnpriced =
      stepCnt > 0 && Number(active.sessionUnpricedCalls || 0) >= stepCnt && !(sessCost > 0);
    const stepCostText =
      !hasAnySteps && stepCost == null ? '—' : formatUsd(stepCost, { precise: true });
    const totalCostText =
      !hasAnySteps && active.sessionCostUsd == null
        ? '—'
        : formatUsd(isAllUnpriced ? null : sessCost, {
            precise: sessCost > 0 && sessCost < 0.1,
          });

    if (metricKey === 'step_cost') {
      const costTone = hasAnySteps ? getStepCostToneClass(stepCost) : '';
      return {
        key: 'step_cost',
        label: t('ovMetric.step_cost'),
        icon: 'bolt',
        iconSize: 11,
        isPulsing: false,
        valueText: stepCostText,
        valueClass: costTone ? `cell-value ${costTone}` : 'cell-value',
        subText: t('ovMetric.subTotalCost', { cost: totalCostText }),
        subClass: 'cell-sub',
      };
    }

    return {
      key: 'session_cost',
      label: t('ovMetric.session_cost'),
      icon: 'bolt',
      iconSize: 11,
      isPulsing: false,
      valueText: totalCostText,
      valueClass: 'cell-value',
      subText: t('ovMetric.subStepCost', { cost: stepCostText }),
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'cache_hit') {
    const latestCache = active.latestCacheHitPct;
    const avgCache = active.sessionCacheHitPct ?? active.latestCacheHitPct;
    const hasLatest = hasAnySteps && latestCache != null && Number.isFinite(Number(latestCache));
    const hasAvg = hasAnySteps && avgCache != null && Number.isFinite(Number(avgCache));
    const cacheTone = hasLatest ? getCacheToneClass(latestCache, active.latestPromptTokens) : '';
    return {
      key: 'cache_hit',
      label: t('ovMetric.cache_hit'),
      icon: 'layers',
      iconSize: 11,
      isPulsing: false,
      valueText: hasLatest ? formatCachePct(latestCache) : '—',
      valueClass: cacheTone ? `cell-value ${cacheTone}` : 'cell-value',
      subText: t('ovMetric.subAvgCache', {
        val: hasAvg ? formatCachePct(avgCache) : '—',
      }),
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'session_tokens') {
    const inTok = Math.max(0, Number(active.inputTokens || 0));
    const cacheTok = Math.max(0, Number(active.cacheReadTokens || 0));
    const outTok = Math.max(0, Number(active.outputTokens || 0));
    const totalTok = Math.max(0, Number(active.totalTokens ?? inTok + cacheTok + outTok));
    return {
      key: 'session_tokens',
      label: t('ovMetric.session_tokens'),
      icon: 'chart-bar',
      iconSize: 11,
      isPulsing: false,
      valueText: !hasAnySteps && !totalTok ? '—' : formatTokens(totalTok),
      valueClass: 'cell-value',
      subText: t('ovMetric.subInOutTokens', {
        inTok: formatTokens(inTok + cacheTok),
        outTok: formatTokens(outTok),
      }),
      subClass: 'cell-sub',
    };
  }

  if (metricKey === 'context_usage') {
    const limitTokens = Number(ctx.compactionLimitTokens || ctx.limitTokens || 256000);
    const totalTokens = Number(ctx.totalTokens || 0);
    const usedPct =
      limitTokens > 0 ? Math.min(100, +((totalTokens / limitTokens) * 100).toFixed(1)) : 0;
    const toneCls =
      usedPct >= 88
        ? 'cell-value tone-danger'
        : usedPct >= 70
          ? 'cell-value tone-warn'
          : 'cell-value';
    return {
      key: 'context_usage',
      label: t('ovMetric.context_usage'),
      icon: 'layers',
      iconSize: 11,
      isPulsing: false,
      valueText: `${usedPct}%`,
      valueClass: toneCls,
      subText: t('ovMetric.subCtxRatio', {
        used: formatTokens(totalTokens),
        limit: formatTokens(limitTokens),
      }),
      subClass: 'cell-sub',
    };
  }

  const quotaSum = resolveQuotaCapsuleSummary(quotas);
  const quotaToneCls =
    quotaSum && quotaSum.roundedPct <= 15
      ? 'cell-value tone-danger'
      : quotaSum && quotaSum.roundedPct <= 30
        ? 'cell-value tone-warn'
        : 'cell-value';
  return {
    key: 'quota_tightest',
    label: t('ovMetric.quota_tightest'),
    icon: 'pulse',
    iconSize: 11,
    isPulsing: false,
    valueText: quotaSum ? quotaSum.shortText : '—',
    valueClass: quotaToneCls,
    subText: quotaSum
      ? t('ovMetric.subQuotaPool', { label: quotaSum.subLabelText })
      : t('ovMetric.subQuotaPending'),
    subClass: 'cell-sub',
  };
}

// --- src/components/widgets/ActiveModelWidget.js ---
/**
 * @fileoverview Standalone decoupled Active Model Widget (`ActiveModelWidget.js`).
 *
 * Displays the real running model, effort level, Model Orchestrator phase
 * (`Plan` / `Execute` / `Review` / `Direct`), handoff/activity context, and
 * a compact running-subagent line when subagents are active.
 */


function formatRelativeAgo(updatedAtMs, nowMs) {
  const ts = Number(updatedAtMs || 0);
  if (!Number.isFinite(ts) || ts <= 0) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 15) return t('activeModel.justNow');
  if (diffSec < 60) return t('activeModel.agoSec', { sec: diffSec });
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return t('activeModel.agoMin', { min: mins });
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return t('activeModel.agoHour', { hour: hrs });
  const days = Math.floor(hrs / 24);
  return t('activeModel.agoDay', { day: days });
}

function getPhaseLabel(phase) {
  switch (phase) {
    case 'plan':
      return t('activeModel.phase.plan');
    case 'execute':
      return t('activeModel.phase.execute');
    case 'review':
      return t('activeModel.phase.review');
    default:
      return t('activeModel.phase.direct');
  }
}

function getAfterPhaseLabel(phase) {
  switch (phase) {
    case 'plan':
      return t('activeModel.after.plan');
    case 'execute':
      return t('activeModel.after.execute');
    case 'review':
      return t('activeModel.after.review');
    default:
      return t('activeModel.after.direct');
  }
}

const ActiveModelWidget = defineComponent({
  name: 'ActiveModelWidget',
  setup({ props, onCleanup }) {
    const isVisibleFn =
      typeof props.isVisibleFn === 'function' ? props.isVisibleFn : () => true;

    const titleTextEl = h('span', { text: t('module.active_model') });
    const statusDotIcon = createSvgIcon('dot', { size: 9 });
    const statusDotWrap = h('span', { className: 'active-model-dot' }, [statusDotIcon]);
    const statusTextEl = h('span', {
      className: 'active-model-status-text text-mono',
      text: t('activeModel.waitingShort'),
    });

    const modelNameEl = h('strong', {
      className: 'active-model-name is-empty',
      text: t('activeModel.waitingPrompt'),
    });
    const effortBadgeEl = h('span', {
      className: 'active-model-effort',
      hidden: true,
      text: '',
    });
    const phaseBadgeEl = h('span', {
      className: 'active-model-phase phase-direct',
      hidden: true,
      text: '',
    });

    const metaLineEl = h('div', {
      className: 'active-model-meta',
      hidden: true,
      text: '',
    });

    const subagentIcon = createSvgIcon('dot', { size: 8 });
    patchClasses(subagentIcon, { 'is-pulsing': true });
    const subagentTextEl = h('span', { className: 'active-model-sub-text', text: '' });
    const subagentBarEl = h(
      'div',
      { className: 'active-model-subagents', hidden: true },
      [h('span', { className: 'active-model-sub-dot' }, [subagentIcon]), subagentTextEl]
    );

    const panelEl = h('section', { className: 'panel active-model-panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('bolt', { size: 13 }),
          titleTextEl,
        ]),
        h('span', { className: 'panel-meta active-model-status' }, [
          statusDotWrap,
          statusTextEl,
        ]),
      ]),
      h('div', { className: 'active-model-main' }, [
        h('div', { className: 'active-model-identity' }, [modelNameEl, effortBadgeEl]),
        phaseBadgeEl,
      ]),
      metaLineEl,
      subagentBarEl,
    ]);

    let latestStatus = null;
    let tickTimer = null;
    let lastLocale = getEffectiveLocale();

    function refreshStatusTime() {
      if (!latestStatus) return;
      const nowMs = Date.now();
      if (latestStatus.isEmpty) {
        patchText(statusTextEl, t('activeModel.waitingShort'));
        return;
      }
      if (latestStatus.isRunning) {
        const startMs = Number(latestStatus.startedAtMs || latestStatus.updatedAtMs || 0);
        if (startMs > 0) {
          const elapsedSec = Math.max(0, (nowMs - startMs) / 1000);
          patchText(
            statusTextEl,
            t('activeModel.runningElapsed', { elapsed: formatElapsedSec(elapsedSec) })
          );
        } else {
          patchText(statusTextEl, t('activeModel.running'));
        }
        return;
      }
      const ago = formatRelativeAgo(latestStatus.updatedAtMs, nowMs);
      patchText(
        statusTextEl,
        ago ? t('activeModel.lastRanAgo', { ago }) : t('activeModel.lastRan')
      );
    }

    function pauseTicker() {
      if (tickTimer) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
    }

    function ensureTicker() {
      const shouldTick = Boolean(
        isVisibleFn() && latestStatus && !latestStatus.isEmpty && latestStatus.isRunning
      );
      if (!shouldTick) {
        pauseTicker();
        return;
      }
      if (!tickTimer) {
        tickTimer = setInterval(refreshStatusTime, 1000);
      }
    }

    function resumeTicker() {
      refreshStatusTime();
      ensureTicker();
    }

    function update({ data } = {}) {
      const curLocale = getEffectiveLocale();
      if (curLocale !== lastLocale) {
        lastLocale = curLocale;
        patchText(titleTextEl, t('module.active_model'));
      }

      const ac = data?.activeConversation || null;
      const raw = ac?.activeModelStatus || null;
      const fallbackModel = String(
        ac?.activeModelLabel || ac?.activeModelUpstream || ac?.activeModelShort || ''
      ).trim();
      const isFallbackUnknown =
        !fallbackModel || /^(?:unknown|unknown model|auto|orchestrator)$/i.test(fallbackModel);

      const status = raw || {
        isRunning: Boolean(ac?.isRunning),
        isEmpty: isFallbackUnknown && !ac?.isRunning,
        isOrchestrated: false,
        baseModel: isFallbackUnknown ? '' : fallbackModel,
        effort: '',
        effortLabel: '',
        displayName: isFallbackUnknown ? '' : fallbackModel,
        phase: 'direct',
        callsInPhase: 0,
        handoffFrom: null,
        currentActivity: '',
        startedAtMs: Number(ac?.liveActivity?.startedAtMs || 0),
        updatedAtMs: 0,
        runningSubagents: [],
      };

      latestStatus = status;

      const isRunning = Boolean(status.isRunning);
      const isEmpty = Boolean(status.isEmpty);
      const phase = status.phase || 'direct';

      patchClasses(panelEl, { 'is-running': isRunning, 'is-empty': isEmpty });
      patchClasses(statusDotWrap, { 'is-running': isRunning, 'is-idle': !isRunning && !isEmpty });
      patchClasses(statusDotIcon, { 'is-pulsing': isRunning });

      refreshStatusTime();
      ensureTicker();

      // Main identity row
      if (isEmpty) {
        patchText(modelNameEl, t('activeModel.waitingPrompt'));
        patchClasses(modelNameEl, { 'is-empty': true });
        patchAttr(effortBadgeEl, 'hidden', true);
        patchAttr(phaseBadgeEl, 'hidden', true);
      } else {
        const modelText = status.baseModel || t('activeModel.detecting');
        patchText(modelNameEl, modelText);
        patchClasses(modelNameEl, { 'is-empty': !status.baseModel });

        const effortText = String(status.effortLabel || '').trim();
        patchAttr(effortBadgeEl, 'hidden', !effortText);
        if (effortText) {
          patchText(effortBadgeEl, effortText);
        }

        patchAttr(phaseBadgeEl, 'hidden', false);
        patchText(phaseBadgeEl, getPhaseLabel(phase));
        patchClasses(phaseBadgeEl, {
          'phase-plan': phase === 'plan',
          'phase-execute': phase === 'execute',
          'phase-review': phase === 'review',
          'phase-direct': phase !== 'plan' && phase !== 'execute' && phase !== 'review',
        });
      }

      // Secondary context line (handoff / live tool activity / call count)
      const metaParts = [];
      if (!isEmpty) {
        if (status.handoffFrom?.kind === 'model' && status.handoffFrom.displayName) {
          metaParts.push(
            t('activeModel.handoffFrom', {
              model: status.handoffFrom.displayName,
              after: getAfterPhaseLabel(status.handoffFrom.phase),
            })
          );
        }
        const rawActivity = String(status.currentActivity || '').trim();
        const translatedActivity = rawActivity ? translateLiveActivityText(rawActivity) : '';
        if (isRunning && translatedActivity) {
          metaParts.push(t('activeModel.activityRunning', { activity: translatedActivity }));
        } else if (status.isOrchestrated && Number(status.callsInPhase) > 0) {
          metaParts.push(t('activeModel.callsInPhase', { count: Number(status.callsInPhase) }));
        } else if (!isRunning && !metaParts.length && translatedActivity) {
          metaParts.push(t('activeModel.lastTool', { activity: translatedActivity }));
        }
      }

      const metaText = metaParts.join(' · ');
      patchAttr(metaLineEl, 'hidden', !metaText);
      if (metaText) {
        patchText(metaLineEl, metaText);
        patchAttr(metaLineEl, 'title', metaText);
      }

      // Compact 1-line running subagent indicator (only shown when subagents are actively running)
      const subs = Array.isArray(status.runningSubagents) ? status.runningSubagents : [];
      if (subs.length > 0) {
        const first = subs[0];
        const subModel = first.baseModel
          ? first.effortLabel
            ? `${first.baseModel} (${first.effortLabel})`
            : first.baseModel
          : '';
        const primaryDesc = subModel ? `${first.role} · ${subModel}` : first.role;
        const summary =
          subs.length === 1
            ? t('activeModel.subagentOne', { detail: primaryDesc })
            : t('activeModel.subagentMany', {
                count: subs.length,
                detail: primaryDesc,
                extra: subs.length - 1,
              });
        patchText(subagentTextEl, summary);
        patchAttr(subagentBarEl, 'title', summary);
        patchAttr(subagentBarEl, 'hidden', false);
      } else {
        patchAttr(subagentBarEl, 'hidden', true);
      }
    }

    onCleanup(() => {
      pauseTicker();
    });

    return {
      el: panelEl,
      refs: {
        panelEl,
        update,
        pauseTicker,
        resumeTicker,
      },
    };
  },
});

// --- src/components/widgets/MetricMatrixWidget.js ---
/**
 * @fileoverview Standalone decoupled Metric Matrix Widget (`MetricMatrixWidget.js`).
 * Renders 1..4 user-selected telemetry cells dynamically via `metricRegistry.js`.
 */


const MetricMatrixWidget = defineComponent({
  name: 'MetricMatrixWidget',
  setup({ props }) {
    const getCtxAgentId =
      typeof props?.getCtxAgentId === 'function'
        ? props.getCtxAgentId
        : () => uiStore.getState().ctxInspectorAgentId;
    const matrixEl = h('section', {
      className: 'telemetry-matrix',
      'aria-label': t('module.metrics'),
      'data-cols': '4',
    });
    patchStyleVar(matrixEl, '--matrix-cols', '4');

    function createMetricCellNode() {
      const labelSpan = h('span', { text: '—' });
      const iconSvg = createSvgIcon('pulse', { size: 11 });
      const valueEl = h('strong', { className: 'cell-value', text: '—' });
      const subEl = h('span', { className: 'cell-sub', text: '—' });
      const el = h('div', { className: 'matrix-cell' }, [
        h('div', { className: 'cell-label' }, [labelSpan, iconSvg]),
        valueEl,
        subEl,
      ]);
      return {
        el,
        refs: { labelSpan, iconSvg, valueEl, subEl },
      };
    }

    function update({ data } = {}) {
      patchAttr(matrixEl, 'aria-label', t('module.metrics'));
      const metricKeys = normalizeClientOverviewMetrics(data?.settings?.overviewMetrics);
      const colCount = Math.max(1, Math.min(4, metricKeys.length));
      patchAttr(matrixEl, 'data-cols', String(colCount));
      patchStyleVar(matrixEl, '--matrix-cols', String(colCount));

      const { hasSubagents, scopedConv, ctxAgent } = resolveScopedConversation(
        data,
        'all',
        getCtxAgentId()
      );
      const active = scopedConv || data?.activeConversation || {};
      const ctx = ctxAgent?.context || active.context || {};
      const quotas = data?.quotas || {};
      const settings = data?.settings || {};
      const locale = getEffectiveLocale();

      const cells = metricKeys.map((key) =>
        resolveOverviewMetricCell(key, {
          active,
          ctx,
          quotas,
          settings,
          hasSubagents,
        })
      );

      patchKeyedList(matrixEl, cells, {
        keyFn: (cell) => cell.key,
        sigFn: (cell) =>
          `${locale}:${cell.key}:${cell.label}:${cell.icon}:${cell.isPulsing}:${cell.valueClass}:${cell.valueText}:${cell.subClass}:${cell.subText}`,
        createRow: createMetricCellNode,
        updateRow: (refs, cell) => {
          patchText(refs.labelSpan, cell.label);
          patchSvgIcon(refs.iconSvg, cell.icon);
          refs.iconSvg.setAttribute('width', String(cell.iconSize));
          refs.iconSvg.setAttribute('height', String(cell.iconSize));
          patchClasses(refs.iconSvg, { 'is-pulsing': Boolean(cell.isPulsing) });
          patchAttr(refs.valueEl, 'class', cell.valueClass);
          patchText(refs.valueEl, cell.valueText);
          patchAttr(refs.subEl, 'class', cell.subClass);
          patchText(refs.subEl, cell.subText);
        },
      });
    }

    // Initialize default 4-cell skeleton so hover/overview has zero initial height jump
    update({ data: null });

    return {
      el: matrixEl,
      refs: { update },
    };
  },
});

// --- src/components/widgets/ContextWindowWidget.js ---
/**
 * @fileoverview Standalone decoupled Context Window Widget (`ContextWindowWidget.js`).
 * Supports both interactive multi-agent inspector mode (`LiveOverviewView`)
 * and pointer-events-none in-place pre-allocated mode (`WindowOverlayShell` hover popup).
 */


const CTX_PILL_BASE_PAD_PX = 14;
const CTX_CJK_CHAR_PX = 11;
const CTX_ASCII_CHAR_PX = 6.1;
const CTX_PILL_GAP_PX = 4;
const CTX_DEFAULT_BAR_WIDTH_PX = 310;

function estimateCtxPillWidth(text) {
  let w = CTX_PILL_BASE_PAD_PX;
  for (const ch of String(text || '')) {
    w += ch.charCodeAt(0) > 255 ? CTX_CJK_CHAR_PX : CTX_ASCII_CHAR_PX;
  }
  return Math.ceil(w);
}

/**
 * 10 getter 
 */
const CTX_CHANNEL_DEFS = [
  {
    key: 'assistant',
    labelKey: 'ctx.ch.assistant',
    titleKey: 'ctx.ch.assistantTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-assistant',
    getValue: (c) => Number(c.assistantTokens || 0),
  },
  {
    key: 'toolResults',
    labelKey: 'ctx.ch.toolResults',
    titleKey: 'ctx.ch.toolResultsTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-tool-results',
    getValue: (c) => Number(c.toolResultsTokens || 0),
  },
  {
    key: 'userInput',
    labelKey: 'ctx.ch.userInput',
    titleKey: 'ctx.ch.userInputTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-user-input',
    getValue: (c) => Number(c.userInputTokens ?? c.messagesTokens ?? 0),
  },
  {
    key: 'subagent',
    labelKey: 'ctx.ch.subagent',
    titleKey: 'ctx.ch.subagentTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-subagent-msg',
    getValue: (c) => Number(c.subagentTokens || 0),
  },
  {
    key: 'checkpoint',
    labelKey: 'ctx.ch.checkpoint',
    titleKey: 'ctx.ch.checkpointTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-checkpoint',
    getValue: (c) => Number(c.checkpointTokens || 0),
  },
  {
    key: 'systemPrompt',
    labelKey: 'ctx.ch.systemPrompt',
    titleKey: 'ctx.ch.systemPromptTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-system-prompt',
    getValue: (c) => Number(c.systemPromptTokens || 0),
  },
  {
    key: 'systemTools',
    labelKey: 'ctx.ch.systemTools',
    titleKey: 'ctx.ch.systemToolsTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-system-tools',
    getValue: (c) => Number(c.systemToolsTokens || 0),
  },
  {
    key: 'mcpTools',
    labelKey: 'ctx.ch.mcpTools',
    titleKey: 'ctx.ch.mcpToolsTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-mcp-tools',
    getValue: (c) => Number(c.mcpToolsTokens || 0),
  },
  {
    key: 'skills',
    labelKey: 'ctx.ch.skills',
    titleKey: 'ctx.ch.skillsTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-skills',
    getValue: (c) => Number(c.skillsTokens || 0),
  },
  {
    key: 'userRules',
    labelKey: 'ctx.ch.userRules',
    titleKey: 'ctx.ch.userRulesTitle',
    get label() {
      return t(this.labelKey);
    },
    get title() {
      return t(this.titleKey);
    },
    segClass: 'seg-user-rules',
    getValue: (c) => Number(c.userRulesTokens || 0),
  },
];

const ContextWindowWidget = defineComponent({
  name: 'ContextWindowWidget',
  setup({ props, onCleanup }) {
    const interactiveInspector = props.interactiveInspector !== false;
    const getCtxAgentId =
      typeof props.getCtxAgentId === 'function'
        ? props.getCtxAgentId
        : () => uiStore.getState().ctxInspectorAgentId;
    const setCtxAgentId =
      typeof props.setCtxAgentId === 'function'
        ? props.setCtxAgentId
        : (nextId) => uiStore.setState({ ctxInspectorAgentId: nextId });
    const isVisibleFn =
      typeof props.isVisibleFn === 'function' ? props.isVisibleFn : () => true;

    const titleTextEl = h('span', { text: t('module.context') });
    const ctxAgentBadge = h('span', {
      className: 'agent-badge badge-main',
      hidden: true,
      text: t('fmt.mainAgent'),
    });
    const ctxSummaryText = h('span', { className: 'text-mono', text: '0 / 256.0k (0%)' });
    const ctxSegmentBar = ContextSegmentMeter({ context: {} });

    const ctxPillGroup = h('div', { className: 'ctx-pill-group' });
    const ctxInspectorBar = h(
      'div',
      { className: 'ctx-inspector-bar', hidden: true },
      [ctxPillGroup]
    );

    const ctxChannels = CTX_CHANNEL_DEFS.map((ch, idx) => {
      const swatchEl = h('span', { className: `swatch ${ch.segClass}` });
      const labelEl = h('span', { text: ch.label });
      const valEl = h('strong', { className: 'text-mono', text: '0' });
      const itemEl = h(
        'div',
        { className: 'legend-item', ...(interactiveInspector ? { title: ch.title } : {}) },
        [h('span', { className: 'legend-left' }, [swatchEl, labelEl]), valEl]
      );
      return { ch, defaultOrder: idx, swatchEl, labelEl, valEl, itemEl };
    });

    const ctxLegendGrid = h(
      'div',
      { className: 'ctx-legend-grid' },
      ctxChannels.map((entry) => entry.itemEl)
    );
    let lastLegendOrderSig = ctxChannels.map((entry) => entry.ch.key).join(',');
    let lastLocale = getEffectiveLocale();

    const children = [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('layers', { size: 13 }),
          titleTextEl,
          ctxAgentBadge,
        ]),
        h('span', { className: 'panel-meta' }, [ctxSummaryText]),
      ]),
    ];
    if (interactiveInspector) {
      children.push(ctxInspectorBar);
    }
    children.push(ctxSegmentBar.el, ctxLegendGrid);

    const ctxPanel = h('section', { className: 'panel' }, children);

    let latestData = null;
    let ctxPillsExpanded = false;
    let lastCascadeId = '';
    let cachedBarWidth = 0;

    function update({ data } = {}) {
      latestData = data || null;
      const curLocale = getEffectiveLocale();
      patchText(titleTextEl, t('module.context'));

      if (!data) {
        if (curLocale !== lastLocale) {
          lastLocale = curLocale;
          for (const entry of ctxChannels) {
            patchText(entry.labelEl, entry.ch.label);
            if (interactiveInspector) {
              patchAttr(entry.itemEl, 'title', entry.ch.title);
            }
          }
        }
        return;
      }

      let availRowWidth = CTX_DEFAULT_BAR_WIDTH_PX;
      if (interactiveInspector) {
        const measuredWidth =
          ctxInspectorBar.clientWidth || (ctxPanel.clientWidth ? ctxPanel.clientWidth - 24 : 0);
        if (measuredWidth > 160) {
          cachedBarWidth = measuredWidth;
        }
        availRowWidth = cachedBarWidth > 160 ? cachedBarWidth : CTX_DEFAULT_BAR_WIDTH_PX;

        const currentCascadeId = data.activeConversation?.cascadeId || '';
        if (currentCascadeId && currentCascadeId !== lastCascadeId) {
          if (lastCascadeId) {
            ctxPillsExpanded = false;
          }
          lastCascadeId = currentCascadeId;
        }
      }

      const {
        hasSubagents,
        effectiveCtxScope,
        agents,
        aggregated,
        scopedConv,
        ctxAgent,
      } = resolveScopedConversation(data, 'all', getCtxAgentId());

      const active = scopedConv || data.activeConversation || {};
      const ctx = ctxAgent?.context || active.context || {};

      patchAttr(ctxAgentBadge, 'hidden', !(hasSubagents && ctxAgent));
      if (hasSubagents && ctxAgent) {
        const badgeCls = getAgentBadgeClass(ctxAgent.index || 0, Boolean(ctxAgent.isMain));
        patchAttr(ctxAgentBadge, 'class', `agent-badge ${badgeCls}`);
        const badgeFullText = formatAgentLabel(ctxAgent);
        patchText(ctxAgentBadge, badgeFullText);
        if (interactiveInspector) {
          patchAttr(ctxAgentBadge, 'title', badgeFullText);
        }
      }

      if (interactiveInspector) {
        patchAttr(ctxInspectorBar, 'hidden', !hasSubagents);
        if (hasSubagents && ctxAgent) {
          const rawActiveBadge = aggregated?.activeAgentBadge || 'Main';
          const activeBadgeText =
            rawActiveBadge === 'Main'
              ? t('fmt.mainBadge')
              : rawActiveBadge.replace(/^Sub\s*(\d+)$/i, (_, n) => t('fmt.subBadge', { index: n }));

          const pillItems = [
            {
              key: 'auto',
              label: t('ctx.followActive', { badge: activeBadgeText }),
              title: t('ctx.followActiveTitle'),
              isActive: effectiveCtxScope === 'auto',
              mode: 'ctx-only',
            },
          ];

          const allAgentPills = agents.map((ag) => {
            const agPct = ag.context?.usedPct ?? 0;
            const agModelDisplay = resolveModelDisplayInfo(ag, data.settings, {
              fallback: t('fmt.unknownModel'),
            }).text;
            const badgeLabel = formatAgentBadgeText(ag);
            return {
              key: ag.agentId,
              label: `${badgeLabel} ${agPct}%`,
              title: `${formatAgentLabel(ag)} (${agModelDisplay} · ${t('header.convMetaSteps', { count: ag.stepCount || 0 })})`,
              isActive: effectiveCtxScope === ag.agentId,
              mode: 'ctx-only',
            };
          });

          const firstPillWidth =
            pillItems.length > 0 ? estimateCtxPillWidth(pillItems[0].label) : 0;
          const totalAllWidth = allAgentPills.reduce(
            (sum, p) => sum + CTX_PILL_GAP_PX + estimateCtxPillWidth(p.label),
            firstPillWidth
          );
          const needsCollapse = totalAllWidth > availRowWidth && allAgentPills.length > 2;

          if (needsCollapse && !ctxPillsExpanded) {
            const toggleSample = t('ctx.expandMore', { count: allAgentPills.length });
            const toggleReservePx = CTX_PILL_GAP_PX + estimateCtxPillWidth(toggleSample);
            let usedW = firstPillWidth;
            let fitCount = 0;
            for (let i = 0; i < allAgentPills.length; i += 1) {
              const pw = CTX_PILL_GAP_PX + estimateCtxPillWidth(allAgentPills[i].label);
              if (fitCount >= 1 && usedW + pw + toggleReservePx > availRowWidth) {
                break;
              }
              usedW += pw;
              fitCount += 1;
            }
            const maxKeep = Math.max(1, allAgentPills.length - 2);
            const maxCollapsedCount = Math.max(1, Math.min(maxKeep, fitCount));
            const visibleAgentPills = allAgentPills.slice(0, maxCollapsedCount);
            const activeHiddenPill = allAgentPills
              .slice(maxCollapsedCount)
              .find((p) => p.isActive);
            if (activeHiddenPill) {
              if (visibleAgentPills.length >= 2) {
                visibleAgentPills[visibleAgentPills.length - 1] = activeHiddenPill;
              } else {
                visibleAgentPills.push(activeHiddenPill);
              }
            }
            const hiddenCount = allAgentPills.length - visibleAgentPills.length;
            pillItems.push(...visibleAgentPills, {
              key: '__toggle_more__',
              label: t('ctx.expandMore', { count: hiddenCount }),
              title: t('ctx.expandMoreTitle', { count: allAgentPills.length - 1 }),
              isActive: false,
              isMoreToggle: true,
              mode: 'toggle-expand',
            });
          } else {
            pillItems.push(...allAgentPills);
            if (needsCollapse) {
              pillItems.push({
                key: '__toggle_more__',
                label: t('ctx.collapse'),
                title: t('ctx.collapseTitle'),
                isActive: false,
                isMoreToggle: true,
                mode: 'toggle-expand',
              });
            }
          }

          patchKeyedList(ctxPillGroup, pillItems, {
            keyFn: (item) => item.key,
            sigFn: (item) =>
              `${item.key}:${item.label}:${item.isActive}:${item.isMoreToggle}:${item.mode}:${item.title}`,
            createRow: () => {
              const btn = h('button', { type: 'button', className: 'ctx-agent-pill' });
              return { el: btn, refs: { btn } };
            },
            updateRow: (refs, item) => {
              patchText(refs.btn, item.label);
              patchAttr(refs.btn, 'title', item.title);
              patchClasses(refs.btn, {
                'is-active': item.isActive,
                'is-more-toggle': Boolean(item.isMoreToggle),
              });
              refs.btn.onclick = () => {
                if (item.mode === 'toggle-expand') {
                  ctxPillsExpanded = !ctxPillsExpanded;
                  if (latestData) update({ data: latestData });
                } else {
                  setCtxAgentId(item.key);
                }
              };
            },
          });
        }
      }

      const limitTokens = Number(ctx.compactionLimitTokens || ctx.limitTokens || 256000);
      const totalTokens = Number(ctx.totalTokens || 0);
      const usedPct =
        limitTokens > 0 ? Math.min(100, +((totalTokens / limitTokens) * 100).toFixed(1)) : 0;
      const ctxToneCls =
        usedPct >= 88 ? 'tone-danger' : usedPct >= 70 ? 'tone-warn' : '';
      patchAttr(ctxSummaryText, 'class', ctxToneCls ? `text-mono ${ctxToneCls}` : 'text-mono');
      patchText(
        ctxSummaryText,
        `${formatTokens(totalTokens)} / ${formatTokens(limitTokens)} (${usedPct}%)`
      );
      ctxSegmentBar.setProps({ context: { ...ctx, limitTokens, usedPct } });

      if (interactiveInspector) {
        const localeChanged = curLocale !== lastLocale;
        lastLocale = curLocale;
        const scored = ctxChannels.map((entry) => {
          const val = entry.ch.getValue(ctx);
          if (localeChanged) {
            patchText(entry.labelEl, entry.ch.label);
            patchAttr(entry.itemEl, 'title', entry.ch.title);
          }
          patchText(entry.valEl, formatTokens(val));
          return { entry, val };
        });
        scored.sort((a, b) => b.val - a.val || a.entry.defaultOrder - b.entry.defaultOrder);
        const nextLegendOrderSig = scored.map((x) => x.entry.ch.key).join(',');
        if (nextLegendOrderSig !== lastLegendOrderSig) {
          lastLegendOrderSig = nextLegendOrderSig;
          for (const { entry } of scored) {
            ctxLegendGrid.appendChild(entry.itemEl);
          }
        }
      } else {
        lastLocale = curLocale;
        const scoredChannels = CTX_CHANNEL_DEFS.map((ch, defaultOrder) => ({
          ch,
          defaultOrder,
          val: ch.getValue(ctx),
        }));
        scoredChannels.sort((a, b) => b.val - a.val || a.defaultOrder - b.defaultOrder);
        for (let i = 0; i < ctxChannels.length; i += 1) {
          const slot = ctxChannels[i];
          const item = scoredChannels[i];
          if (!slot || !item) continue;
          patchAttr(slot.swatchEl, 'class', `swatch ${item.ch.segClass}`);
          patchText(slot.labelEl, item.ch.label);
          patchText(slot.valEl, formatTokens(item.val));
        }
      }
    }

    let ro = null;
    if (interactiveInspector && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (!isVisibleFn()) return;
        const nextW =
          ctxInspectorBar.clientWidth || (ctxPanel.clientWidth ? ctxPanel.clientWidth - 24 : 0);
        if (nextW > 160 && Math.abs(nextW - cachedBarWidth) >= 6) {
          cachedBarWidth = nextW;
          if (latestData?.activeConversation?.hasSubagents) {
            update({ data: latestData });
          }
        }
      });
      ro.observe(ctxPanel);
    }

    onCleanup(() => {
      if (ro) ro.disconnect();
      ctxSegmentBar.destroy();
    });

    return {
      el: ctxPanel,
      refs: { update, ctxSegmentBar },
    };
  },
});

// --- src/components/widgets/QuotaPoolsWidget.js ---
/**
 * @fileoverview Standalone decoupled Quota Pools Widget (`QuotaPoolsWidget.js`).
 * Renders dynamic multi-pool quota bars (Gemini, Argon/Carbon, Claude & GPT)
 * and weekly summary footer for both `LiveOverviewView` and `WindowOverlayShell`.
 */


/**
 * Gemini Claude & GPT 
 *
 * @param {object|null|undefined} quotas
 * @param {number} minuteTick
 * @param {{ isPending?: boolean }} [options]
 * @returns {Array<object>}
 */
function buildQuotaPoolItems(quotas, minuteTick = 0, { isPending = false } = {}) {
  const safeQuotas = quotas || {};
  const activePool = safeQuotas.activePool || {};
  const rawPools =
    Array.isArray(safeQuotas.pools) && safeQuotas.pools.length > 0
      ? safeQuotas.pools
      : [
          { poolKey: 'Gemini', poolLabel: 'Gemini', family: 'Gemini' },
          { poolKey: 'Claude & GPT', poolLabel: 'Claude & GPT', family: 'Claude & GPT' },
        ];
  const weekly = safeQuotas.weekly || {};
  const poolItems = rawPools.map((p) => {
    const key = p.poolKey || p.family || p.poolLabel || 'Other';
    const poolLabel = p.poolLabel || p.family || key;
    const isActivePool =
      Boolean(activePool.family) &&
      (activePool.poolKey === key ||
        activePool.family === p.family ||
        (key === 'Claude & GPT' && ['Claude', 'GPT'].includes(activePool.family)));
    return {
      key,
      poolLabel,
      poolData: p,
      fallbackWeekly: weekly,
      isActivePool,
      minuteTick,
      isPending,
    };
  });
  if (
    weekly?.isOfficial === false &&
    poolItems.length > 0 &&
    !poolItems.some((item) => item.isActivePool)
  ) {
    poolItems[0].isActivePool = true;
  }
  return poolItems;
}

/**
 * DOM 5h 
 */
function createPoolQuotaRow() {
  const title5h = h('span', { className: 'quota-win-title', text: '5h' });
  const usage5h = h('span', { className: 'quota-win-usage', hidden: true, text: '' });
  const left5h = h('span', { className: 'quota-win-left' }, [title5h, usage5h]);
  const meta5h = h('span', { className: 'panel-meta quota-win-meta text-mono', text: '--' });
  const fill5h = h('div', { className: 'progress-fill' });
  const row5h = h('div', { style: 'display: flex; flex-direction: column; gap: 4px;' }, [
    h('div', { className: 'panel-header quota-win-head' }, [left5h, meta5h]),
    h('div', { className: 'progress-track' }, [fill5h]),
  ]);

  const titleWk = h('span', { className: 'quota-win-title', text: t('quota.weeklyShort') });
  const usageWk = h('span', { className: 'quota-win-usage', hidden: true, text: '' });
  const leftWk = h('span', { className: 'quota-win-left' }, [titleWk, usageWk]);
  const metaWk = h('span', { className: 'panel-meta quota-win-meta text-mono', text: '--' });
  const fillWk = h('div', { className: 'progress-fill' });
  const rowWk = h('div', { style: 'display: flex; flex-direction: column; gap: 4px;' }, [
    h('div', { className: 'panel-header quota-win-head' }, [leftWk, metaWk]),
    h('div', { className: 'progress-track' }, [fillWk]),
  ]);

  const el = h('div', { style: 'display: flex; flex-direction: column; gap: 8px;' }, [
    row5h,
    rowWk,
  ]);

  return {
    el,
    refs: {
      row5h,
      left5h,
      title5h,
      usage5h,
      meta5h,
      fill5h,
      rowWk,
      leftWk,
      titleWk,
      usageWk,
      metaWk,
      fillWk,
    },
  };
}

/**
 * 
 */
function formatQuotaSummaryFooter(quotas, account) {
  const weekly = quotas?.weekly || {};
  const isCustomLocal = weekly.isOfficial === false;
  const tokStr = formatTokens(weekly.tokens || 0);
  const costStr = formatUsd(weekly.costUsd || 0);
  const leftText = isCustomLocal
    ? t('quota.footTokensCustom', { tok: tokStr, cost: costStr })
    : t('quota.footTokensCycle', { tok: tokStr, cost: costStr });
  const rightText =
    Number(account?.aiCredits) > 0
      ? t('quota.footCredits', { credits: account.aiCredits })
      : isCustomLocal
        ? t('quota.footCallsCustom', { calls: weekly.calls || 0 })
        : t('quota.footCallsCycle', { calls: weekly.calls || 0 });
  const tooltip = isCustomLocal ? t('quota.footTipCustom') : t('quota.footTipCycle');
  return { leftText, rightText, tooltip };
}

/**
 * 5h 
 */
function syncPoolQuotaRow(refs, item, idx, rowEl) {
  const { poolData, poolLabel, fallbackWeekly, isActivePool, isPending } = item;
  patchAttr(
    rowEl,
    'style',
    idx === 0
      ? 'display: flex; flex-direction: column; gap: 8px;'
      : 'display: flex; flex-direction: column; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border-hairline);'
  );

  const has5h = poolData?.usedPct != null && poolData?.remainingPct != null;
  const used5hVal = has5h ? Number(poolData.usedPct) : 0;
  const rem5hVal = has5h ? Number(poolData.remainingPct) : 0;

  const useCustomWeekly = Boolean(isActivePool && fallbackWeekly?.isOfficial === false);
  const wkUsedRaw = useCustomWeekly
    ? fallbackWeekly?.usedPct
    : poolData?.weeklyUsedPct ?? (isActivePool ? fallbackWeekly?.usedPct : null);
  const wkRemRaw = useCustomWeekly
    ? fallbackWeekly?.remainingPct
    : poolData?.weeklyRemainingPct ?? (isActivePool ? fallbackWeekly?.remainingPct : null);
  const wkResetRaw = useCustomWeekly
    ? fallbackWeekly?.resetTime || poolData?.weeklyResetTime
    : poolData?.weeklyResetTime || (isActivePool ? fallbackWeekly?.resetTime : null);
  const hasWk = wkUsedRaw != null && wkRemRaw != null;
  const usedWkVal = hasWk ? Number(wkUsedRaw) : 0;
  const remWkVal = hasWk ? Number(wkRemRaw) : 0;

  const hide5h = !has5h && hasWk;
  const hideWk = !hasWk && has5h;
  refs.row5h.hidden = hide5h;
  refs.row5h.style.display = hide5h ? 'none' : 'flex';
  refs.rowWk.hidden = hideWk;
  refs.rowWk.style.display = hideWk ? 'none' : 'flex';

  const fallbackMetaText = isPending ? t('quota.loading') : t('quota.failed');

  patchText(refs.title5h, `5h (${poolLabel})`);
  const c5h = poolData?.cycle5h;
  if (!isPending && has5h && c5h && (c5h.tokens != null || c5h.costUsd != null)) {
    const tok5h = formatTokens(c5h.tokens || 0);
    const cost5h = formatUsd(c5h.costUsd || 0);
    const calls5h = Number(c5h.calls || 0);
    refs.usage5h.hidden = false;
    patchText(refs.usage5h, `· ${tok5h} (${cost5h})`);
    patchAttr(
      refs.left5h,
      'title',
      t('quota.cycle5hTitle', {
        pool: poolLabel,
        tok: tok5h,
        cost: cost5h,
        calls: calls5h,
      })
    );
  } else {
    refs.usage5h.hidden = true;
    patchText(refs.usage5h, '');
    patchAttr(refs.left5h, 'title', null);
  }
  const fmtPct1 = (v) => {
    const n = Math.max(0, Math.min(100, Number(v || 0)));
    const r = +n.toFixed(1);
    return r >= 100 ? '100' : r.toFixed(1);
  };
  patchText(
    refs.meta5h,
    has5h
      ? t('quota.usedAndLeft', {
          reset: formatCountdown(poolData.resetTime),
          used: fmtPct1(used5hVal),
          rem: fmtPct1(rem5hVal),
        })
      : fallbackMetaText
  );
  patchStyleVar(refs.fill5h, '--fill-w', `${Math.min(100, used5hVal)}%`);
  patchClasses(refs.fill5h, {
    'tone-warn': used5hVal >= 70 && used5hVal < 85,
    'tone-danger': used5hVal >= 85,
  });

  const customTitle =
    useCustomWeekly && fallbackWeekly?.title
      ? fallbackWeekly.title
      : t('quota.weeklyPool', { pool: poolLabel });
  patchText(refs.titleWk, customTitle);
  const cWk = useCustomWeekly
    ? fallbackWeekly
    : poolData?.cycleWeekly || (isActivePool ? fallbackWeekly : null);
  if (!isPending && hasWk && cWk && (cWk.tokens != null || cWk.costUsd != null)) {
    const tokWk = formatTokens(cWk.tokens || 0);
    const costWk = formatUsd(cWk.costUsd || 0);
    const callsWk = Number(cWk.calls || 0);
    refs.usageWk.hidden = false;
    patchText(refs.usageWk, `· ${tokWk} (${costWk})`);
    patchAttr(
      refs.leftWk,
      'title',
      useCustomWeekly
        ? t('quota.cycleWkCustomTitle', { tok: tokWk, cost: costWk, calls: callsWk })
        : t('quota.cycleWkPoolTitle', {
            pool: poolLabel,
            tok: tokWk,
            cost: costWk,
            calls: callsWk,
          })
    );
  } else {
    refs.usageWk.hidden = true;
    patchText(refs.usageWk, '');
    patchAttr(refs.leftWk, 'title', null);
  }
  patchText(
    refs.metaWk,
    hasWk
      ? t('quota.usedAndLeft', {
          reset: formatCountdown(wkResetRaw),
          used: fmtPct1(usedWkVal),
          rem: fmtPct1(remWkVal),
        })
      : fallbackMetaText
  );
  patchStyleVar(refs.fillWk, '--fill-w', `${Math.min(100, usedWkVal)}%`);
  patchClasses(refs.fillWk, {
    'tone-warn': usedWkVal >= 70 && usedWkVal < 85,
    'tone-danger': usedWkVal >= 85,
  });
}

function quotaPoolRowSig(item, idx) {
  const c5h = item.poolData?.cycle5h;
  const cWk = item.poolData?.cycleWeekly;
  const fw = item.fallbackWeekly;
  return `${getEffectiveLocale()}:${idx}:${item.poolLabel}:${item.isActivePool}:${Boolean(item.isPending)}:${item.minuteTick}:${item.poolData?.usedPct}:${item.poolData?.remainingPct}:${item.poolData?.resetTime}:${item.poolData?.weeklyUsedPct}:${item.poolData?.weeklyRemainingPct}:${item.poolData?.weeklyResetTime}:${c5h?.tokens}:${c5h?.costUsd}:${c5h?.calls}:${cWk?.tokens}:${cWk?.costUsd}:${cWk?.calls}:${fw?.isOfficial}:${fw?.usedPct}:${fw?.remainingPct}:${fw?.resetTime}:${fw?.title}:${fw?.tokens}:${fw?.costUsd}:${fw?.calls}`;
}

const QuotaPoolsWidget = defineComponent({
  name: 'QuotaPoolsWidget',
  setup({ props }) {
    const compactHover = Boolean(props.compactHover);
    const titleTextEl = h('span', { text: t('module.quotas') });
    const tierBadge = h('span', { className: 'panel-meta', text: 'Google AI · Pro' });
    const poolsListEl = h(
      'div',
      compactHover
        ? { className: 'wm-hover-quota-pools' }
        : { style: 'display: flex; flex-direction: column; gap: 0;' }
    );

    if (compactHover) {
      patchKeyedList(poolsListEl, buildQuotaPoolItems(null, 0, { isPending: true }), {
        keyFn: (item) => item.key,
        sigFn: quotaPoolRowSig,
        createRow: createPoolQuotaRow,
        updateRow: syncPoolQuotaRow,
      });
    }

    const initFoot = formatQuotaSummaryFooter(null, null);
    const wkFootLeft = h('span', { className: 'text-muted', text: initFoot.leftText });
    const wkFootRight = h('span', {
      className: 'text-muted',
      text: compactHover ? initFoot.rightText : '',
    });

    const quotaPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('pulse', { size: 13 }),
          titleTextEl,
        ]),
        tierBadge,
      ]),
      poolsListEl,
      h(
        'div',
        compactHover
          ? { className: 'panel-header wm-hover-quota-foot' }
          : { className: 'panel-header', style: 'font-size: var(--fs-md); padding-top: 2px;' },
        [wkFootLeft, wkFootRight]
      ),
    ]);

    function update({ data, minuteTick } = {}) {
      patchText(titleTextEl, t('module.quotas'));
      if (!data) {
        if (compactHover) {
          patchKeyedList(poolsListEl, buildQuotaPoolItems(null, 0, { isPending: true }), {
            keyFn: (item) => item.key,
            sigFn: quotaPoolRowSig,
            createRow: createPoolQuotaRow,
            updateRow: syncPoolQuotaRow,
          });
          const pendingFoot = formatQuotaSummaryFooter(null, null);
          patchText(wkFootLeft, pendingFoot.leftText);
          patchText(wkFootRight, pendingFoot.rightText);
        }
        return;
      }

      const quotas = data.quotas || {};
      const effTick = Number.isFinite(minuteTick) ? minuteTick : Math.floor(Date.now() / 30000);
      patchText(
        tierBadge,
        `${data.account?.tierName || 'Google AI'} · ${data.account?.planName || 'Pro'}`
      );
      patchKeyedList(poolsListEl, buildQuotaPoolItems(quotas, effTick), {
        keyFn: (item) => item.key,
        sigFn: quotaPoolRowSig,
        createRow: createPoolQuotaRow,
        updateRow: syncPoolQuotaRow,
      });

      const footSummary = formatQuotaSummaryFooter(quotas, data.account);
      patchText(wkFootLeft, footSummary.leftText);
      patchText(wkFootRight, footSummary.rightText);
      patchAttr(wkFootLeft, 'title', footSummary.tooltip);
      patchAttr(wkFootRight, 'title', footSummary.tooltip);
    }

    return {
      el: quotaPanel,
      refs: { update, poolsListEl },
    };
  },
});

// --- src/components/widgets/LiveActivityWidget.js ---
/**
 * @fileoverview Standalone decoupled Live Running Tasks Widget (`LiveActivityWidget.js`).
 * Displays active multi-session running conversations & collapsible subagent activity
 * with an isolated 1s elapsed timer lifecycle.
 */


const LiveActivityWidget = defineComponent({
  name: 'LiveActivityWidget',
  setup({ props, onCleanup }) {
    const interactive = props.interactive !== false;
    const preview = Boolean(props.preview);
    const getCtxAgentId =
      typeof props.getCtxAgentId === 'function'
        ? props.getCtxAgentId
        : () => uiStore.getState().ctxInspectorAgentId;
    const isVisibleFn =
      typeof props.isVisibleFn === 'function' ? props.isVisibleFn : () => true;

    const liveActivityBar = h('div', {
      className: 'live-activity-list',
      hidden: true,
      'aria-live': 'polite',
    });

    const expandedTaskConvIds = new Set();
    const activityTimersMap = new Map();
    let liveTickTimer = null;
    let latestData = null;

    function bindLiveElapsedTimer(timerKey, sig, rawStartMs, targetEl) {
      const now = Date.now();
      const prev = activityTimersMap.get(timerKey);
      let startMs = prev?.startMs || 0;
      if (!prev || prev.sig !== sig) {
        const validRaw = Number(rawStartMs || 0);
        startMs = validRaw > 0 && validRaw <= now + 2000 ? validRaw : now;
      } else if (startMs <= 0 && Number(rawStartMs) > 0 && Number(rawStartMs) <= now + 2000) {
        startMs = Number(rawStartMs);
      }
      activityTimersMap.set(timerKey, { sig, startMs, el: targetEl });
      const elapsedSec = Math.max(0, (now - startMs) / 1000);
      patchText(targetEl, formatElapsedSec(elapsedSec));
    }

    function updateLiveElapsedDisplay() {
      const now = Date.now();
      for (const entry of activityTimersMap.values()) {
        if (!entry?.el) continue;
        const elapsedSec = entry.startMs > 0 ? Math.max(0, (now - entry.startMs) / 1000) : 0;
        patchText(entry.el, formatElapsedSec(elapsedSec));
      }
    }

    function pauseTicker() {
      if (liveTickTimer) {
        clearInterval(liveTickTimer);
        liveTickTimer = null;
      }
    }

    function stopLiveTicker() {
      pauseTicker();
      activityTimersMap.clear();
    }

    function ensureLiveTicker() {
      if (!isVisibleFn() || activityTimersMap.size === 0) {
        pauseTicker();
        return;
      }
      if (!liveTickTimer) {
        liveTickTimer = setInterval(updateLiveElapsedDisplay, 1000);
      }
    }

    function resumeTicker() {
      if (activityTimersMap.size > 0) {
        updateLiveElapsedDisplay();
        ensureLiveTicker();
      }
    }

    function createLiveTaskCard() {
      const dotIcon = createSvgIcon('dot', { size: 11 });
      patchClasses(dotIcon, { 'is-pulsing': true });
      const dotWrap = h('span', { className: 'live-activity-dot' }, [dotIcon]);
      const titleEl = h('strong', {
        className: 'live-task-title',
        text: t('live.currentSession'),
      });
      const subToggleBtn = h('button', {
        type: 'button',
        className: 'live-sub-toggle',
        hidden: true,
        text: t('live.subToggleIdle', { total: 0, arrow: '▸' }),
      });
      const elapsedEl = h('span', {
        className: 'live-activity-elapsed text-mono',
        text: '0s',
      });

      const headerEl = h('div', { className: 'live-task-header' }, [
        h('div', { className: 'live-task-title-wrap' }, [dotWrap, titleEl]),
        h('div', { className: 'live-task-header-right' }, [subToggleBtn, elapsedEl]),
      ]);

      const mainBadge = h('span', {
        className: 'agent-badge badge-main',
        hidden: true,
        text: t('fmt.mainBadge'),
      });
      const mainPhase = h('strong', {
        className: 'live-activity-phase',
        text: t('live.thinking'),
      });
      const mainProgress = h('span', {
        className: 'live-activity-progress text-mono',
        hidden: true,
        text: '',
      });
      const mainSep = h('span', { className: 'live-activity-sep', hidden: true, text: '·' });
      const mainDetail = h('span', {
        className: 'live-activity-detail',
        hidden: true,
        text: '',
      });

      const mainRowEl = h('div', { className: 'live-task-main-row' }, [
        mainBadge,
        mainPhase,
        mainProgress,
        mainSep,
        mainDetail,
      ]);

      const subListEl = h('div', { className: 'live-sub-list', hidden: true });
      const cardEl = h('div', { className: 'live-task-card' }, [headerEl, mainRowEl, subListEl]);

      return {
        el: cardEl,
        refs: {
          cardEl,
          dotIcon,
          titleEl,
          subToggleBtn,
          elapsedEl,
          mainBadge,
          mainPhase,
          mainProgress,
          mainSep,
          mainDetail,
          subListEl,
        },
      };
    }

    function createLiveSubRow() {
      const subBadge = h('span', {
        className: 'agent-badge badge-sub-1',
        text: t('fmt.subBadge', { index: 1 }),
      });
      const subRole = h('span', { className: 'live-sub-role', text: t('fmt.subAgent') });
      const subSummary = h('span', { className: 'live-sub-summary', text: '' });
      const subElapsed = h('span', { className: 'live-sub-elapsed text-mono', text: '0s' });

      const rowEl = h('div', { className: 'live-sub-row' }, [
        h('div', { className: 'live-sub-left' }, [subBadge, subRole, subSummary]),
        subElapsed,
      ]);

      return {
        el: rowEl,
        refs: {
          rowEl,
          subBadge,
          subRole,
          subSummary,
          subElapsed,
        },
      };
    }

    function update({ data } = {}) {
      latestData = data || null;
      if (!data) {
        patchAttr(liveActivityBar, 'hidden', true);
        stopLiveTicker();
        return;
      }

      const { agents, aggregated } = resolveScopedConversation(
        data,
        'all',
        getCtxAgentId()
      );

      const rawRunningList =
        Array.isArray(data.runningConversations) && data.runningConversations.length > 0
          ? data.runningConversations
          : data.activeConversation?.isRunning || aggregated?.isRunning
            ? [
                {
                  cascadeId: data.activeConversation?.cascadeId || 'current',
                  title: data.activeConversation?.title || t('live.currentSession'),
                  isCurrentSelected: true,
                  isMainRunning: Boolean(data.activeConversation?.isRunning),
                  isRunning: true,
                  mainActivity:
                    data.activeConversation?.liveActivity || aggregated?.liveActivity || null,
                  subagentCount: Math.max(0, agents.length - 1),
                  runningSubagentCount: agents.filter((a) => !a.isMain && a.isRunning).length,
                  subagents: agents
                    .filter((a) => !a.isMain)
                    .map((s, idx) => ({
                      cascadeId: s.cascadeId || s.agentId,
                      index: s.index || idx + 1,
                      badgeText: formatAgentBadgeText({ ...s, index: s.index || idx + 1 }),
                      shortLabel: s.shortLabel || `${t('fmt.subAgent')} #${idx + 1}`,
                      role: s.role || `${t('fmt.subAgent')} #${idx + 1}`,
                      isRunning: Boolean(s.isRunning),
                      stepCount: Number(s.stepCount || 0),
                      lastModifiedMs: s.lastModifiedMs || 0,
                      liveActivity: s.liveActivity || {
                        phase: s.isRunning ? 'thinking' : 'done',
                        label: s.isRunning ? t('live.thinking') : t('live.done'),
                        detail: '',
                        stepProgress: '',
                        startedAtMs: s.lastModifiedMs || 0,
                        signature: `${s.agentId}:${s.stepCount || 0}`,
                      },
                    })),
                },
              ]
            : [];

      const hasRunningTasks = rawRunningList.length > 0;
      patchAttr(liveActivityBar, 'hidden', !hasRunningTasks);
      if (!hasRunningTasks) {
        stopLiveTicker();
        expandedTaskConvIds.clear();
        return;
      }

      const activeTimerKeys = new Set();
      for (const item of rawRunningList) {
        activeTimerKeys.add(`main:${item.cascadeId}`);
        for (const sub of item.subagents || []) {
          if (sub?.isRunning) {
            activeTimerKeys.add(`sub:${sub.cascadeId}`);
          }
        }
      }

      const runningIdsSet = new Set(rawRunningList.map((item) => item.cascadeId));
      for (const id of [...expandedTaskConvIds]) {
        if (!runningIdsSet.has(id)) {
          expandedTaskConvIds.delete(id);
        }
      }

      const locale = getEffectiveLocale();
      patchKeyedList(liveActivityBar, rawRunningList, {
        keyFn: (item) => item.cascadeId,
        sigFn: (item) => {
          const isExp = interactive
            ? expandedTaskConvIds.has(item.cascadeId)
            : Number(item.runningSubagentCount || 0) > 0;
          const subSig = (item.subagents || [])
            .map(
              (s) =>
                `${s.cascadeId}:${s.isRunning}:${s.stepCount}:${s.liveActivity?.signature || ''}:${s.liveActivity?.startedAtMs || 0}`
            )
            .join('|');
          return `${locale}:${item.cascadeId}:${item.title}:${item.isMainRunning}:${item.subagentCount}:${item.runningSubagentCount}:${isExp}:${item.mainActivity?.signature || ''}:${item.mainActivity?.startedAtMs || 0}:${subSig}`;
        },
        createRow: createLiveTaskCard,
        updateRow: (refs, item) => {
          const act = item.mainActivity || {
            phase: 'thinking',
            label: t('live.thinking'),
            detail: '',
            stepProgress: '',
            startedAtMs: item.lastModifiedMs || 0,
            signature: `fallback:${item.lastModifiedMs || 0}`,
          };

          const isWaiting = act.phase === 'waiting';
          const isCompacting = act.phase === 'compacting';
          patchClasses(refs.cardEl, {
            'is-waiting': isWaiting,
            'is-compacting': isCompacting,
          });
          patchClasses(refs.dotIcon, { 'is-pulsing': true });

          const convTitle = item.title || item.cascadeId?.slice(0, 8) || t('live.currentSession');
          patchText(refs.titleEl, convTitle);
          if (interactive && !preview) {
            patchAttr(refs.titleEl, 'title', t('live.switchSessionTitle', { title: convTitle }));
            refs.titleEl.onclick = () => {
              if (item.cascadeId && item.cascadeId !== 'current') {
                uiStore.setState({ selectedAgentScope: 'all', ctxInspectorAgentId: 'auto' });
                telemetryStore.setState({ selectedConversationId: item.cascadeId });
                fetchTelemetry({ force: false });
              }
            };
          }

          const subCount = Number(item.subagentCount || item.subagents?.length || 0);
          const runSubCount = Number(item.runningSubagentCount || 0);
          const isExpanded = interactive
            ? expandedTaskConvIds.has(item.cascadeId)
            : runSubCount > 0;
          patchText(refs.mainBadge, t('fmt.mainBadge'));
          patchAttr(refs.mainBadge, 'hidden', subCount === 0);
          patchAttr(refs.subToggleBtn, 'hidden', subCount === 0);
          if (subCount > 0) {
            const arrow = isExpanded ? '▾' : '▸';
            const toggleText =
              runSubCount > 0
                ? t('live.subToggleRunning', { run: runSubCount, total: subCount, arrow })
                : t('live.subToggleIdle', { total: subCount, arrow });
            patchText(refs.subToggleBtn, toggleText);
            patchClasses(refs.subToggleBtn, { 'is-expanded': isExpanded });
            if (interactive) {
              patchAttr(
                refs.subToggleBtn,
                'title',
                isExpanded ? t('live.subCollapseTitle') : t('live.subExpandTitle')
              );
              refs.subToggleBtn.onclick = (e) => {
                e.stopPropagation();
                if (expandedTaskConvIds.has(item.cascadeId)) {
                  expandedTaskConvIds.delete(item.cascadeId);
                } else {
                  expandedTaskConvIds.add(item.cascadeId);
                }
                if (latestData) update({ data: latestData });
              };
            }
          }

          const mainTimerKey = `main:${item.cascadeId}`;
          activeTimerKeys.add(mainTimerKey);
          bindLiveElapsedTimer(
            mainTimerKey,
            `${item.cascadeId}:${act.signature || act.label}`,
            act.startedAtMs,
            refs.elapsedEl
          );

          const translatedActLabel = translateLiveActivityText(act.label) || t('live.thinking');
          patchText(refs.mainPhase, translatedActLabel);
          const progText = act.stepProgress ? `[${act.stepProgress}]` : '';
          patchAttr(refs.mainProgress, 'hidden', !progText);
          if (progText) {
            patchText(refs.mainProgress, progText);
          }

          const detailStr = translateLiveActivityText(act.detail || '');
          patchAttr(refs.mainSep, 'hidden', !detailStr);
          patchAttr(refs.mainDetail, 'hidden', !detailStr);
          patchText(refs.mainDetail, detailStr);

          if (interactive) {
            const fullTooltip = `[${convTitle}] ${t('fmt.mainAgent')} · ${translatedActLabel}${progText ? ` ${progText}` : ''}${detailStr ? ` · ${detailStr}` : ''}`;
            patchAttr(refs.cardEl, 'title', fullTooltip);
          }

          const showSubs = subCount > 0 && isExpanded;
          patchAttr(refs.subListEl, 'hidden', !showSubs);
          if (showSubs) {
            const subItems = item.subagents || [];
            patchKeyedList(refs.subListEl, subItems, {
              keyFn: (sub) => sub.cascadeId,
              sigFn: (sub) =>
                `${locale}:${sub.cascadeId}:${sub.role}:${sub.isRunning}:${sub.stepCount}:${sub.liveActivity?.signature || ''}:${sub.isRunning ? activityTimersMap.has(`sub:${sub.cascadeId}`) : true}`,
              createRow: createLiveSubRow,
              updateRow: (subRefs, sub) => {
                const subAct = sub.liveActivity || {
                  phase: sub.isRunning ? 'thinking' : 'done',
                  label: sub.isRunning ? t('live.thinking') : t('live.done'),
                  detail: '',
                  stepProgress: '',
                  startedAtMs: sub.lastModifiedMs || 0,
                };
                patchClasses(subRefs.rowEl, { 'is-done': !sub.isRunning });

                const badgeCls = getAgentBadgeClass(sub.index || 1, false);
                const subBadgeText = formatAgentBadgeText({
                  ...sub,
                  isMain: false,
                  index: sub.index || 1,
                });
                patchAttr(subRefs.subBadge, 'class', `agent-badge ${badgeCls}`);
                patchText(subRefs.subBadge, subBadgeText);

                const roleText = sub.role || sub.shortLabel || t('fmt.subAgent');
                patchText(subRefs.subRole, roleText);

                const rawSubLabel = sub.isRunning
                  ? translateLiveActivityText(subAct.label || '')
                  : translateLiveActivityText(subAct.label || '') || t('live.done');
                const subProg = subAct.stepProgress ? ` [${subAct.stepProgress}]` : '';
                const translatedSubDetail = translateLiveActivityText(subAct.detail || '');
                const summaryStr = [`${rawSubLabel}${subProg}`.trim(), translatedSubDetail]
                  .filter(Boolean)
                  .join(' ');
                patchAttr(subRefs.subSummary, 'hidden', !summaryStr);
                patchText(subRefs.subSummary, summaryStr);

                if (interactive) {
                  patchAttr(
                    subRefs.rowEl,
                    'title',
                    `[${subBadgeText}] ${roleText}${summaryStr ? ` ${summaryStr}` : ''}`
                  );
                }

                if (sub.isRunning) {
                  const subTimerKey = `sub:${sub.cascadeId}`;
                  activeTimerKeys.add(subTimerKey);
                  bindLiveElapsedTimer(
                    subTimerKey,
                    `${sub.cascadeId}:${subAct.signature || subAct.label}`,
                    subAct.startedAtMs,
                    subRefs.subElapsed
                  );
                } else {
                  activityTimersMap.delete(`sub:${sub.cascadeId}`);
                  patchText(
                    subRefs.subElapsed,
                    t('header.convMetaSteps', { count: sub.stepCount || 0 })
                  );
                }
              },
            });
          }
        },
      });

      for (const key of [...activityTimersMap.keys()]) {
        if (!activeTimerKeys.has(key)) {
          activityTimersMap.delete(key);
        }
      }
      updateLiveElapsedDisplay();
      ensureLiveTicker();
    }

    onCleanup(() => {
      stopLiveTicker();
    });

    return {
      el: liveActivityBar,
      refs: {
        update,
        pauseTicker,
        resumeTicker,
        stopLiveTicker,
      },
    };
  },
});

// --- src/registries/widgetRegistry.js ---
/**
 * @fileoverview Decoupled Overview & Hover Widget Registry (`widgetRegistry.js`).
 * Maps module keys (`metrics`, `context`, `quotas`, `live_tasks`) to standalone
 * widget components and provides `createDynamicWidgetHost` for zero-hardcode mounting,
 * live reordering, and clean instance disposal.
 */


const OVERVIEW_WIDGET_KEYS = Object.freeze([
  'active_model',
  'metrics',
  'context',
  'quotas',
  'live_tasks',
]);

const OVERVIEW_WIDGET_REGISTRY = Object.freeze({
  active_model: {
    key: 'active_model',
    labelKey: 'module.active_model',
    create: ({ mode, isVisibleFn, preview }) =>
      ActiveModelWidget({ mode, isVisibleFn, preview }),
  },
  metrics: {
    key: 'metrics',
    labelKey: 'module.metrics',
    create: ({ mode, isVisibleFn, preview, getCtxAgentId }) =>
      MetricMatrixWidget({ mode, isVisibleFn, preview, getCtxAgentId }),
  },
  context: {
    key: 'context',
    labelKey: 'module.context',
    create: ({ mode, isVisibleFn, preview, getCtxAgentId, setCtxAgentId }) =>
      ContextWindowWidget({
        interactiveInspector: mode !== 'hover',
        isVisibleFn,
        preview,
        getCtxAgentId,
        setCtxAgentId,
      }),
  },
  quotas: {
    key: 'quotas',
    labelKey: 'module.quotas',
    create: ({ mode }) =>
      QuotaPoolsWidget({
        compactHover: mode === 'hover',
      }),
  },
  live_tasks: {
    key: 'live_tasks',
    labelKey: 'module.live_tasks',
    create: ({ mode, isVisibleFn, preview, getCtxAgentId }) =>
      LiveActivityWidget({
        interactive: mode !== 'hover',
        isVisibleFn,
        preview,
        getCtxAgentId,
      }),
  },
});

function getOverviewModuleOptions() {
  return OVERVIEW_WIDGET_KEYS.map((key) => ({
    value: key,
    label: t(`module.${key}`),
  }));
}

/**
 * Create a dynamic container host that mounts, reorders, updates, and disposes
 * standalone telemetry widgets based on user-configured module keys.
 *
 * @param {{
 *   containerEl: HTMLElement,
 *   mode?: 'overview' | 'hover',
 *   isVisibleFn?: () => boolean,
 *   initialModuleKeys?: string[]
 * }} options
 */
function createDynamicWidgetHost({
  containerEl,
  mode = 'overview',
  preview = false,
  isVisibleFn = () => true,
  initialModuleKeys = [],
}) {
  const instances = new Map();
  let currentKeys = [];
  let previewCtxAgentId = 'auto';
  let latestUpdatePayload = null;

  const getCtxAgentId = preview ? () => previewCtxAgentId : undefined;
  const setCtxAgentId = preview
    ? (nextId) => {
        previewCtxAgentId = String(nextId || 'auto');
        if (latestUpdatePayload) {
          for (const key of currentKeys) {
            instances.get(key)?.refs?.update?.(latestUpdatePayload);
          }
        }
      }
    : undefined;

  function syncModules(nextKeys) {
    const validKeys = [];
    const seen = new Set();
    for (const rawKey of Array.isArray(nextKeys) ? nextKeys : []) {
      const k = String(rawKey || '').trim();
      if (!k || seen.has(k) || !OVERVIEW_WIDGET_REGISTRY[k]) continue;
      seen.add(k);
      validKeys.push(k);
    }

    // Remove and destroy widgets no longer present
    for (const [existingKey, inst] of [...instances.entries()]) {
      if (!seen.has(existingKey)) {
        try {
          inst.el?.remove?.();
        } catch {}
        try {
          inst.destroy?.();
        } catch {}
        instances.delete(existingKey);
      }
    }

    // Instantiate newly added widgets
    for (const key of validKeys) {
      if (!instances.has(key)) {
        const inst = OVERVIEW_WIDGET_REGISTRY[key].create({
          mode,
          preview,
          isVisibleFn,
          getCtxAgentId,
          setCtxAgentId,
        });
        instances.set(key, inst);
      }
    }

    // Reorder DOM nodes in containerEl only where needed
    const orderChanged =
      validKeys.length !== currentKeys.length ||
      validKeys.some((k, idx) => currentKeys[idx] !== k) ||
      (containerEl.children && containerEl.children.length !== validKeys.length);

    if (orderChanged) {
      for (let i = 0; i < validKeys.length; i += 1) {
        const targetEl = instances.get(validKeys[i]).el;
        const curChild = containerEl.children ? containerEl.children[i] : null;
        if (curChild !== targetEl) {
          if (curChild && typeof containerEl.insertBefore === 'function') {
            containerEl.insertBefore(targetEl, curChild);
          } else {
            containerEl.appendChild(targetEl);
          }
        }
      }
      currentKeys = [...validKeys];
    }

    return validKeys;
  }

  function update({ moduleKeys = [], data = null, minuteTick = undefined } = {}) {
    latestUpdatePayload = { data, minuteTick };
    const validKeys = syncModules(moduleKeys);
    for (const key of validKeys) {
      const inst = instances.get(key);
      inst?.refs?.update?.({ data, minuteTick });
    }
  }

  function pauseTickers() {
    for (const inst of instances.values()) {
      inst?.refs?.pauseTicker?.();
    }
  }

  function resumeTickers() {
    for (const inst of instances.values()) {
      inst?.refs?.resumeTicker?.();
    }
  }

  function getInstance(key) {
    return instances.get(key) || null;
  }

  function destroy() {
    for (const inst of instances.values()) {
      try {
        inst.el?.remove?.();
      } catch {}
      try {
        inst.destroy?.();
      } catch {}
    }
    instances.clear();
    currentKeys = [];
  }

  if (Array.isArray(initialModuleKeys) && initialModuleKeys.length > 0) {
    syncModules(initialModuleKeys);
  }

  return {
    update,
    pauseTickers,
    resumeTickers,
    getInstance,
    getActiveKeys: () => [...currentKeys],
    destroy,
  };
}

// --- src/registries/stepColumnRegistry.js ---
/**
 * @fileoverview Decoupled Step Table Column Registry (`stepColumnRegistry.js`).
 * Defines all 12 customizable columns for `StepsDetailView` (" "),
 * preserving 100% of the 7 out-of-the-box default columns, clickable agent filter badges,
 * speed reason sub-lines, token combo tooltips, and high-cost highlights.
 */


const STEP_COLUMN_KEYS = Object.freeze([
  'step',
  'time',
  'model',
  'tps',
  'ttft',
  'duration',
  'tokens_combo',
  'tokens_io_cache',
  'tokens_custom',
  'input_tokens',
  'cache_tokens',
  'output_tokens',
  'cache',
  'cost',
]);

const DEFAULT_STEP_COLUMN_KEYS = Object.freeze([
  'step',
  'model',
  'tps',
  'ttft',
  'tokens_combo',
  'cache',
  'cost',
]);

function resolveStepTokenParts(st) {
  const inTok = Math.max(0, Number(st?.inputTokens || 0));
  const cacheTok = Math.max(0, Number(st?.cacheReadTokens || 0));
  const outTok = Math.max(0, Number(st?.outputTokens || 0));
  const thinkTok = Math.max(0, Number(st?.thinkingTokens || 0));
  const respTok =
    st?.responseTokens != null
      ? Math.max(0, Number(st.responseTokens))
      : Math.max(0, outTok - thinkTok);
  const totalTok = inTok + cacheTok + outTok;
  const ctxTok = Math.max(0, Number(st?.contextTokens ?? totalTok));
  return { inTok, cacheTok, outTok, thinkTok, respTok, totalTok, ctxTok };
}

function formatPartWithOptionalCost(tokCount, costVal) {
  const countStr = Math.round(Number(tokCount || 0)).toLocaleString();
  if (costVal != null && Number.isFinite(Number(costVal))) {
    return `${countStr} (${formatUsd(Number(costVal), { precise: true })})`;
  }
  return countStr;
}

function formatCustomTokenComboHeader(rawFormat) {
  const segs = parseClientStepTokenComboSegments(rawFormat);
  return segs.map((seg) => t(`steps.tokSeg.${seg}.th`)).join(' / ');
}

function resolveSegmentDisplay(seg, parts, st) {
  switch (seg) {
    case 'context':
      return {
        short: formatTokens(parts.ctxTok),
        tip: `${t('steps.tokSeg.context.tip')} ${Math.round(parts.ctxTok).toLocaleString()}`,
      };
    case 'in':
      return {
        short: formatTokens(parts.inTok),
        tip: `${t('steps.tokSeg.in.tip')} ${formatPartWithOptionalCost(parts.inTok, st?.inCostUsd)}`,
      };
    case 'out':
      return {
        short: formatTokens(parts.outTok),
        tip: `${t('steps.tokSeg.out.tip')} ${formatPartWithOptionalCost(parts.outTok, st?.outCostUsd)}`,
      };
    case 'cache':
      return {
        short: formatTokens(parts.cacheTok),
        tip: `${t('steps.tokSeg.cache.tip')} ${formatPartWithOptionalCost(parts.cacheTok, st?.cacheCostUsd)}`,
      };
    case 'think':
      return {
        short: formatTokens(parts.thinkTok),
        tip: `${t('steps.tokSeg.think.tip')} ${Math.round(parts.thinkTok).toLocaleString()}`,
      };
    case 'reply':
      return {
        short: formatTokens(parts.respTok),
        tip: `${t('steps.tokSeg.reply.tip')} ${Math.round(parts.respTok).toLocaleString()}`,
      };
    case 'total':
    default:
      return {
        short: formatTokens(parts.totalTok),
        tip: `${t('steps.tokSeg.total.tip')} ${formatPartWithOptionalCost(parts.totalTok, st?.costUsd)}`,
      };
  }
}

function formatStepClockTime(createdAtMs) {
  const ms = Number(createdAtMs || 0);
  if (!(ms > 0) || !Number.isFinite(ms)) {
    return { text: '—', title: '' };
  }
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  const hhmmss = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  return { text: hhmmss, title: formatStepDateTime(ms) };
}

const STEP_COLUMN_REGISTRY = Object.freeze({
  step: {
    key: 'step',
    thLabel: () => t('stepCol.step.th'),
    optLabel: () => t('stepCol.step.opt'),
    sigPart: (st) => `${st.stepIndex}:${st.createdAtMs || 0}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      patchText(refs.valEl, `#${Number(st.stepIndex)}`);
      const dt = formatStepDateTime(st.createdAtMs);
      patchAttr(refs.td, 'title', dt || null);
    },
  },

  time: {
    key: 'time',
    thLabel: () => t('stepCol.time.th'),
    optLabel: () => t('stepCol.time.opt'),
    sigPart: (st) => `${st.createdAtMs || 0}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', { className: 'text-muted' }, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const { text, title } = formatStepClockTime(st.createdAtMs);
      patchText(refs.valEl, text);
      patchAttr(refs.td, 'title', title || null);
    },
  },

  model: {
    key: 'model',
    thLabel: () => t('stepCol.model.th'),
    optLabel: () => t('stepCol.model.opt'),
    sigPart: (st, ctx) => {
      const disp = resolveModelDisplayInfo(st, ctx.displaySettings, { fallback: '—' });
      return `${disp.baseText}:${disp.compactionSuffix}:${disp.title}`;
    },
    createCell: () => {
      const nameEl = h('span', { className: 'step-model-name' });
      const compactEl = h('span', { className: 'step-model-compact', hidden: true });
      const wrapEl = h('span', { className: 'step-model-cell' }, [nameEl, compactEl]);
      const td = h('td', {}, [wrapEl]);
      return { td, refs: { td, wrapEl, nameEl, compactEl } };
    },
    updateCell: (refs, st, ctx) => {
      const modelDisplay = resolveModelDisplayInfo(st, ctx.displaySettings, { fallback: '—' });
      patchText(refs.nameEl, modelDisplay.baseText);
      const suffix = modelDisplay.compactionSuffix || '';
      patchText(refs.compactEl, suffix);
      patchAttr(refs.compactEl, 'hidden', !suffix);
      patchAttr(refs.td, 'title', modelDisplay.title);
    },
  },

  tps: {
    key: 'tps',
    thLabel: () => t('stepCol.tps.th'),
    optLabel: () => t('stepCol.tps.opt'),
    sigPart: (st, ctx) =>
      `${st.tokPerSec}:${st.selectedSpeedReason || ''}:${ctx?.showStepSpeedColor === true ? 1 : 0}`,
    createCell: () => {
      const speedMain = h('strong', {
        className: 'cell-value tone-muted',
        style: 'font-size: var(--fs-base-sm);',
      });
      const wrapEl = h(
        'span',
        { style: 'display: inline-block; vertical-align: middle;' },
        [speedMain]
      );
      const td = h('td', {}, [wrapEl]);
      return { td, refs: { wrapEl, speedMain, speedReason: null } };
    },
    updateCell: (refs, st, ctx) => {
      patchText(refs.speedMain, formatMetric(st.tokPerSec, ' tok/s'));
      const hasValidSpeed =
        st.tokPerSec != null && Number.isFinite(Number(st.tokPerSec)) && Number(st.tokPerSec) > 0;
      const toneCls =
        ctx?.showStepSpeedColor === true
          ? getSpeedToneClass(st.tokPerSec)
          : hasValidSpeed
            ? ''
            : 'tone-muted';
      patchAttr(refs.speedMain, 'class', toneCls ? `cell-value ${toneCls}` : 'cell-value');
      const reason = speedReasonText(st.selectedSpeedReason);
      if (reason && !refs.speedReason) {
        refs.speedReason = h('div', {
          className: 'text-muted',
          style: 'font-size: var(--fs-2xs);',
        });
        refs.wrapEl.appendChild(refs.speedReason);
      }
      if (refs.speedReason) {
        patchText(refs.speedReason, reason);
        patchAttr(refs.speedReason, 'hidden', !reason);
      }
    },
  },

  ttft: {
    key: 'ttft',
    thLabel: () => t('stepCol.ttft.th'),
    optLabel: () => t('stepCol.ttft.opt'),
    sigPart: (st) => `${st.ttftSec}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      patchText(refs.valEl, formatMetric(st.ttftSec, 's'));
      const tone = getTtftToneClass(st.ttftSec);
      patchAttr(refs.valEl, 'class', tone || null);
    },
  },

  duration: {
    key: 'duration',
    thLabel: () => t('stepCol.duration.th'),
    optLabel: () => t('stepCol.duration.opt'),
    sigPart: (st) => `${st.totalDurationSec ?? st.streamDurationSec ?? ''}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const dur = st.totalDurationSec ?? st.streamDurationSec ?? null;
      patchText(refs.valEl, formatMetric(dur, 's'));
    },
  },

  tokens_combo: {
    key: 'tokens_combo',
    thLabel: () => t('stepCol.tokens_combo.th'),
    optLabel: () => t('stepCol.tokens_combo.opt'),
    sigPart: (st) =>
      `${st.contextTokens}:${st.outputTokens}:${st.thinkingTokens}:${st.responseTokens}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const parts = resolveStepTokenParts(st);
      patchText(
        refs.valEl,
        `${formatTokens(parts.ctxTok)} / ${formatTokens(parts.thinkTok)} / ${formatTokens(parts.respTok)}`
      );
      patchAttr(
        refs.td,
        'title',
        t('steps.ctxTitle', {
          ctx: Math.round(parts.ctxTok),
          think: Math.round(parts.thinkTok),
          resp: Math.round(parts.respTok),
        })
      );
    },
  },

  tokens_io_cache: {
    key: 'tokens_io_cache',
    thLabel: () => t('stepCol.tokens_io_cache.th'),
    optLabel: () => t('stepCol.tokens_io_cache.opt'),
    sigPart: (st) =>
      `${st.inputTokens || 0}:${st.outputTokens || 0}:${st.cacheReadTokens || 0}:${st.inCostUsd ?? ''}:${st.outCostUsd ?? ''}:${st.cacheCostUsd ?? ''}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const parts = resolveStepTokenParts(st);
      patchText(
        refs.valEl,
        `${formatTokens(parts.inTok)} / ${formatTokens(parts.outTok)} / ${formatTokens(parts.cacheTok)}`
      );
      patchAttr(
        refs.td,
        'title',
        t('steps.ioCacheTitle', {
          inPart: formatPartWithOptionalCost(parts.inTok, st?.inCostUsd),
          outPart: formatPartWithOptionalCost(parts.outTok, st?.outCostUsd),
          cachePart: formatPartWithOptionalCost(parts.cacheTok, st?.cacheCostUsd),
        })
      );
    },
  },

  tokens_custom: {
    key: 'tokens_custom',
    thLabel: (ctx) => formatCustomTokenComboHeader(ctx?.stepTokenComboFormat),
    optLabel: (ctx) =>
      t('stepCol.tokens_custom.opt', {
        fmt: formatCustomTokenComboHeader(ctx?.stepTokenComboFormat),
      }),
    sigPart: (st, ctx) =>
      `${normalizeClientStepTokenComboFormat(ctx?.stepTokenComboFormat)}:${st.contextTokens || 0}:${st.inputTokens || 0}:${st.cacheReadTokens || 0}:${st.outputTokens || 0}:${st.thinkingTokens || 0}:${st.responseTokens ?? ''}:${st.costUsd ?? ''}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st, ctx) => {
      const segs = parseClientStepTokenComboSegments(ctx?.stepTokenComboFormat);
      const parts = resolveStepTokenParts(st);
      const rendered = segs.map((seg) => resolveSegmentDisplay(seg, parts, st));
      patchText(
        refs.valEl,
        rendered.map((r) => r.short).join(' / ')
      );
      patchAttr(
        refs.td,
        'title',
        rendered.map((r) => r.tip).join(' · ')
      );
    },
  },

  input_tokens: {
    key: 'input_tokens',
    thLabel: () => t('stepCol.input_tokens.th'),
    optLabel: () => t('stepCol.input_tokens.opt'),
    sigPart: (st) => `${st.inputTokens || 0}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      patchText(refs.valEl, formatTokens(st.inputTokens || 0));
    },
  },

  cache_tokens: {
    key: 'cache_tokens',
    thLabel: () => t('stepCol.cache_tokens.th'),
    optLabel: () => t('stepCol.cache_tokens.opt'),
    sigPart: (st) => `${st.cacheReadTokens || 0}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      patchText(refs.valEl, formatTokens(st.cacheReadTokens || 0));
    },
  },

  output_tokens: {
    key: 'output_tokens',
    thLabel: () => t('stepCol.output_tokens.th'),
    optLabel: () => t('stepCol.output_tokens.opt'),
    sigPart: (st) => `${st.outputTokens || 0}`,
    createCell: () => {
      const valEl = h('span');
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      patchText(refs.valEl, formatTokens(st.outputTokens || 0));
    },
  },

  cache: {
    key: 'cache',
    thLabel: () => t('stepCol.cache.th'),
    optLabel: () => t('stepCol.cache.opt'),
    sigPart: (st) =>
      `${st.cacheHitPct ?? 0}:${(st.inputTokens || 0) + (st.cacheReadTokens || 0) > 0 ? 1 : 0}`,
    createCell: () => {
      const valEl = h('span', {
        className: 'cell-value tone-muted',
        style: 'font-size: var(--fs-base-sm);',
      });
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const promptTokens = Number(st.inputTokens || 0) + Number(st.cacheReadTokens || 0);
      patchText(refs.valEl, formatCachePct(st.cacheHitPct ?? 0));
      patchAttr(
        refs.valEl,
        'class',
        `cell-value ${getCacheToneClass(st.cacheHitPct ?? 0, promptTokens)}`
      );
    },
  },

  cost: {
    key: 'cost',
    thLabel: () => t('stepCol.cost.th'),
    optLabel: () => t('stepCol.cost.opt'),
    sigPart: (st) => `${st.costUsd}`,
    createCell: () => {
      const valEl = h('span', { style: 'font-weight: 600;' });
      const td = h('td', {}, [valEl]);
      return { td, refs: { td, valEl } };
    },
    updateCell: (refs, st) => {
      const costVal = st.costUsd;
      patchText(refs.valEl, formatUsd(costVal, { precise: true }));
      const tone = getStepCostToneClass(costVal);
      patchAttr(refs.valEl, 'class', tone || null);
    },
  },
});

function getStepColumnOptions(
  stepTokenComboFormat = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT
) {
  const ctx = { stepTokenComboFormat };
  return STEP_COLUMN_KEYS.map((key) => ({
    value: key,
    label: STEP_COLUMN_REGISTRY[key].optLabel(ctx),
  }));
}

// --- src/components/widgets/CapsuleBarWidget.js ---
/**
 * @fileoverview Shared Decoupled Capsule Bar Primitives & Widget (`CapsuleBarWidget.js`).
 * Powers both the live host window capsule (`WindowOverlayShell.js`) and the
 * real-UI structure preview (`SettingsStructureTab.js`), ensuring 100% DOM/CSS parity.
 */


const RING_RADIUS = 5.2;
const RING_CIRCUMFERENCE = +(2 * Math.PI * RING_RADIUS).toFixed(2);

/**
 * Create a single reusable capsule metric slot node (`0..4`) with an optional SVG context ring.
 */
function createCapsuleSlotNode(slotIndex, initialMetric) {
  const ringSvg = document.createElementNS(SVG_NS, 'svg');
  ringSvg.setAttribute('viewBox', '0 0 14 14');
  ringSvg.setAttribute('class', 'wm-ring-svg');
  ringSvg.setAttribute('aria-hidden', 'true');

  const ringTrack = document.createElementNS(SVG_NS, 'circle');
  ringTrack.setAttribute('cx', '7');
  ringTrack.setAttribute('cy', '7');
  ringTrack.setAttribute('r', String(RING_RADIUS));
  ringTrack.setAttribute('class', 'wm-ring-track');

  const ringFill = document.createElementNS(SVG_NS, 'circle');
  ringFill.setAttribute('cx', '7');
  ringFill.setAttribute('cy', '7');
  ringFill.setAttribute('r', String(RING_RADIUS));
  ringFill.setAttribute('class', 'wm-ring-fill');
  ringFill.setAttribute('stroke-dasharray', String(RING_CIRCUMFERENCE));
  ringFill.setAttribute('stroke-dashoffset', String(RING_CIRCUMFERENCE));

  ringSvg.appendChild(ringTrack);
  ringSvg.appendChild(ringFill);

  const ringSegs = [];
  for (let i = 0; i < 10; i += 1) {
    const segCircle = document.createElementNS(SVG_NS, 'circle');
    segCircle.setAttribute('cx', '7');
    segCircle.setAttribute('cy', '7');
    segCircle.setAttribute('r', String(RING_RADIUS));
    segCircle.setAttribute('class', 'wm-ring-seg');
    segCircle.setAttribute('hidden', '');
    ringSvg.appendChild(segCircle);
    ringSegs.push(segCircle);
  }

  const isNone = initialMetric === 'none';
  const isCtx = initialMetric === 'context';
  const isCycleQuota = initialMetric === 'gemini_cycle' || initialMetric === 'claude_cycle';
  const isQuota =
    isCycleQuota ||
    initialMetric === 'quota_auto' ||
    initialMetric === 'gemini_5h' ||
    initialMetric === 'gemini_weekly' ||
    initialMetric === 'claude_5h' ||
    initialMetric === 'claude_weekly';
  const isRingSlot = isCtx || isQuota;
  const xfade5hTag = h('span', { className: 'wm-quota-win-tag', 'data-win': '5h', text: '5h' });
  const xfade5hText = h('span', {
    className: 'wm-slot-text wm-ctx-pct wm-quota-text',
    text: '--%',
  });
  const xfade5hLayer = h('span', { className: 'wm-xfade-layer is-active', 'data-phase': '5h' }, [
    xfade5hTag,
    xfade5hText,
  ]);
  const xfadeWkTag = h('span', { className: 'wm-quota-win-tag', 'data-win': '7d', text: '7d' });
  const xfadeWkText = h('span', {
    className: 'wm-slot-text wm-ctx-pct wm-quota-text',
    text: '--%',
  });
  const xfadeWkLayer = h('span', { className: 'wm-xfade-layer', 'data-phase': 'weekly' }, [
    xfadeWkTag,
    xfadeWkText,
  ]);
  const xfadeWrap = h('span', { className: 'wm-quota-xfade-wrap', hidden: !isCycleQuota }, [
    xfade5hLayer,
    xfadeWkLayer,
  ]);
  const textSpan = h('span', {
    className: isCtx
      ? 'wm-slot-text wm-ctx-pct'
      : isQuota
        ? 'wm-slot-text wm-ctx-pct wm-quota-text'
        : 'wm-slot-text',
    hidden: isCycleQuota,
    text: isNone
      ? ''
      : isRingSlot
        ? '--%'
        : initialMetric === 'tps'
          ? '-- t/s'
          : initialMetric === 'ttft'
            ? '--s'
            : '--',
  });
  const el = h(
    'span',
    {
      className: isNone
        ? 'wm-cap-slot'
        : isCtx
          ? 'wm-cap-slot wm-ctx-seg'
          : isCycleQuota
            ? 'wm-cap-slot wm-ctx-seg wm-seg-quota has-win-tag'
            : isQuota
              ? 'wm-cap-slot wm-ctx-seg wm-seg-quota'
              : initialMetric === 'tps'
                ? 'wm-cap-slot wm-seg-speed'
                : initialMetric === 'ttft'
                  ? 'wm-cap-slot wm-seg-metric'
                  : 'wm-cap-slot wm-seg-cost',
      hidden: isNone,
      'data-slot-idx': String(slotIndex),
      'data-metric': initialMetric,
      'data-vis-rank': isNone ? '' : String(slotIndex + 1),
    },
    isCycleQuota ? [ringSvg, xfadeWrap] : isRingSlot ? [ringSvg, textSpan] : [textSpan]
  );

  return {
    el,
    ringSvg,
    ringFill,
    ringSegs,
    xfadeWrap,
    xfade5hLayer,
    xfade5hText,
    xfadeWkLayer,
    xfadeWkText,
    textSpan,
    ringMounted: isRingSlot,
    xfadeMounted: isCycleQuota,
    textMounted: !isCycleQuota,
    canCycle: false,
  };
}

const CAPSULE_NUM_ANIM_MS = 420;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function cancelSlotNumberAnim(slot) {
  if (slot?._numAnim?.rafId && typeof globalThis.cancelAnimationFrame === 'function') {
    globalThis.cancelAnimationFrame(slot._numAnim.rafId);
  }
  if (slot?._numAnim) {
    slot._numAnim.rafId = 0;
  }
}

function cancelCapsuleSlotAnimations(capsuleSlots) {
  if (!Array.isArray(capsuleSlots)) return;
  for (const slot of capsuleSlots) {
    cancelSlotNumberAnim(slot);
    if (slot) slot._numAnim = null;
  }
}

function syncAnimatedSlotText(slot, metricKey, targetText, animSpec) {
  if (!animSpec || !Number.isFinite(Number(animSpec.value)) || typeof animSpec.format !== 'function') {
    cancelSlotNumberAnim(slot);
    slot._numAnim = null;
    patchText(slot.textSpan, targetText);
    return;
  }
  const targetVal = Number(animSpec.value);
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const canRaf = !reducedMotion && typeof globalThis.requestAnimationFrame === 'function';
  const prev = slot._numAnim;

  if (!canRaf || !prev || prev.metric !== metricKey) {
    cancelSlotNumberAnim(slot);
    slot._numAnim = {
      metric: metricKey,
      currentVal: targetVal,
      fromVal: targetVal,
      targetVal,
      targetText,
      format: animSpec.format,
      startMs: 0,
      durationMs: CAPSULE_NUM_ANIM_MS,
      rafId: 0,
    };
    patchText(slot.textSpan, targetText);
    return;
  }

  prev.targetText = targetText;
  prev.format = animSpec.format;

  if (Math.abs(targetVal - prev.targetVal) < 1e-4) {
    if (!prev.rafId) {
      prev.currentVal = targetVal;
      patchText(slot.textSpan, targetText);
    }
    return;
  }

  cancelSlotNumberAnim(slot);
  prev.fromVal = prev.currentVal;
  prev.targetVal = targetVal;
  prev.startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  prev.durationMs = CAPSULE_NUM_ANIM_MS;

  const step = (frameNow) => {
    if (slot.el.isConnected === false || slot._numAnim !== prev) {
      prev.rafId = 0;
      return;
    }
    const now = Number.isFinite(frameNow) ? frameNow : Date.now();
    const elapsed = Math.max(0, now - prev.startMs);
    const progress = prev.durationMs > 0 ? Math.min(1, elapsed / prev.durationMs) : 1;
    const eased = easeInOutCubic(progress);
    const val = prev.fromVal + (prev.targetVal - prev.fromVal) * eased;
    prev.currentVal = val;
    patchText(slot.textSpan, progress >= 1 ? prev.targetText : prev.format(val));
    if (progress < 1) {
      prev.rafId = globalThis.requestAnimationFrame(step);
    } else {
      prev.currentVal = prev.targetVal;
      prev.rafId = 0;
    }
  };
  prev.rafId = globalThis.requestAnimationFrame(step);
}

/**
 * Patch 5 pre-allocated capsule slots and 4 separators in-place via `metricRegistry`.
 */
function syncCapsuleSlotNodes(capsuleSlots, capsuleSeps, slotKeys, slotCtx) {
  let visRank = 0;
  const visRanks = [0, 0, 0, 0, 0];
  for (let i = 0; i < capsuleSlots.length; i += 1) {
    const slot = capsuleSlots[i];
    const metricKey = i < slotKeys.length ? slotKeys[i] : 'none';
    const pres = resolveCapsuleMetricPresentation(metricKey, slotCtx, RING_CIRCUMFERENCE);
    if (pres.hidden) {
      cancelSlotNumberAnim(slot);
      slot._numAnim = null;
      patchAttr(slot.el, 'hidden', true);
      patchAttr(slot.el, 'data-metric', 'none');
      patchAttr(slot.el, 'data-vis-rank', '');
      continue;
    }
    visRank += 1;
    visRanks[i] = visRank;
    patchAttr(slot.el, 'hidden', false);
    patchAttr(slot.el, 'data-metric', pres.metric);
    patchAttr(slot.el, 'data-vis-rank', String(visRank));

    if (pres.showRing && !slot.ringMounted) {
      slot.el.insertBefore(slot.ringSvg, slot.el.firstChild || null);
      slot.ringMounted = true;
    } else if (!pres.showRing && slot.ringMounted) {
      slot.ringSvg.remove();
      slot.ringMounted = false;
    }

    const useXfade = Boolean(pres.cycleLayers && slot.xfadeWrap);
    slot.canCycle = Boolean(pres.canCycle);

    const toneCls =
      pres.toneClass || (pres.danger ? 'tone-danger' : pres.warn ? 'tone-warn' : '');
    const fullSegClass = `${pres.segClass}${pres.running ? ' state-running' : ''}${toneCls ? ` ${toneCls}` : ''}`;
    patchAttr(slot.el, 'class', fullSegClass);
    const fullTextClass = `${pres.textClass}${toneCls ? ` ${toneCls}` : ''}`;
    patchAttr(slot.textSpan, 'class', fullTextClass);

    if (useXfade) {
      cancelSlotNumberAnim(slot);
      slot._numAnim = null;
      if (slot.textMounted !== false && typeof slot.textSpan?.remove === 'function') {
        slot.textSpan.remove();
        slot.textMounted = false;
      }
      if (!slot.xfadeMounted && typeof slot.el.appendChild === 'function') {
        slot.el.appendChild(slot.xfadeWrap);
        slot.xfadeMounted = true;
      }
      patchAttr(slot.xfadeWrap, 'hidden', false);
      const layers = pres.cycleLayers;
      const isWkActive = layers.activePhase === 'weekly' && Boolean(layers.pWk);
      if (layers.p5h) {
        patchText(slot.xfade5hText, layers.p5h.text);
        patchAttr(
          slot.xfade5hText,
          'class',
          `wm-slot-text wm-ctx-pct wm-quota-text${layers.p5h.toneClass ? ` ${layers.p5h.toneClass}` : ''}`
        );
      }
      if (layers.pWk) {
        patchText(slot.xfadeWkText, layers.pWk.text);
        patchAttr(
          slot.xfadeWkText,
          'class',
          `wm-slot-text wm-ctx-pct wm-quota-text${layers.pWk.toneClass ? ` ${layers.pWk.toneClass}` : ''}`
        );
      }
      patchClasses(slot.xfade5hLayer, { 'is-active': !isWkActive });
      patchClasses(slot.xfadeWkLayer, { 'is-active': isWkActive });
    } else {
      if (slot.xfadeMounted && typeof slot.xfadeWrap?.remove === 'function') {
        slot.xfadeWrap.remove();
        slot.xfadeMounted = false;
      }
      if (slot.textMounted === false && typeof slot.el.appendChild === 'function') {
        slot.el.appendChild(slot.textSpan);
        slot.textMounted = true;
      }
      patchAttr(slot.textSpan, 'hidden', false);
      syncAnimatedSlotText(slot, pres.metric, pres.text, pres.animSpec);
    }

    if (pres.showRing) {
      const segList = Array.isArray(pres.ringSegments) ? pres.ringSegments : null;
      if (segList && segList.length > 0) {
        patchAttr(slot.ringFill, 'hidden', true);
        for (let k = 0; k < slot.ringSegs.length; k += 1) {
          const segNode = slot.ringSegs[k];
          if (k < segList.length) {
            const seg = segList[k];
            patchAttr(segNode, 'hidden', false);
            patchAttr(segNode, 'class', `wm-ring-seg ${seg.cls}`);
            segNode.setAttribute('stroke-dasharray', seg.dashArray);
            segNode.setAttribute('stroke-dashoffset', seg.dashOffset);
          } else {
            patchAttr(segNode, 'hidden', true);
          }
        }
      } else {
        patchAttr(slot.ringFill, 'hidden', false);
        for (let k = 0; k < slot.ringSegs.length; k += 1) {
          patchAttr(slot.ringSegs[k], 'hidden', true);
        }
        slot.ringFill.setAttribute('stroke-dashoffset', String(pres.dashOffset));
        patchClasses(slot.ringFill, { 'tone-warn': pres.warn, 'tone-danger': pres.danger });
      }
    }
  }

  for (let s = 0; s < capsuleSeps.length; s += 1) {
    const sepEl = capsuleSeps[s];
    const nextRank = visRanks[s + 1] || 0;
    const showSep = nextRank >= 2;
    patchAttr(sepEl, 'hidden', !showSep);
    patchAttr(sepEl, 'data-sep-for-rank', showSep ? String(nextRank) : '');
  }
}

/**
 * Standalone Capsule Bar Preview Widget mounting the real `.wm-multi-btn` and `.wm-capsule-btn`
 * inside a contextual host bar (`dual` titlebar, `composer` toolbar, or `sidebar` disabled state).
 */
const CapsuleBarWidget = defineComponent({
  name: 'CapsuleBarWidget',
  setup() {
    const multiDot = h('span', { className: 'wm-multi-dot' });
    const multiLabel = h('span', {
      className: 'wm-multi-label',
      text: t('capsule.multiZero'),
    });
    const multiBtn = h(
      'button',
      {
        type: 'button',
        className: 'wm-multi-btn',
        tabindex: '-1',
        'aria-hidden': 'true',
      },
      [multiDot, multiLabel]
    );

    const capsuleSlots = [
      createCapsuleSlotNode(0, 'tps'),
      createCapsuleSlotNode(1, 'ttft'),
      createCapsuleSlotNode(2, 'context'),
      createCapsuleSlotNode(3, 'none'),
      createCapsuleSlotNode(4, 'none'),
    ];
    const capsuleSeps = [
      h('span', { className: 'wm-sep wm-sep-speed', 'data-sep-for-rank': '2' }),
      h('span', { className: 'wm-sep wm-sep-quota', 'data-sep-for-rank': '3' }),
      h('span', { className: 'wm-sep', 'data-sep-for-rank': '', hidden: true }),
      h('span', { className: 'wm-sep', 'data-sep-for-rank': '', hidden: true }),
    ];

    const capsuleBtn = h(
      'button',
      {
        type: 'button',
        className: 'wm-capsule-btn',
        tabindex: '-1',
        'aria-hidden': 'true',
      },
      [
        capsuleSlots[0].el,
        capsuleSeps[0],
        capsuleSlots[1].el,
        capsuleSeps[1],
        capsuleSlots[2].el,
        capsuleSeps[2],
        capsuleSlots[3].el,
        capsuleSeps[3],
        capsuleSlots[4].el,
      ]
    );

    const capsuleCluster = h('div', { className: 'preview-capsule-cluster' }, [
      multiBtn,
      capsuleBtn,
    ]);

    // Contextual host chrome affordances for Titlebar vs Composer vs Sidebar-only
    const titlebarLeftMock = h('div', { className: 'preview-host-left is-titlebar' }, [
      h('span', { className: 'preview-win-title', text: 'Antigravity' }),
    ]);
    const composerLeftMock = h(
      'div',
      { className: 'preview-host-left is-composer', hidden: true },
      [
        h('span', { className: 'preview-composer-chip' }, [
          h('span', { text: 'Auto' }),
          createSvgIcon('chevron-down', { size: 10 }),
        ]),
        h('span', { className: 'preview-composer-chip' }, [
          h('span', { text: 'Carbon (High)' }),
          createSvgIcon('chevron-down', { size: 10 }),
        ]),
      ]
    );

    const titlebarRightMock = h('div', { className: 'preview-win-controls', 'aria-hidden': 'true' }, [
      h('span', { className: 'preview-win-dot' }),
      h('span', { className: 'preview-win-dot' }),
      h('span', { className: 'preview-win-dot' }),
    ]);
    const composerSendMock = h(
      'span',
      { className: 'preview-composer-send', 'aria-hidden': 'true', hidden: true },
      [createSvgIcon('arrow-up', { size: 11 })]
    );

    const hostBarEl = h(
      'div',
      { className: 'preview-capsule-bar', 'data-mount-mode': 'composer' },
      [titlebarLeftMock, composerLeftMock, capsuleCluster, titlebarRightMock, composerSendMock]
    );

    const sidebarHintEl = h('div', {
      className: 'preview-sidebar-note',
      hidden: true,
      text: t('settings.str.previewMountSidebarHint'),
    });

    const rootEl = h('div', { className: 'capsule-preview-widget' }, [hostBarEl, sidebarHintEl]);

    function update({ data } = {}) {
      const settings = data?.settings || {};
      const mountMode = normalizeClientWindowMountMode(
        settings.windowMountMode,
        settings.enableWindowOverlay
      );
      const showMulti = settings.showTopbarMultiSession !== false;
      const quotaDisplayMode = normalizeClientQuotaDisplayMode(settings.quotaDisplayMode);
      const slotKeys = normalizeClientTopbarSlots(settings.topbarCapsuleSlots);

      const isComposer = mountMode === 'composer';
      const isSidebar = mountMode === 'sidebar';
      patchAttr(hostBarEl, 'data-mount-mode', mountMode);
      patchClasses(hostBarEl, {
        'is-composer': isComposer,
        'is-sidebar-only': isSidebar,
      });

      patchAttr(titlebarLeftMock, 'hidden', isComposer);
      patchAttr(titlebarRightMock, 'hidden', isComposer);
      patchAttr(composerLeftMock, 'hidden', !isComposer);
      patchAttr(composerSendMock, 'hidden', !isComposer);
      patchAttr(sidebarHintEl, 'hidden', !isSidebar);
      patchText(sidebarHintEl, t('settings.str.previewMountSidebarHint'));

      patchAttr(multiBtn, 'hidden', !showMulti);

      if (!data) {
        patchClasses(multiBtn, { 'is-running': false, 'is-waiting': false });
        patchText(multiLabel, t('capsule.multiZero'));
        syncCapsuleSlotNodes(capsuleSlots, capsuleSeps, slotKeys, {
          hasTelemetry: false,
          quotaDisplayMode,
        });
        return;
      }

      const { scopedConv, ctxAgent, aggregated } = resolveScopedConversation(
        data,
        'all',
        'auto'
      );
      const activeConv = data.activeConversation || {};
      const capActive = scopedConv || aggregated || activeConv;
      const ctx = ctxAgent?.context || capActive.context || activeConv.context || {};
      const limitTokens = Number(ctx.compactionLimitTokens || ctx.limitTokens || 256000);
      const totalTokens = Number(ctx.totalTokens || 0);
      const usedPct =
        limitTokens > 0 ? Math.min(100, +((totalTokens / limitTokens) * 100).toFixed(1)) : 0;
      const dashOffset = +(
        RING_CIRCUMFERENCE *
        (1 - Math.max(0, Math.min(100, usedPct)) / 100)
      ).toFixed(2);

      const rawRunningList = Array.isArray(data.runningConversations)
        ? data.runningConversations
        : [];
      const runningCount = rawRunningList.length;
      const runningSubCount = rawRunningList.reduce(
        (acc, item) => acc + Number(item.runningSubagentCount || 0),
        0
      );
      const hasWaiting = rawRunningList.some((item) => item.mainActivity?.phase === 'waiting');

      patchClasses(multiBtn, {
        'is-running': runningCount > 0 && !hasWaiting,
        'is-waiting': runningCount > 0 && hasWaiting,
      });
      const multiBtnText =
        runningCount > 0
          ? runningSubCount > 0
            ? t('capsule.multiRunningWithSubs', { count: runningCount, subs: runningSubCount })
            : t('capsule.multiRunning', { count: runningCount })
          : t('capsule.multiZero');
      patchText(multiLabel, multiBtnText);

      const isRunning = Boolean(aggregated?.isRunning || activeConv.isRunning);
      const capInTok = Math.max(0, Number(capActive.inputTokens || 0));
      const capCacheTok = Math.max(0, Number(capActive.cacheReadTokens || 0));
      const capOutTok = Math.max(0, Number(capActive.outputTokens || 0));
      const sessionTokens =
        Number(capActive.stepCount || 0) > 0 ||
        capActive.totalTokens != null ||
        capInTok + capCacheTok + capOutTok > 0
          ? Math.max(0, Number(capActive.totalTokens ?? capInTok + capCacheTok + capOutTok))
          : null;

      patchClasses(capsuleBtn, { 'is-running': isRunning });
      syncCapsuleSlotNodes(capsuleSlots, capsuleSeps, slotKeys, {
        hasTelemetry: true,
        context: ctx,
        usedPct,
        dashOffset,
        isRunning,
        tps: capActive.latestTokPerSec ?? null,
        avgTps: capActive.avgTokPerSec ?? null,
        ttft: capActive.latestTtftSec ?? null,
        stepCost: capActive.latestStepCostUsd ?? null,
        sessionCost: capActive.sessionCostUsd ?? null,
        cacheHitPct:
          Number(capActive.stepCount || 0) > 0
            ? capActive.latestCacheHitPct ?? capActive.sessionCacheHitPct ?? null
            : null,
        latestPromptTokens: capActive.latestPromptTokens ?? null,
        sessionTokens,
        quotas: data.quotas,
        quotaDisplayMode,
      });
    }

    return {
      el: rootEl,
      refs: {
        update,
        multiBtn,
        capsuleBtn,
        capsuleSlots,
        capsuleSeps,
        hostBarEl,
      },
    };
  },
});

// --- src/components/widgets/StepTableWidget.js ---
/**
 * @fileoverview Reusable Decoupled Step Table Widget (`StepTableWidget.js`).
 * Powers both `StepsDetailView` (" ") and `SettingsStructureTab` live preview,
 * dynamically rendering 2..12 columns via `stepColumnRegistry.js`, turn rail + prompt
 * preview tooltips, and independent Main/Sub agent badges.
 */


function formatTurnPromptText(rawPrompt) {
  const text = String(rawPrompt || '').trim();
  if (!text) return text;
  if (text === '[Media/Attachment]') return t('steps.turnMediaOnly');
  if (text.endsWith(' [Attachment]')) {
    return `${text.slice(0, -13)} ${t('steps.turnMediaSuffix')}`;
  }
  return text;
}

const StepTableWidget = defineComponent({
  name: 'StepTableWidget',
  setup({ props, onCleanup }) {
    const standalone = Boolean(props.standalone);
    const interactiveBadges = props.interactiveBadges !== false;
    const onSelectAgentScopes =
      typeof props.onSelectAgentScopes === 'function' ? props.onSelectAgentScopes : null;

    const stepsTheadRow = h('tr');
    const stepsTbody = h('tbody');

    function syncTableHeaderColumns(colKeys, headerCtx = {}) {
      const locale = getEffectiveLocale();
      const fmtKey = normalizeClientStepTokenComboFormat(headerCtx?.stepTokenComboFormat);
      const ctx = { stepTokenComboFormat: fmtKey };
      patchKeyedList(stepsTheadRow, colKeys, {
        keyFn: (colKey) => colKey,
        sigFn: (colKey) => `${locale}:${colKey}:${fmtKey}:${STEP_COLUMN_REGISTRY[colKey].thLabel(ctx)}`,
        createRow: (colKey) => {
          const th = h('th', { text: STEP_COLUMN_REGISTRY[colKey].thLabel(ctx) });
          return { el: th, refs: { th } };
        },
        updateRow: (refs, colKey) => {
          patchText(refs.th, STEP_COLUMN_REGISTRY[colKey].thLabel(ctx));
        },
      });
    }

    syncTableHeaderColumns(DEFAULT_STEP_COLUMN_KEYS);

    const stepsTableEl = h('table', { className: 'data-table steps-data-table' }, [
      h('thead', {}, [stepsTheadRow]),
      stepsTbody,
    ]);
    const stepsTablePane = h('div', { className: 'table-viewport is-step-table' }, [stepsTableEl]);

    const turnTipEl = h('div', {
      className: 'turn-prompt-tip',
      role: 'tooltip',
      hidden: true,
    });
    const hideTurnTip = () => patchAttr(turnTipEl, 'hidden', true);

    const standaloneHostEl = standalone
      ? h('div', { className: 'step-table-preview-host' }, [stepsTablePane, turnTipEl])
      : null;

    let boundsContainerGetter =
      typeof props.getBoundsEl === 'function'
        ? props.getBoundsEl
        : () => standaloneHostEl || stepsTablePane;

    function setBoundsElGetter(fn) {
      if (typeof fn === 'function') {
        boundsContainerGetter = fn;
      }
    }

    function showTurnTip(anchorCell, promptText) {
      const text = String(promptText || '').trim();
      const boundsEl = boundsContainerGetter?.();
      if (!anchorCell || !text) {
        hideTurnTip();
        return;
      }
      patchText(turnTipEl, text);
      patchAttr(turnTipEl, 'hidden', false);
      if (
        boundsEl &&
        typeof boundsEl.getBoundingClientRect === 'function' &&
        typeof anchorCell.getBoundingClientRect === 'function'
      ) {
        const panelRect = boundsEl.getBoundingClientRect();
        const cellRect = anchorCell.getBoundingClientRect();
        if (panelRect.width > 0 && panelRect.height > 0) {
          const tipH = turnTipEl.offsetHeight || 36;
          const tipW = turnTipEl.offsetWidth || 180;
          const placeAbove =
            panelRect.bottom - cellRect.bottom < tipH + 10 &&
            cellRect.top - panelRect.top > tipH + 6;
          const topPx = placeAbove
            ? Math.max(4, Math.round(cellRect.top - panelRect.top - tipH - 4))
            : Math.round(cellRect.bottom - panelRect.top + 4);
          const maxLeft = Math.max(6, Math.round(panelRect.width - tipW - 8));
          const leftPx = Math.min(
            maxLeft,
            Math.max(6, Math.round(cellRect.left - panelRect.left + 4))
          );
          turnTipEl.style.top = `${topPx}px`;
          turnTipEl.style.left = `${leftPx}px`;
        }
      }
    }

    stepsTablePane.addEventListener('scroll', hideTurnTip);
    stepsTbody.addEventListener('mouseleave', hideTurnTip);
    const hoverRows = new WeakMap();
    let lastRenderedRows = null;
    let lastRenderOptions = '';

    function enterStepCell(event) {
      const { badge, prompt } = hoverRows.get(this);
      if (event?.target === badge) hideTurnTip();
      else showTurnTip(this, prompt);
    }

    function moveInStepCell(event) {
      if (event?.target === hoverRows.get(this).badge) hideTurnTip();
    }

    function moveAlongTurnRail(event) {
      const { badge, prompt } = hoverRows.get(this);
      const rect = this.getBoundingClientRect?.();
      const relX = rect ? (event?.clientX ?? 0) - rect.left : 0;
      if (event?.target !== badge && relX <= 18) showTurnTip(this, prompt);
      else hideTurnTip();
    }

    function clearCellHover(cell) {
      if (!cell || !hoverRows.delete(cell)) return;
      cell.onmouseenter = null;
      cell.onmousemove = null;
      cell.onmouseleave = null;
    }

    function renderStepTable(
      tableSteps,
      cascadeId,
      colKeys,
      locale,
      {
        effectiveScopes = ['all'],
        hasSubagents = false,
        isMergedMultiAgents = false,
        showStepTurnRail = true,
        showStepAgentBadge = true,
        showStepSpeedColor = true,
        stepTokenComboFormat = undefined,
        displaySettings = {},
      } = {}
    ) {
      const colOrderSig = colKeys.join(',');
      const normTokenFmt = normalizeClientStepTokenComboFormat(stepTokenComboFormat);
      const renderOptions = JSON.stringify([
        cascadeId, locale, colOrderSig, effectiveScopes, hasSubagents, isMergedMultiAgents,
        showStepTurnRail, showStepAgentBadge, showStepSpeedColor, normTokenFmt,
        displaySettings.modelDisplayMode, displaySettings.showUpstreamModel,
        displaySettings.orchestratorIdMode,
      ]);
      if (lastRenderOptions === renderOptions && lastRenderedRows &&
          (lastRenderedRows === tableSteps || (lastRenderedRows.length === tableSteps.length &&
            tableSteps.every((step, i) => step === lastRenderedRows[i])))) {
        return;
      }
      const wantedSet = new Set(colKeys);
      syncTableHeaderColumns(colKeys, { stepTokenComboFormat: normTokenFmt });

      const showAgentBadge = Boolean(hasSubagents && showStepAgentBadge);
      const cellCtx = {
        hasSubagents,
        showAgentBadge,
        showStepSpeedColor,
        stepTokenComboFormat: normTokenFmt,
        effectiveScopes,
        scopeSigKey: effectiveScopes.join(','),
        displaySettings,
        onSelectAgentScopes,
      };

      const useRootTurn = Boolean(hasSubagents && isMergedMultiAgents);
      const getStepTurnIdx = (st) =>
        useRootTurn ? (st?.rootTurnIndex ?? st?.turnIndex) : st?.turnIndex;
      const getStepIsStart = (st) =>
        Boolean(useRootTurn ? (st?.isRootTurnStart ?? st?.isTurnStart) : st?.isTurnStart);
      const getStepIsLatest = (st) =>
        Boolean(useRootTurn ? (st?.isRootLatestTurn ?? st?.isLatestTurn) : st?.isLatestTurn);
      const getStepPrompt = (st) =>
        (useRootTurn ? (st?.rootTurnPrompt ?? st?.turnPrompt) : st?.turnPrompt) || '';
      const turnKeys = showStepTurnRail ? tableSteps.map((st) => {
        const tIdx = getStepTurnIdx(st);
        if (!Number.isInteger(tIdx) || tIdx <= 0) return '';
        return useRootTurn ? `root:${tIdx}` : `${st?.agentId || 'main'}:${tIdx}`;
      }) : [];
      const formattedPrompts = new Map();
      function formattedTurnPrompt(st) {
        const raw = getStepPrompt(st);
        if (!formattedPrompts.has(raw)) formattedPrompts.set(raw, formatTurnPromptText(raw));
        return formattedPrompts.get(raw);
      }

      const decoratedSteps = tableSteps.map((st, idx) => {
        const tKey = turnKeys[idx];
        const hasTurn = Boolean(tKey);
        const hasUp = hasTurn && turnKeys[idx - 1] === tKey;
        const hasDown = hasTurn && turnKeys[idx + 1] === tKey;
        return {
          st,
          rowKey: `${st.agentCascadeId || cascadeId || 'conv'}-${st.stepIndex}`,
          hasTurn,
          hasUp,
          hasDown,
          isStart: Boolean(hasTurn && (getStepIsStart(st) || !hasDown)),
          isLatest: hasTurn && getStepIsLatest(st),
          prompt: hasTurn ? formattedTurnPrompt(st) : '',
        };
      });

      const railActive = Boolean(showStepTurnRail && decoratedSteps.some((d) => d.hasTurn));
      if (!railActive) {
        hideTurnTip();
      }
      patchClasses(stepsTableEl, { 'has-turn-rail': railActive });

      patchKeyedList(stepsTbody, decoratedSteps, {
        keyFn: (item) => item.rowKey,
        sigFn: (item) => {
          const { st } = item;
          const parts = colKeys
            .map((colKey) => STEP_COLUMN_REGISTRY[colKey].sigPart(st, cellCtx))
            .join('|');
          const badgeSig = showAgentBadge
            ? `${cellCtx.scopeSigKey}:${st.agentId || 'main'}:${st.agentBadge || ''}:${st.agentLabel || ''}`
            : '';
          return `${locale}:${colOrderSig}:${badgeSig}:${railActive}:${item.hasTurn}:${item.hasUp}:${item.hasDown}:${item.isStart}:${item.isLatest}:${item.prompt}:${parts}`;
        },
        createRow: () => {
          const tr = h('tr');
          return {
            el: tr,
            refs: {
              cellMap: new Map(),
              colOrderSig: '',
              railEl: null,
              agentBadgeEl: null,
              hoverTd: null,
            },
          };
        },
        updateRow: (refs, item, _idx, tr) => {
          const { st, hasTurn, hasUp, hasDown, isStart, isLatest, prompt } = item;

          if (refs.colOrderSig !== colOrderSig) {
            if (refs.hoverTd) {
              clearCellHover(refs.hoverTd);
              refs.hoverTd = null;
            }
            for (const [oldColKey, entry] of refs.cellMap) {
              if (!wantedSet.has(oldColKey)) {
                if (refs.railEl?.parentNode === entry.td) {
                  entry.td.removeChild(refs.railEl);
                }
                if (refs.agentBadgeEl?.parentNode === entry.td) {
                  entry.td.removeChild(refs.agentBadgeEl);
                }
                tr.removeChild(entry.td);
                refs.cellMap.delete(oldColKey);
              }
            }

            const isNewRow = refs.colOrderSig === '';
            for (let i = 0; i < colKeys.length; i++) {
              const colKey = colKeys[i];
              let cell = refs.cellMap.get(colKey);
              if (!cell) {
                cell = STEP_COLUMN_REGISTRY[colKey].createCell();
                refs.cellMap.set(colKey, cell);
              }
              if (isNewRow) {
                tr.appendChild(cell.td);
              } else {
                const currentTd = tr.children[i] || null;
                if (currentTd !== cell.td) tr.insertBefore(cell.td, currentTd);
              }
            }
            refs.colOrderSig = colOrderSig;
          }

          for (const colKey of colKeys) {
            const cellEntry = refs.cellMap.get(colKey);
            STEP_COLUMN_REGISTRY[colKey].updateCell(cellEntry.refs, st, cellCtx);
          }

          const firstColKey = colKeys[0];
          const firstTd = firstColKey ? refs.cellMap.get(firstColKey)?.td || null : null;
          const showRowRail = Boolean(hasTurn && firstTd);
          if (showRowRail && !refs.railEl) {
            refs.railEl = h('span', { className: 'turn-rail', 'aria-hidden': 'true' });
          }
          if (showAgentBadge && firstTd && !refs.agentBadgeEl) {
            refs.agentBadgeEl = h('span', { className: 'agent-badge', style: 'margin-right: 4px;' });
          }
          if (firstTd) {
            if (refs.railEl && (refs.railEl.parentNode !== firstTd || firstTd.firstChild !== refs.railEl)) {
              firstTd.insertBefore(refs.railEl, firstTd.firstChild);
            }
            const afterRail = refs.railEl
              ? refs.railEl.nextSibling ?? firstTd.children[1] ?? null
              : firstTd.firstChild;
            if (refs.agentBadgeEl &&
              (refs.agentBadgeEl.parentNode !== firstTd || afterRail !== refs.agentBadgeEl)) {
              firstTd.insertBefore(refs.agentBadgeEl, afterRail);
            }
          }

          patchAttr(refs.agentBadgeEl, 'hidden', !showAgentBadge || !firstTd);
          if (showAgentBadge && firstTd) {
            const badgeCls = getAgentBadgeClass(st.agentIndex || 0, !st.isSubagent);
            const clickableCls = interactiveBadges && onSelectAgentScopes ? ' is-clickable' : '';
            patchAttr(refs.agentBadgeEl, 'class', `agent-badge${clickableCls} ${badgeCls}`);
            const badgeText = formatAgentBadgeText({
              isMain: !st.isSubagent,
              index: st.agentIndex || 0,
              badgeText: st.agentBadge,
            });
            patchText(refs.agentBadgeEl, badgeText);

            if (interactiveBadges && onSelectAgentScopes) {
              const targetScope = st.agentId || 'main';
              const isSoleTarget =
                effectiveScopes.length === 1 && effectiveScopes[0] === targetScope;
              const agentName = isEnglishLocale()
                ? formatAgentLabel({
                    isMain: !st.isSubagent,
                    index: st.agentIndex || 0,
                    role: st.agentRole || '',
                  })
                : st.agentLabel || t('steps.unitAgent');
              patchAttr(
                refs.agentBadgeEl,
                'title',
                isSoleTarget
                  ? t('steps.badgeBackAll')
                  : t('steps.badgeFilterAgent', { agent: agentName })
              );
              refs.agentBadgeEl.onclick = (e) => {
                if (e && (e.ctrlKey || e.metaKey || e.shiftKey) && effectiveScopes[0] !== 'all') {
                  const next = effectiveScopes.includes(targetScope)
                    ? effectiveScopes.filter((id) => id !== targetScope)
                    : [...effectiveScopes, targetScope];
                  onSelectAgentScopes(next.length > 0 ? next : ['all']);
                } else {
                  onSelectAgentScopes(isSoleTarget ? ['all'] : [targetScope]);
                }
              };
            } else {
              patchAttr(refs.agentBadgeEl, 'title', null);
              refs.agentBadgeEl.onclick = null;
            }
          } else if (refs.agentBadgeEl) {
            refs.agentBadgeEl.onclick = null;
          }

          patchAttr(refs.railEl, 'hidden', !showRowRail);
          if (showRowRail) {
            const marker = isStart ? ' is-origin' : !hasUp && hasDown ? ' is-cap' : '';
            patchAttr(refs.railEl, 'class', `turn-rail${isLatest ? ' is-latest' : ''}${hasUp ? ' has-up' : ''}${hasDown ? ' has-down' : ''}${marker}`);
          }

          const hoverStepActive = Boolean(firstTd && (firstColKey === 'step' || (showRowRail && prompt)));
          const dateTimeStr = formatStepDateTime(st.createdAtMs);
          const tipLines = [];
          if (dateTimeStr) tipLines.push(dateTimeStr);
          if (showRowRail && prompt) tipLines.push(prompt);
          const tipText = tipLines.join('\n');
          const hoverTd = hoverStepActive && tipText ? firstTd : null;
          if (refs.hoverTd !== hoverTd) clearCellHover(refs.hoverTd);
          refs.hoverTd = hoverTd;
          if (hoverTd) {
            patchAttr(hoverTd, 'title', null);
            hoverRows.set(hoverTd, { badge: refs.agentBadgeEl, prompt: tipText });
            hoverTd.onmouseenter = firstColKey === 'step' ? enterStepCell : null;
            hoverTd.onmousemove = firstColKey === 'step' ? moveInStepCell : moveAlongTurnRail;
            hoverTd.onmouseleave = hideTurnTip;
          }
        },
      });
      lastRenderOptions = renderOptions;
      lastRenderedRows = tableSteps;
    }

    onCleanup(() => {
      stepsTablePane.removeEventListener('scroll', hideTurnTip);
      stepsTbody.removeEventListener('mouseleave', hideTurnTip);
    });

    return {
      el: standaloneHostEl || stepsTablePane,
      refs: {
        stepsTablePane,
        stepsTableEl,
        stepsTheadRow,
        stepsTbody,
        turnTipEl,
        syncTableHeaderColumns,
        renderStepTable,
        hideTurnTip,
        setBoundsElGetter,
      },
    };
  },
});

// --- src/components/settings/structurePreviewMock.js ---
/**
 * @fileoverview Realistic Simulated Telemetry Builder (`structurePreviewMock.js`)
 * for `SettingsStructureTab` real-UI live previews.
 * Exercises all 13 capsule metrics, 8 overview metrics, 10 context channels + subagents,
 * multi-pool quotas, live running task + subagent, and 12 step table columns.
 */


function buildStructurePreviewTelemetry(baseSettings = {}, draftOverrides = {}) {
  const anchorMinMs = Math.floor(Date.now() / 60000) * 60000;
  const reset5hIso = new Date(anchorMinMs + (2 * 60 + 42) * 60000).toISOString();
  const resetWkIso = new Date(anchorMinMs + (4 * 24 * 60 + 180) * 60000).toISOString();
  const resetClaude5hIso = new Date(anchorMinMs + (1 * 60 + 18) * 60000).toISOString();

  const mergedSettings = {
    ...(baseSettings && typeof baseSettings === 'object' ? baseSettings : {}),
    ...draftOverrides,
  };

  const sessionTitle = t('settings.mock.sessionTitle');
  const subRole = t('settings.mock.subRole');
  const promptLatest = t('settings.mock.turnPromptLatest');
  const promptPrev = t('settings.mock.turnPromptPrev');

  const mainContext = {
    totalTokens: 142800,
    limitTokens: 256000,
    compactionLimitTokens: 256000,
    usedPct: 55.8,
    toolResultsTokens: 86400,
    assistantTokens: 24200,
    systemToolsTokens: 11800,
    checkpointTokens: 7600,
    systemPromptTokens: 5800,
    skillsTokens: 3100,
    userRulesTokens: 1900,
    userInputTokens: 1120,
    mcpToolsTokens: 540,
    subagentTokens: 340,
  };

  const subContext = {
    totalTokens: 72704,
    limitTokens: 256000,
    compactionLimitTokens: 256000,
    usedPct: 28.4,
    toolResultsTokens: 51200,
    assistantTokens: 11400,
    systemToolsTokens: 5600,
    systemPromptTokens: 3400,
    userInputTokens: 1104,
    checkpointTokens: 0,
    skillsTokens: 0,
    userRulesTokens: 0,
    mcpToolsTokens: 0,
    subagentTokens: 0,
  };

  const mockSteps = [
    {
      stepIndex: 24,
      agentCascadeId: 'mock-main',
      agentId: 'main',
      agentIndex: 0,
      isSubagent: false,
      agentBadge: 'Main',
      agentLabel: t('fmt.mainAgent'),
      modelLabel: 'Gemini 4 Carbon (High)',
      modelShort: 'carbon-4-high',
      rawModel: 'MODEL_PLACEHOLDER_M37',
      modelUpstream: 'gemini-4-carbon-high',
      upstreamModel: 'gemini-4-carbon-high',
      tokPerSec: 68.4,
      ttftSec: 1.15,
      totalDurationSec: 12.6,
      streamDurationSec: 11.45,
      contextTokens: 142800,
      inputTokens: 7800,
      cacheReadTokens: 133580,
      outputTokens: 1420,
      thinkingTokens: 860,
      responseTokens: 560,
      cacheHitPct: 94.5,
      costUsd: 0.042,
      inCostUsd: 0.0156,
      cacheCostUsd: 0.0134,
      outCostUsd: 0.0142,
      createdAtMs: anchorMinMs - 14_000,
      turnIndex: 2,
      rootTurnIndex: 2,
      isTurnStart: false,
      isRootTurnStart: false,
      isLatestTurn: true,
      isRootLatestTurn: true,
      turnPrompt: promptLatest,
      rootTurnPrompt: promptLatest,
    },
    {
      stepIndex: 8,
      agentCascadeId: 'mock-sub-1',
      agentId: 'sub-1',
      agentIndex: 1,
      isSubagent: true,
      agentBadge: 'Sub 1',
      agentRole: subRole,
      agentLabel: subRole,
      modelLabel: 'Gemini 3.8 Flash',
      modelShort: 'flash-3.8',
      rawModel: 'MODEL_PLACEHOLDER_M42',
      modelUpstream: 'gemini-3.8-flash-n',
      upstreamModel: 'gemini-3.8-flash-n',
      tokPerSec: 96.2,
      ttftSec: 0.68,
      totalDurationSec: 5.4,
      streamDurationSec: 4.72,
      contextTokens: 72704,
      inputTokens: 8600,
      cacheReadTokens: 63400,
      outputTokens: 704,
      thinkingTokens: 240,
      responseTokens: 464,
      cacheHitPct: 88.1,
      costUsd: 0.009,
      inCostUsd: 0.0065,
      cacheCostUsd: 0.0005,
      outCostUsd: 0.0026,
      createdAtMs: anchorMinMs - 42_000,
      turnIndex: 1,
      rootTurnIndex: 2,
      isTurnStart: true,
      isRootTurnStart: false,
      isLatestTurn: true,
      isRootLatestTurn: true,
      turnPrompt: promptLatest,
      rootTurnPrompt: promptLatest,
    },
    {
      stepIndex: 22,
      agentCascadeId: 'mock-main',
      agentId: 'main',
      agentIndex: 0,
      isSubagent: false,
      agentBadge: 'Main',
      agentLabel: t('fmt.mainAgent'),
      isCompactionStep: true,
      modelLabel: 'Gemini 4 Carbon (High) [Auto-Compact]',
      modelShort: 'carbon-4-high·Compact',
      rawModel: 'MODEL_PLACEHOLDER_M37',
      modelUpstream: 'gemini-4-carbon-high·Compact',
      upstreamModel: 'gemini-4-carbon-high',
      tokPerSec: 46.5,
      ttftSec: 3.4,
      totalDurationSec: 15.8,
      streamDurationSec: 12.4,
      contextTokens: 128400,
      inputTokens: 49200,
      cacheReadTokens: 78100,
      outputTokens: 1100,
      thinkingTokens: 720,
      responseTokens: 380,
      cacheHitPct: 61.4,
      costUsd: 0.068,
      inCostUsd: 0.0492,
      cacheCostUsd: 0.0078,
      outCostUsd: 0.011,
      createdAtMs: anchorMinMs - 88_000,
      turnIndex: 2,
      rootTurnIndex: 2,
      isTurnStart: true,
      isRootTurnStart: true,
      isLatestTurn: true,
      isRootLatestTurn: true,
      turnPrompt: promptLatest,
      rootTurnPrompt: promptLatest,
    },
    {
      stepIndex: 19,
      agentCascadeId: 'mock-main',
      agentId: 'main',
      agentIndex: 0,
      isSubagent: false,
      agentBadge: 'Main',
      agentLabel: t('fmt.mainAgent'),
      modelLabel: 'Gemini 4 Carbon (High)',
      modelShort: 'gemini-4-carbon',
      rawModel: 'MODEL_PLACEHOLDER_M37',
      upstreamModel: 'gemini-4-carbon-high',
      tokPerSec: 17.8,
      ttftSec: 19.4,
      totalDurationSec: 31.2,
      streamDurationSec: 11.8,
      contextTokens: 96200,
      inputTokens: 95400,
      cacheReadTokens: 0,
      outputTokens: 800,
      thinkingTokens: 540,
      responseTokens: 260,
      cacheHitPct: 0,
      costUsd: 0.198,
      createdAtMs: anchorMinMs - 215_000,
      turnIndex: 1,
      rootTurnIndex: 1,
      isTurnStart: true,
      isRootTurnStart: true,
      isLatestTurn: false,
      isRootLatestTurn: false,
      turnPrompt: promptPrev,
      rootTurnPrompt: promptPrev,
    },
  ];

  const mainAgent = {
    agentId: 'main',
    cascadeId: 'mock-main',
    isMain: true,
    index: 0,
    badgeText: 'Main',
    role: t('fmt.mainAgent'),
    isRunning: true,
    stepCount: 16,
    speedSampleCount: 15,
    latestTokPerSec: 68.4,
    avgTokPerSec: 54.8,
    latestTtftSec: 1.15,
    avgTtftSec: 1.62,
    latestStepCostUsd: 0.042,
    sessionCostUsd: 1.16,
    latestCacheHitPct: 94.5,
    sessionCacheHitPct: 89.2,
    latestPromptTokens: 141380,
    inputTokens: 152400,
    cacheReadTokens: 1260000,
    outputTokens: 22100,
    totalTokens: 1434500,
    latestModelLabel: 'Gemini 4 Carbon (High)',
    latestModelShort: 'gemini-4-carbon',
    latestRawModel: 'MODEL_PLACEHOLDER_M37',
    latestUpstreamModel: 'gemini-4-carbon-high',
    activeModelLabel: 'Gemini 4 Carbon (High)',
    activeModelShort: 'gemini-4-carbon',
    context: mainContext,
    recentSteps: mockSteps.filter((s) => !s.isSubagent),
  };

  const subAgent1 = {
    agentId: 'sub-1',
    cascadeId: 'mock-sub-1',
    isMain: false,
    index: 1,
    badgeText: 'Sub 1',
    shortLabel: `${t('fmt.subAgent')} #1`,
    role: subRole,
    isRunning: false,
    stepCount: 8,
    speedSampleCount: 8,
    latestTokPerSec: 96.2,
    avgTokPerSec: 88.5,
    latestTtftSec: 0.68,
    avgTtftSec: 0.82,
    latestStepCostUsd: 0.009,
    sessionCostUsd: 0.12,
    latestCacheHitPct: 88.1,
    sessionCacheHitPct: 86.4,
    latestPromptTokens: 72000,
    inputTokens: 34000,
    cacheReadTokens: 280000,
    outputTokens: 6300,
    totalTokens: 320300,
    latestModelLabel: 'Gemini 3.8 Flash',
    latestModelShort: 'gemini-3.8-flash',
    latestRawModel: 'MODEL_PLACEHOLDER_M42',
    latestUpstreamModel: 'gemini-3.8-flash-n',
    activeModelLabel: 'Gemini 3.8 Flash',
    activeModelShort: 'gemini-3.8-flash',
    context: subContext,
    recentSteps: mockSteps.filter((s) => s.isSubagent),
  };

  const aggregated = {
    ...mainAgent,
    stepCount: 24,
    speedSampleCount: 23,
    avgTokPerSec: 59.6,
    avgTtftSec: 1.38,
    sessionCostUsd: 1.28,
    sessionCacheHitPct: 88.9,
    inputTokens: 186400,
    cacheReadTokens: 1540000,
    outputTokens: 28400,
    totalTokens: 1754800,
    activeAgentBadge: 'Main',
    recentSteps: mockSteps,
  };

  return {
    settings: mergedSettings,
    account: {
      planName: 'Google AI Pro',
      aiCredits: 1200,
    },
    quotas: {
      activePool: {
        family: 'Gemini',
        poolKey: 'Gemini',
        poolLabel: 'Gemini',
        usedPct: 36,
        remainingPct: 64,
        resetTime: reset5hIso,
        weeklyUsedPct: 48,
        weeklyRemainingPct: 52,
        weeklyResetTime: resetWkIso,
      },
      pools: [
        {
          poolKey: 'Gemini',
          poolLabel: 'Gemini',
          family: 'Gemini',
          usedPct: 36,
          remainingPct: 64,
          resetTime: reset5hIso,
          weeklyUsedPct: 48,
          weeklyRemainingPct: 52,
          weeklyResetTime: resetWkIso,
          cycle5h: { tokens: 1754800, costUsd: 1.28, calls: 24 },
          cycleWeekly: { tokens: 14200000, costUsd: 11.4, calls: 186 },
        },
        {
          poolKey: 'Claude & GPT',
          poolLabel: 'Claude & GPT',
          family: 'Claude & GPT',
          usedPct: 68,
          remainingPct: 32,
          resetTime: resetClaude5hIso,
          weeklyUsedPct: 41,
          weeklyRemainingPct: 59,
          weeklyResetTime: resetWkIso,
          cycle5h: { tokens: 620000, costUsd: 2.15, calls: 11 },
          cycleWeekly: { tokens: 5800000, costUsd: 18.6, calls: 92 },
        },
      ],
      weekly: {
        isOfficial: true,
        usedPct: 48,
        remainingPct: 52,
        resetTime: resetWkIso,
        tokens: 20000000,
        costUsd: 30.0,
        calls: 278,
      },
    },
    runningConversations: [
      {
        cascadeId: 'mock-preview-conv',
        title: sessionTitle,
        isCurrentSelected: true,
        isMainRunning: true,
        isRunning: true,
        subagentCount: 1,
        runningSubagentCount: 0,
        latestTokPerSec: 68.4,
        contextUsedPct: 55.8,
        mainActivity: {
          phase: 'generating',
          label: t('live.generating'),
          stepProgress: '#24',
          detail: 'src/auth/tokenRefresh.ts',
          startedAtMs: Date.now() - 8000,
          signature: 'mock-preview:24',
        },
        subagents: [
          {
            cascadeId: 'mock-sub-1',
            index: 1,
            badgeText: 'Sub 1',
            shortLabel: `${t('fmt.subAgent')} #1`,
            role: subRole,
            isRunning: false,
            stepCount: 8,
            lastModifiedMs: anchorMinMs - 42_000,
            liveActivity: {
              phase: 'done',
              label: t('live.done'),
              detail: '',
              stepProgress: '',
              startedAtMs: anchorMinMs - 42_000,
              signature: 'mock-sub-1:8',
            },
          },
        ],
      },
    ],
    activeConversation: {
      ...mainAgent,
      cascadeId: 'mock-preview-conv',
      title: sessionTitle,
      hasSubagents: true,
      activeModelStatus: {
        isRunning: true,
        isEmpty: false,
        isOrchestrated: true,
        baseModel: 'Gemini 4 Hydrogen',
        effort: 'high',
        effortLabel: 'High',
        displayName: 'Gemini 4 Hydrogen (High)',
        phase: 'execute',
        callsInPhase: 3,
        handoffFrom: {
          kind: 'model',
          baseModel: 'Gemini 4 Neon',
          effortLabel: 'XHigh',
          displayName: 'Gemini 4 Neon (XHigh)',
          phase: 'plan',
        },
        currentActivity: 'run_command',
        startedAtMs: Date.now() - 12_000,
        updatedAtMs: Date.now() - 1_000,
        source: 'hook',
        runningSubagents: [
          {
            cascadeId: 'mock-sub-1',
            role: subRole,
            baseModel: 'Gemini 3.8 Flash',
            effortLabel: '',
            displayName: 'Gemini 3.8 Flash',
          },
        ],
      },
      agents: [mainAgent, subAgent1],
      aggregated,
      recentSteps: mockSteps,
    },
  };
}

// --- src/components/settings/CollapsibleSection.js ---
/**
 * @fileoverview Reusable Section Card (`CollapsibleSection.js`)
 * for `SettingsStructureTab` — supports both accordion mode (`collapsible: true`)
 * and static 3rd-level pane card mode (`collapsible: false`).
 */


const CollapsibleSection = defineComponent({
  name: 'CollapsibleSection',
  setup({ props, onCleanup }) {
    const isCollapsible = props.collapsible !== false;
    let expanded = isCollapsible ? Boolean(props.defaultExpanded) : true;
    let statusTimer = null;

    const chevronIcon = isCollapsible
      ? createSvgIcon('chevron-right', {
          size: 12,
          className: 'collapsible-chevron',
        })
      : null;
    const sectionIcon = props.icon ? createSvgIcon(props.icon, { size: 13 }) : null;
    const titleTextEl = h('span', {
      className: 'collapsible-title-text',
      text: props.title || '',
    });

    const triggerChildren = [];
    if (chevronIcon) triggerChildren.push(chevronIcon);
    if (sectionIcon) triggerChildren.push(sectionIcon);
    triggerChildren.push(titleTextEl);

    const triggerBtn = isCollapsible
      ? h(
          'button',
          {
            type: 'button',
            className: 'collapsible-trigger',
            'aria-expanded': expanded ? 'true' : 'false',
            onClick: () => {
              setExpanded(!expanded);
              if (typeof props.onToggle === 'function') {
                props.onToggle(expanded);
              }
            },
          },
          triggerChildren
        )
      : h('div', { className: 'collapsible-title-static' }, triggerChildren);

    const statusTextEl = h('span', { className: 'collapsible-status', text: '' });
    const badgeEl = h('span', {
      className: 'collapsible-badge text-mono',
      hidden: !props.badgeText,
      text: props.badgeText || '',
    });

    const resetBtnText = h('span', { text: props.resetLabel || t('settings.resetBtn') });
    const resetBtn =
      typeof props.onReset === 'function'
        ? h(
            'button',
            {
              type: 'button',
              className: 'btn-ghost-sm',
              disabled: props.resetDisabled !== false,
              onClick: (e) => {
                e.stopPropagation();
                props.onReset();
              },
            },
            [resetBtnText]
          )
        : null;

    const rightChildren = [statusTextEl, badgeEl];
    if (resetBtn) rightChildren.push(resetBtn);

    const headerRow = h('div', { className: 'collapsible-header-row' }, [
      triggerBtn,
      h('span', { className: 'collapsible-right' }, rightChildren),
    ]);

    const bodyEl = h(
      'div',
      {
        className: 'collapsible-body',
        hidden: !expanded,
      },
      Array.isArray(props.children) ? props.children : []
    );

    const sectionEl = h(
      'section',
      {
        className: `panel collapsible-section${expanded ? ' is-expanded' : ''}${isCollapsible ? '' : ' is-static-pane'}`,
      },
      [headerRow, bodyEl]
    );

    function setExpanded(next) {
      if (!isCollapsible) return;
      expanded = Boolean(next);
      patchClasses(sectionEl, { 'is-expanded': expanded });
      patchAttr(triggerBtn, 'aria-expanded', expanded ? 'true' : 'false');
      patchAttr(bodyEl, 'hidden', !expanded);
    }

    function setTitle(text) {
      patchText(titleTextEl, text || '');
    }

    function setBadge(text) {
      patchAttr(badgeEl, 'hidden', !text);
      patchText(badgeEl, text || '');
    }

    function setResetLabel(text) {
      if (resetBtn) {
        patchText(resetBtnText, text || t('settings.resetBtn'));
      }
    }

    function setResetDisabled(disabled) {
      if (resetBtn) {
        patchAttr(resetBtn, 'disabled', Boolean(disabled));
      }
    }

    function showStatus(text, autoClearMs = 1500) {
      if (statusTimer) {
        clearTimeout(statusTimer);
        statusTimer = null;
      }
      patchText(statusTextEl, text || '');
      if (text && autoClearMs > 0) {
        statusTimer = setTimeout(() => {
          statusTimer = null;
          patchText(statusTextEl, '');
        }, autoClearMs);
      }
    }

    onCleanup(() => {
      if (statusTimer) {
        clearTimeout(statusTimer);
        statusTimer = null;
      }
    });

    return {
      el: sectionEl,
      refs: {
        triggerBtn,
        bodyEl,
        resetBtn,
        badgeEl,
        statusTextEl,
        setExpanded,
        setTitle,
        setBadge,
        setResetLabel,
        setResetDisabled,
        showStatus,
        isExpanded: () => expanded,
      },
    };
  },
});

// --- src/components/settings/EditableSlotList.js ---
/**
 * @fileoverview Reusable Drag-Sortable & `+` / `-` / `↑` / `↓` Dynamic Slot List (`EditableSlotList.js`).
 * Powers Topbar Capsule Slots (1..5), Hover Popup Modules (0..4),
 * Live Overview Modules (1..4), First-Row Metrics (1..4), and Step Table Columns (2..12).
 * Supports smooth pointer-based drag reordering with live preview callbacks (`onPreview`)
 * and single-commit persistence on drop (`onChange`).
 */


function isNodeWithin(target, container) {
  let cur = target;
  while (cur) {
    if (cur === container) return true;
    cur = cur.parentNode || cur.host || null;
  }
  return false;
}

function areSlotListsEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

const EditableSlotList = defineComponent({
  name: 'EditableSlotList',
  setup({ props, onCleanup }) {
    const minItems = Math.max(0, Number(props.minItems ?? 1));
    const maxItems = Math.max(minItems, Number(props.maxItems ?? 5));
    let currentItems = Array.isArray(props.items) ? [...props.items] : [];
    let currentOptions = Array.isArray(props.options) ? [...props.options] : [];
    let emptyHintText = String(props.emptyHintText || '');
    let addBtnTextFn = typeof props.addBtnTextFn === 'function' ? props.addBtnTextFn : null;
    let activeDrag = null;

    const listEl = h('div', { className: 'editable-slot-list' });
    const emptyEl = h('div', {
      className: 'editable-slot-empty',
      hidden: true,
      text: emptyHintText,
    });

    const addBtnLabel = h('span', { text: '' });
    const addBtn = h(
      'button',
      {
        type: 'button',
        className: 'slot-add-btn',
        onClick: () => {
          if (currentItems.length >= maxItems) return;
          const usedSet = new Set(currentItems);
          const nextOpt = currentOptions.find((opt) => !usedSet.has(opt.value));
          if (!nextOpt) return;
          emitChange([...currentItems, nextOpt.value]);
        },
      },
      [createSvgIcon('plus', { size: 11 }), addBtnLabel]
    );

    const footerEl = h('div', { className: 'editable-slot-footer' }, [addBtn]);
    const rootEl = h('div', { className: 'editable-slot-wrap' }, [emptyEl, listEl, footerEl]);

    const rowPool = [];

    function emitChange(nextItems) {
      currentItems = [...nextItems];
      syncRows();
      if (typeof props.onPreview === 'function') {
        props.onPreview([...currentItems]);
      }
      if (typeof props.onChange === 'function') {
        props.onChange([...currentItems]);
      }
    }

    function teardownActiveDrag({ revert = false } = {}) {
      if (!activeDrag) return;
      const { startItems, hasMoved, cleanupListeners } = activeDrag;
      activeDrag = null;
      cleanupListeners();
      patchClasses(listEl, { 'is-dragging-list': false });
      for (const r of rowPool) {
        patchClasses(r.rowEl, { 'is-dragging': false });
      }
      if (revert && hasMoved && !areSlotListsEqual(startItems, currentItems)) {
        currentItems = [...startItems];
        syncRows();
        if (typeof props.onPreview === 'function') {
          props.onPreview([...currentItems]);
        }
      }
    }

    function startPointerDrag(e, initialRowIdx) {
      if (e && e.button != null && e.button !== 0) return;
      if (currentItems.length <= 1) return;
      if (activeDrag) {
        teardownActiveDrag({ revert: false });
      }

      const startY = Number(e?.clientY ?? 0);
      const startItems = [...currentItems];
      let dragIdx = initialRowIdx;
      let hasMoved = false;

      const onPointerMove = (ev) => {
        if (!activeDrag) return;
        const clientY = Number(ev?.clientY ?? startY);
        if (!hasMoved) {
          if (Math.abs(clientY - startY) < 4) return;
          hasMoved = true;
          activeDrag.hasMoved = true;
          for (let k = 0; k < currentItems.length; k += 1) {
            rowPool[k]?.selectComp?.close?.();
          }
          patchClasses(listEl, { 'is-dragging-list': true });
          if (rowPool[dragIdx]) {
            patchClasses(rowPool[dragIdx].rowEl, { 'is-dragging': true });
          }
        }
        ev?.preventDefault?.();

        let targetIdx = dragIdx;
        const count = currentItems.length;
        for (let i = 0; i < dragIdx; i += 1) {
          const rect = rowPool[i]?.rowEl?.getBoundingClientRect?.();
          if (rect && rect.height > 0 && clientY < rect.top + rect.height * 0.5) {
            targetIdx = i;
            break;
          }
        }
        if (targetIdx === dragIdx) {
          for (let i = count - 1; i > dragIdx; i -= 1) {
            const rect = rowPool[i]?.rowEl?.getBoundingClientRect?.();
            if (rect && rect.height > 0 && clientY > rect.top + rect.height * 0.5) {
              targetIdx = i;
              break;
            }
          }
        }

        if (targetIdx !== dragIdx) {
          if (rowPool[dragIdx]) {
            patchClasses(rowPool[dragIdx].rowEl, { 'is-dragging': false });
          }
          const next = [...currentItems];
          const [moved] = next.splice(dragIdx, 1);
          next.splice(targetIdx, 0, moved);
          dragIdx = targetIdx;
          activeDrag.dragIdx = dragIdx;
          currentItems = next;
          syncRows();
          if (rowPool[dragIdx]) {
            patchClasses(rowPool[dragIdx].rowEl, { 'is-dragging': true });
          }
          if (typeof props.onPreview === 'function') {
            props.onPreview([...currentItems]);
          }
        }
      };

      const onPointerUp = () => {
        if (!activeDrag) return;
        const moved = activeDrag.hasMoved;
        const changed = !areSlotListsEqual(startItems, currentItems);
        teardownActiveDrag({ revert: false });
        if (moved && changed) {
          emitChange([...currentItems]);
        }
      };

      const onPointerCancel = () => {
        teardownActiveDrag({ revert: true });
      };

      const onKeyDown = (ev) => {
        if (ev?.key === 'Escape') {
          teardownActiveDrag({ revert: true });
        }
      };

      const docTarget =
        typeof document !== 'undefined' && typeof document.addEventListener === 'function'
          ? document
          : null;

      if (docTarget) {
        docTarget.addEventListener('pointermove', onPointerMove);
        docTarget.addEventListener('pointerup', onPointerUp);
        docTarget.addEventListener('pointercancel', onPointerCancel);
        docTarget.addEventListener('keydown', onKeyDown);
      }

      activeDrag = {
        startItems,
        dragIdx,
        hasMoved: false,
        cleanupListeners: () => {
          if (docTarget && typeof docTarget.removeEventListener === 'function') {
            docTarget.removeEventListener('pointermove', onPointerMove);
            docTarget.removeEventListener('pointerup', onPointerUp);
            docTarget.removeEventListener('pointercancel', onPointerCancel);
            docTarget.removeEventListener('keydown', onKeyDown);
          }
        },
      };
    }

    function createSlotRow() {
      let rowIndex = 0;
      const dragHandle = h(
        'span',
        {
          className: 'slot-drag-handle',
          'aria-hidden': 'true',
          onPointerdown: (e) => {
            e.preventDefault?.();
            e.stopPropagation?.();
            startPointerDrag(e, rowIndex);
          },
        },
        [createSvgIcon('grip', { size: 12 })]
      );
      const indexBadge = h('span', { className: 'slot-index-badge text-mono', text: '1' });
      const selectComp = CustomSelect({
        modelValue: '',
        options: [],
        onUpdateModelValue: (nextVal) => {
          if (!nextVal || currentItems[rowIndex] === nextVal) return;
          if (currentItems.some((v, idx) => idx !== rowIndex && v === nextVal)) return;
          const next = [...currentItems];
          next[rowIndex] = nextVal;
          emitChange(next);
        },
      });

      const upBtn = h(
        'button',
        {
          type: 'button',
          className: 'slot-move-btn',
          onClick: (e) => {
            e.stopPropagation();
            if (rowIndex <= 0) return;
            const next = [...currentItems];
            const tmp = next[rowIndex - 1];
            next[rowIndex - 1] = next[rowIndex];
            next[rowIndex] = tmp;
            emitChange(next);
          },
        },
        [createSvgIcon('chevron-up', { size: 12 })]
      );

      const downBtn = h(
        'button',
        {
          type: 'button',
          className: 'slot-move-btn',
          onClick: (e) => {
            e.stopPropagation();
            if (rowIndex >= currentItems.length - 1) return;
            const next = [...currentItems];
            const tmp = next[rowIndex + 1];
            next[rowIndex + 1] = next[rowIndex];
            next[rowIndex] = tmp;
            emitChange(next);
          },
        },
        [createSvgIcon('chevron-down', { size: 12 })]
      );

      const removeBtn = h(
        'button',
        {
          type: 'button',
          className: 'slot-move-btn slot-remove-btn',
          onClick: (e) => {
            e.stopPropagation();
            if (currentItems.length <= minItems) return;
            const next = currentItems.filter((_, idx) => idx !== rowIndex);
            emitChange(next);
          },
        },
        [createSvgIcon('minus', { size: 12 })]
      );

      const orderBtnsEl = h('span', { className: 'slot-order-btns' }, [upBtn, downBtn, removeBtn]);

      const rowEl = h(
        'div',
        {
          className: 'editable-slot-row',
          onPointerdown: (e) => {
            if (isNodeWithin(e?.target, selectComp.el) || isNodeWithin(e?.target, orderBtnsEl)) {
              return;
            }
            startPointerDrag(e, rowIndex);
          },
        },
        [dragHandle, indexBadge, selectComp.el, orderBtnsEl]
      );

      return {
        rowEl,
        dragHandle,
        indexBadge,
        selectComp,
        upBtn,
        downBtn,
        removeBtn,
        setIndex(idx) {
          rowIndex = idx;
        },
      };
    }

    function syncRows() {
      const count = currentItems.length;
      patchAttr(emptyEl, 'hidden', count > 0 || !emptyHintText);
      if (emptyHintText) {
        patchText(emptyEl, emptyHintText);
      }
      patchAttr(listEl, 'hidden', count === 0);

      while (rowPool.length < count) {
        rowPool.push(createSlotRow());
      }

      while (listEl.children && listEl.children.length > count) {
        const tailIdx = listEl.children.length - 1;
        const tailChild = listEl.children[tailIdx];
        tailChild?.remove?.();
      }

      const canDrag = count > 1;
      const dragTitle = canDrag ? t('settings.slot.dragHint') : '';
      const canRemove = count > minItems;
      const removeTitle = canRemove
        ? t('settings.slot.remove')
        : t('settings.slot.minReached', { min: minItems });

      for (let i = 0; i < count; i += 1) {
        const entry = rowPool[i];
        const itemVal = currentItems[i];
        entry.setIndex(i);
        patchAttr(entry.rowEl, 'data-slot-row', String(i));
        patchText(entry.indexBadge, String(i + 1));
        patchClasses(entry.dragHandle, { 'is-disabled': !canDrag });
        patchAttr(entry.dragHandle, 'title', dragTitle || null);

        const otherUsed = new Set(currentItems.filter((_, idx) => idx !== i));
        const rowOpts = currentOptions.map((opt) => {
          const isTaken = otherUsed.has(opt.value);
          return isTaken
            ? {
                ...opt,
                disabled: true,
                meta: t('settings.slot.alreadyAdded'),
              }
            : opt;
        });

        entry.selectComp.setProps({
          modelValue: itemVal,
          options: rowOpts,
        });

        patchAttr(entry.upBtn, 'disabled', i === 0);
        patchAttr(entry.upBtn, 'title', t('settings.slot.moveUp'));
        patchAttr(entry.upBtn, 'aria-label', t('settings.slot.moveUp'));

        patchAttr(entry.downBtn, 'disabled', i === count - 1);
        patchAttr(entry.downBtn, 'title', t('settings.slot.moveDown'));
        patchAttr(entry.downBtn, 'aria-label', t('settings.slot.moveDown'));

        patchAttr(entry.removeBtn, 'disabled', !canRemove);
        patchAttr(entry.removeBtn, 'title', removeTitle);
        patchAttr(entry.removeBtn, 'aria-label', removeTitle);

        if (!listEl.children || listEl.children[i] !== entry.rowEl) {
          listEl.appendChild(entry.rowEl);
        }
      }

      // Close any hidden pooled selects
      for (let j = count; j < rowPool.length; j += 1) {
        rowPool[j].selectComp.close();
      }

      const usedAll = new Set(currentItems);
      const hasAvailableOption = currentOptions.some((opt) => !usedAll.has(opt.value));
      const disableAdd = count >= maxItems || !hasAvailableOption;
      patchAttr(addBtn, 'disabled', disableAdd);
      const addLabel = addBtnTextFn
        ? addBtnTextFn(count, maxItems)
        : `+ (${count}/${maxItems})`;
      patchText(addBtnLabel, addLabel);
    }

    function setProps(next = {}) {
      if (!activeDrag && Array.isArray(next.items)) {
        currentItems = [...next.items];
      }
      if (Array.isArray(next.options)) {
        currentOptions = [...next.options];
      }
      if (next.emptyHintText !== undefined) {
        emptyHintText = String(next.emptyHintText || '');
      }
      if (typeof next.addBtnTextFn === 'function') {
        addBtnTextFn = next.addBtnTextFn;
      }
      syncRows();
    }

    syncRows();

    onCleanup(() => {
      teardownActiveDrag({ revert: false });
      for (const entry of rowPool) {
        entry.selectComp.destroy();
      }
      rowPool.length = 0;
    });

    return {
      el: rootEl,
      refs: {
        listEl,
        addBtn,
        emptyEl,
        setProps,
        getItems: () => [...currentItems],
        getSelects: () => rowPool.slice(0, currentItems.length).map((r) => r.selectComp),
      },
    };
  },
});

// --- src/components/settings/ThemeColorPicker.js ---
/**
 * @fileoverview Host-aware Theme Accent Swatch Picker (`ThemeColorPicker.js`).
 * Provides the default " " (`host`) pill plus 6 curated color swatches.
 */


const ThemeColorPicker = defineComponent({
  name: 'ThemeColorPicker',
  setup({ props }) {
    let currentKey = normalizeClientThemeAccent(props.modelValue);

    const hostLabelEl = h('span', { text: t('settings.gen.accentHost') });
    const hostBtn = h(
      'button',
      {
        type: 'button',
        className: 'theme-host-chip',
        'data-accent-key': 'host',
        onClick: () => selectAccent('host'),
      },
      [hostLabelEl]
    );

    const swatchPresets = THEME_ACCENT_PRESETS.filter((p) => p.key !== 'host');
    const swatchEntries = swatchPresets.map((preset) => {
      const checkIcon = createSvgIcon('check', { size: 11 });
      const btn = h(
        'button',
        {
          type: 'button',
          className: 'theme-swatch-btn',
          'data-accent-key': preset.key,
          title: t(preset.labelKey),
          'aria-label': t(preset.labelKey),
          onClick: () => selectAccent(preset.key),
        },
        [checkIcon]
      );
      patchStyleVar(btn, '--swatch-color', preset.cssColor);
      return { preset, btn, checkIcon };
    });

    const swatchGroup = h(
      'span',
      { className: 'theme-swatch-group' },
      swatchEntries.map((s) => s.btn)
    );

    const rootEl = h('div', { className: 'theme-color-picker' }, [hostBtn, swatchGroup]);

    function syncVisuals() {
      const isHost = currentKey === 'host';
      patchClasses(hostBtn, { 'is-active': isHost });
      patchAttr(hostBtn, 'aria-pressed', isHost ? 'true' : 'false');
      for (const entry of swatchEntries) {
        const active = entry.preset.key === currentKey;
        patchClasses(entry.btn, { 'is-active': active });
        patchAttr(entry.btn, 'aria-pressed', active ? 'true' : 'false');
        patchAttr(entry.checkIcon, 'hidden', !active);
      }
    }

    function refreshLabels() {
      patchText(hostLabelEl, t('settings.gen.accentHost'));
      for (const entry of swatchEntries) {
        const label = t(entry.preset.labelKey);
        patchAttr(entry.btn, 'title', label);
        patchAttr(entry.btn, 'aria-label', label);
      }
    }

    function selectAccent(nextRaw) {
      const normalized = normalizeClientThemeAccent(nextRaw);
      if (normalized === currentKey) return;
      currentKey = normalized;
      syncVisuals();
      if (typeof props.onUpdateModelValue === 'function') {
        props.onUpdateModelValue(currentKey);
      }
    }

    function setValue(nextRaw) {
      currentKey = normalizeClientThemeAccent(nextRaw);
      syncVisuals();
    }

    syncVisuals();

    return {
      el: rootEl,
      refs: {
        hostBtn,
        swatchEntries,
        setValue,
        refreshLabels,
        getValue: () => currentKey,
      },
    };
  },
});

// --- src/views/settings/SettingsGeneralTab.js ---
/**
 * @fileoverview Preferences Tab 1: `SettingsGeneralTab.js` (" ").
 * Manages UI Language (`th-TH` / `en-US` / `auto`), Theme Accent (`host` + 6 swatches),
 * Panel Font Scale (`sm` / `md` / `lg` / `xl`), Pricing Sync, and Plugin Updates.
 */


function getLanguageOptions() {
  return [
    { value: 'th-TH', label: t('settings.gen.langTh') },
    { value: 'en-US', label: t('settings.gen.langEn') },
    { value: 'auto', label: t('settings.gen.langAuto') },
  ];
}

function getFontScaleOptions() {
  return [
    { value: 'sm', label: t('settings.gen.fontSm') },
    { value: 'md', label: t('settings.gen.fontMd') },
    { value: 'lg', label: t('settings.gen.fontLg') },
    { value: 'xl', label: t('settings.gen.fontXl') },
  ];
}

function getUpdateModeOptions() {
  return [
    { value: 'off', label: t('settings.gen.updateOff') },
    { value: 'manual', label: t('settings.gen.updateManual') },
  ];
}

function formatCloudSyncTimeText(tsMs, updatedAt) {
  if (Number(tsMs) > 0) {
    const d = new Date(Number(tsMs));
    const pad = (n) => String(n).padStart(2, '0');
    const timeStr = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return t('settings.gen.syncAt', { time: timeStr });
  }
  if (updatedAt) {
    return t('settings.gen.pubAt', { date: String(updatedAt).slice(0, 10) });
  }
  return t('settings.gen.defaultPricing');
}

const SettingsGeneralTab = defineComponent({
  name: 'SettingsGeneralTab',
  setup({ props, onCleanup }) {
    let draftLanguage = 'th-TH';
    let draftThemeAccent = 'host';
    let draftFontScale = 'sm';
    let draftPluginUpdateMode = 'off';
    let latestSettings = null;
    let latestCloudStatus = null;
    let appearanceTimer = null;
    let cloudTimer = null;

    const appearanceStatusText = h('span', {
      className: 'text-muted',
      style: 'font-size: var(--fs-md);',
      text: '',
    });
    const cloudStatusMsg = h('span', {
      className: 'text-muted',
      style: 'font-size: var(--fs-md);',
      text: '',
    });

    function showAppearanceFeedback(text, autoClearMs = 1500) {
      if (appearanceTimer) {
        clearTimeout(appearanceTimer);
        appearanceTimer = null;
      }
      patchText(appearanceStatusText, text);
      if (text && autoClearMs > 0) {
        appearanceTimer = setTimeout(() => {
          appearanceTimer = null;
          patchText(appearanceStatusText, '');
        }, autoClearMs);
      }
    }

    function showCloudFeedback(text, autoClearMs = 3500) {
      if (cloudTimer) {
        clearTimeout(cloudTimer);
        cloudTimer = null;
      }
      patchText(cloudStatusMsg, text);
      if (text && autoClearMs > 0) {
        cloudTimer = setTimeout(() => {
          cloudTimer = null;
          patchText(cloudStatusMsg, '');
        }, autoClearMs);
      }
    }

    // --- Card 1: ---
    const appearanceTitleEl = h('span', { text: t('settings.gen.appearanceTitle') });
    const langLabelEl = h('span', { className: 'form-label', text: t('settings.gen.language') });
    const accentLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.gen.themeAccent'),
    });
    const fontLabelEl = h('span', { className: 'form-label', text: t('settings.gen.fontScale') });
    const fontHintEl = h('span', {
      className: 'settings-hint-text',
      text: t('settings.gen.fontHint'),
    });

    const languageSwitch = SegmentedControl({
      ariaLabel: t('settings.gen.language'),
      modelValue: draftLanguage,
      options: getLanguageOptions(),
      onUpdateModelValue: async (val) => {
        const nextLang = normalizeI18nLanguage(val);
        draftLanguage = nextLang;
        setI18nLanguage(nextLang);
        languageSwitch.setValue(nextLang);
        showAppearanceFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({ language: nextLang });
          showAppearanceFeedback(t('settings.saved'), 1500);
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          showAppearanceFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const themeColorPicker = ThemeColorPicker({
      modelValue: draftThemeAccent,
      onUpdateModelValue: async (val) => {
        const nextAccent = normalizeClientThemeAccent(val);
        draftThemeAccent = nextAccent;
        themeColorPicker.refs.setValue(nextAccent);
        showAppearanceFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({ themeAccent: nextAccent });
          showAppearanceFeedback(t('settings.saved'), 1500);
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          showAppearanceFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const fontScaleSwitch = SegmentedControl({
      ariaLabel: t('settings.gen.fontScale'),
      modelValue: draftFontScale,
      options: getFontScaleOptions(),
      onUpdateModelValue: async (val) => {
        const nextScale = normalizeClientFontScale(val);
        draftFontScale = nextScale;
        fontScaleSwitch.setValue(nextScale);
        showAppearanceFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({ fontScale: nextScale });
          showAppearanceFeedback(t('settings.saved'), 1500);
          props.onLayoutChange?.();
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          showAppearanceFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const appearancePanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('sliders', { size: 13 }),
          appearanceTitleEl,
        ]),
        appearanceStatusText,
      ]),
      h('div', { className: 'form-row' }, [langLabelEl, languageSwitch.el]),
      h('div', { className: 'form-row' }, [accentLabelEl, themeColorPicker.el]),
      h('div', { className: 'form-row' }, [fontLabelEl, fontScaleSwitch.el, fontHintEl]),
    ]);

    // --- Card 2: ---
    const updateTitleEl = h('span', { text: t('settings.gen.updateTitle') });
    const updateModeLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.gen.updateMode'),
    });
    const pricingCellLabelEl = h('span', {
      className: 'cell-label',
      text: t('settings.gen.pricingLabel'),
    });
    const versionCellLabelEl = h('span', {
      className: 'cell-label',
      text: t('settings.gen.versionLabel'),
    });

    const autoUpdateSelect = CustomSelect({
      modelValue: 'off',
      icon: 'refresh',
      options: getUpdateModeOptions(),
      onUpdateModelValue: async (val) => {
        const nextMode = normalizeClientUpdateMode(val);
        draftPluginUpdateMode = nextMode;
        autoUpdateSelect.setValue(nextMode);
        if (latestCloudStatus) {
          renderCloudStatus(latestCloudStatus);
        }
        showCloudFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({
            pluginUpdateMode: nextMode,
            autoUpdatePlugin: nextMode === 'auto',
          });
          showCloudFeedback(t('settings.saved'), 1800);
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          if (latestCloudStatus) renderCloudStatus(latestCloudStatus);
          showCloudFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const pricingCountVal = h('strong', { className: 'cell-value', text: '—' });
    const pricingSyncSub = h('span', { className: 'cell-sub', text: t('quota.loading') });
    const versionVal = h('strong', { className: 'cell-value', text: 'v1.5.0-th.2' });
    const versionSub = h('span', { className: 'cell-sub', text: t('settings.gen.checkingBtn') });

    const syncPricingBtnText = h('span', { text: t('settings.gen.syncBtn') });
    const syncPricingBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary',
        onClick: async () => {
          patchAttr(syncPricingBtn, 'disabled', true);
          patchText(syncPricingBtnText, t('settings.gen.syncingBtn'));
          showCloudFeedback(t('settings.gen.syncingMsg'), 0);
          try {
            const res = await triggerCloudSync({ checkRelease: false });
            const cs = res?.cloudStatus;
            if (res?.ok && cs) {
              showCloudFeedback(t('settings.gen.syncedMsg', { count: cs.modelCount }), 3500);
            } else {
              showCloudFeedback(cs?.lastSyncError || t('settings.gen.syncFallbackMsg'), 4500);
            }
          } catch (err) {
            showCloudFeedback(err?.message || t('settings.gen.syncFallbackMsg'), 4500);
          } finally {
            patchAttr(syncPricingBtn, 'disabled', false);
            patchText(syncPricingBtnText, t('settings.gen.syncBtn'));
          }
        },
      },
      [createSvgIcon('refresh', { size: 12 }), syncPricingBtnText]
    );

    const updatePluginBtnText = h('span', { text: t('settings.gen.checkUpdateBtn') });
    const updatePluginBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary',
        onClick: async () => {
          patchAttr(updatePluginBtn, 'disabled', true);
          try {
            if (latestCloudStatus?.updateAvailable) {
              const targetUrl =
                latestCloudStatus.releaseUrl ||
                'https://github.com/Lavich99/antigravity-usage-monitor-th/releases/latest';
              if (typeof window !== 'undefined' && typeof window.open === 'function') {
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
              }
              showCloudFeedback(t('settings.gen.updateSkippedMsg'), 5000);
              return;
            }
            patchText(updatePluginBtnText, t('settings.gen.checkingBtn'));
            showCloudFeedback(t('settings.gen.checkingMsg'), 0);
            const syncRes = await triggerCloudSync({ checkRelease: true });
            const cs = syncRes?.cloudStatus || latestCloudStatus;
            if (cs) {
              latestCloudStatus = cs;
              renderCloudStatus(cs);
            }
            if (!syncRes?.ok && cs?.lastSyncError) {
              showCloudFeedback(
                t('settings.gen.checkFailedMsg', { err: cs.lastSyncError }),
                5000
              );
              return;
            }
            if (cs?.updateAvailable) {
              showCloudFeedback(
                t('settings.gen.canUpgradeSub', {
                  ver: cs.latestPluginVersion,
                  mode: 'GitHub',
                }),
                5500
              );
              return;
            }
            const curVer = cs?.currentPluginVersion || '1.5.0-th.2';
            showCloudFeedback(t('settings.gen.upToDateMsg', { ver: curVer }), 4500);
          } catch (err) {
            showCloudFeedback(err?.message || t('settings.gen.updateFailedMsg'), 5000);
          } finally {
            patchAttr(updatePluginBtn, 'disabled', false);
            renderCloudStatus(latestCloudStatus);
          }
        },
      },
      [createSvgIcon('arrow-down', { size: 12 }), updatePluginBtnText]
    );

    const cloudPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('bolt', { size: 13 }),
          updateTitleEl,
        ]),
        cloudStatusMsg,
      ]),
      h('div', { className: 'form-row' }, [updateModeLabelEl, autoUpdateSelect.el]),
      h('div', { className: 'dual-grid' }, [
        h('div', { className: 'matrix-cell' }, [
          pricingCellLabelEl,
          pricingCountVal,
          pricingSyncSub,
        ]),
        h('div', { className: 'matrix-cell' }, [versionCellLabelEl, versionVal, versionSub]),
      ]),
      h('div', { className: 'cloud-actions-row' }, [syncPricingBtn, updatePluginBtn]),
    ]);

    const rootEl = h('div', { className: 'settings-tab-stack' }, [appearancePanel, cloudPanel]);

    function renderSettings(settings) {
      if (!settings) return;
      latestSettings = settings;
      draftLanguage = normalizeI18nLanguage(settings.language);
      draftThemeAccent = normalizeClientThemeAccent(settings.themeAccent);
      draftFontScale = normalizeClientFontScale(settings.fontScale);
      draftPluginUpdateMode = normalizeClientUpdateMode(
        settings.pluginUpdateMode,
        settings.autoUpdatePlugin
      );

      languageSwitch.setProps({
        modelValue: draftLanguage,
        options: getLanguageOptions(),
      });
      themeColorPicker.refs.setValue(draftThemeAccent);
      fontScaleSwitch.setProps({
        modelValue: draftFontScale,
        options: getFontScaleOptions(),
      });
      autoUpdateSelect.setProps({
        modelValue: draftPluginUpdateMode,
        options: getUpdateModeOptions(),
      });
    }

    function renderCloudStatus(cs) {
      if (!cs) return;
      latestCloudStatus = cs;
      const srcLabel =
        cs.source === 'remote'
          ? t('settings.gen.srcRemote')
          : cs.source === 'local'
            ? t('settings.gen.srcLocal')
            : t('settings.gen.srcDefault');
      patchText(pricingCountVal, t('settings.gen.modelCount', { count: cs.modelCount || 0 }));
      patchText(
        pricingSyncSub,
        `${srcLabel} · ${formatCloudSyncTimeText(cs.lastSyncedAtMs, cs.catalogUpdatedAt)}`
      );

      const curVer = cs.currentPluginVersion || '1.5.0-th.2';
      const latVer = cs.latestPluginVersion || curVer;
      const modeTag = cs.installMode === 'git' ? 'Git' : 'Read-Only';
      patchText(versionVal, `v${curVer}`);
      if (cs.updateAvailable && draftPluginUpdateMode !== 'off') {
        patchText(versionSub, t('settings.gen.canUpgradeSub', { ver: latVer, mode: modeTag }));
        patchClasses(versionSub, { 'accent-ok': true });
        patchText(updatePluginBtnText, t('settings.gen.upgradeToBtn', { ver: latVer }));
        patchClasses(updatePluginBtn, { 'btn-primary': true, 'btn-secondary': false });
      } else if (draftPluginUpdateMode === 'off') {
        patchText(versionSub, t('settings.gen.updateOffSub', { mode: modeTag }));
        patchClasses(versionSub, { 'accent-ok': false });
        patchText(
          updatePluginBtnText,
          cs.updateAvailable
            ? t('settings.gen.manualUpgradeBtn', { ver: latVer })
            : t('settings.gen.checkUpdateBtn')
        );
        patchClasses(updatePluginBtn, { 'btn-primary': false, 'btn-secondary': true });
      } else {
        patchText(versionSub, t('settings.gen.latestSub', { mode: modeTag }));
        patchClasses(versionSub, { 'accent-ok': false });
        patchText(updatePluginBtnText, t('settings.gen.checkUpdateBtn'));
        patchClasses(updatePluginBtn, { 'btn-primary': false, 'btn-secondary': true });
      }

      if (
        !cloudTimer &&
        (cs.lastUpdateError || (cs.lastUpdateResult?.ok === false && cs.lastUpdateResult?.message))
      ) {
        showCloudFeedback(cs.lastUpdateError || cs.lastUpdateResult.message, 5500);
      }
    }

    function refreshLabels() {
      patchText(appearanceTitleEl, t('settings.gen.appearanceTitle'));
      patchText(langLabelEl, t('settings.gen.language'));
      patchText(accentLabelEl, t('settings.gen.themeAccent'));
      patchText(fontLabelEl, t('settings.gen.fontScale'));
      patchText(fontHintEl, t('settings.gen.fontHint'));
      patchText(updateTitleEl, t('settings.gen.updateTitle'));
      patchText(updateModeLabelEl, t('settings.gen.updateMode'));
      patchText(pricingCellLabelEl, t('settings.gen.pricingLabel'));
      patchText(versionCellLabelEl, t('settings.gen.versionLabel'));
      if (!syncPricingBtn.hasAttribute('disabled')) {
        patchText(syncPricingBtnText, t('settings.gen.syncBtn'));
      }
      languageSwitch.setProps({
        modelValue: draftLanguage,
        options: getLanguageOptions(),
      });
      themeColorPicker.refs.refreshLabels();
      fontScaleSwitch.setProps({
        modelValue: draftFontScale,
        options: getFontScaleOptions(),
      });
      autoUpdateSelect.setProps({
        modelValue: draftPluginUpdateMode,
        options: getUpdateModeOptions(),
      });
      if (latestCloudStatus) {
        renderCloudStatus(latestCloudStatus);
      } else {
        patchText(pricingSyncSub, t('quota.loading'));
      }
    }

    onCleanup(() => {
      if (appearanceTimer) clearTimeout(appearanceTimer);
      if (cloudTimer) clearTimeout(cloudTimer);
      languageSwitch.destroy();
      themeColorPicker.destroy();
      fontScaleSwitch.destroy();
      autoUpdateSelect.destroy();
    });

    return {
      el: rootEl,
      refs: {
        languageSwitch,
        themeColorPicker,
        fontScaleSwitch,
        autoUpdateSelect,
        syncPricingBtn,
        updatePluginBtn,
        renderSettings,
        renderCloudStatus,
        refreshLabels,
      },
    };
  },
});

// --- src/views/settings/SettingsStructureTab.js ---
/**
 * @fileoverview Preferences Tab 2: `SettingsStructureTab.js` (" ").
 * Organizes the 4 structure settings panes under a dedicated 3rd-level menu bar,
 * renders live previews powered by the decoupled real UI components (`CapsuleBarWidget`,
 * `createDynamicWidgetHost` in `hover` / `overview` modes, and `StepTableWidget`)
 * with simulated telemetry, and supports smooth mouse drag-and-drop reordering.
 */


const STRUCTURE_THIRD_TABS = Object.freeze([
  { key: 'mount', icon: 'dock', labelKey: 'settings.str.tabMount' },
  { key: 'hover', icon: 'layers', labelKey: 'settings.str.tabHover' },
  { key: 'overview', icon: 'pulse', labelKey: 'settings.str.tabOverview' },
  { key: 'steps', icon: 'table', labelKey: 'settings.str.tabSteps' },
]);

function normalizeStructureTabKey(raw) {
  const k = String(raw || '').trim();
  return k === 'hover' || k === 'overview' || k === 'steps' ? k : 'mount';
}

function getMountModeOptions() {
  return [
    { value: 'dual', label: t('settings.str.mountDual') },
    { value: 'composer', label: t('settings.str.mountComposer') },
    { value: 'sidebar', label: t('settings.str.mountSidebar') },
  ];
}

function getMultiToggleOptions() {
  return [
    { value: 'show', label: t('settings.str.show') },
    { value: 'hide', label: t('settings.str.hide') },
  ];
}

function getEnableToggleOptions() {
  return [
    { value: 'on', label: t('settings.str.on') },
    { value: 'off', label: t('settings.str.off') },
  ];
}

function getQuotaDisplayModeOptions() {
  return [
    { value: 'left', label: t('settings.str.quotaModeLeft') },
    { value: 'used', label: t('settings.str.quotaModeUsed') },
  ];
}

function getPopoverWidthModeOptions() {
  return [
    { value: 'auto', label: t('settings.str.popoverWidthAuto') },
    { value: 'custom', label: t('settings.str.popoverWidthCustom') },
  ];
}

function isSameList(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

const SettingsStructureTab = defineComponent({
  name: 'SettingsStructureTab',
  setup({ props, onCleanup }) {
    let activeThirdTab = normalizeStructureTabKey(uiStore.getState().settingsStructureTab);
    let draftWindowMountMode = 'composer';
    let draftMoveComposerPermLeft = true;
    let draftPopoverWidthMode = 'auto';
    let draftPopoverWidth = DEFAULT_CLIENT_POPOVER_WIDTH;
    let draftShowTopbarMulti = false;
    let draftQuotaDisplayMode = 'left';
    let draftTopbarSlots = [...DEFAULT_CLIENT_TOPBAR_SLOTS];
    let draftHoverModules = [...DEFAULT_CLIENT_HOVER_MODULES];
    let draftOverviewModules = [...DEFAULT_CLIENT_OVERVIEW_MODULES];
    let draftOverviewMetrics = [...DEFAULT_CLIENT_OVERVIEW_METRICS];
    let draftShowStepTurnRail = true;
    let draftShowStepAgentBadge = true;
    let draftShowStepSpeedColor = true;
    let draftStepTokenComboFormat = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT;
    let rawStepTokenComboText = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT;
    let draftStepColumns = [...DEFAULT_CLIENT_STEP_COLUMNS];
    let latestSettings = null;

    function isStructureVisible() {
      const st = uiStore.getState();
      return getVisibleMonitorView(st) === 'settings' && st.settingsSubTab === 'structure';
    }

    function buildDraftTelemetry() {
      return buildStructurePreviewTelemetry(latestSettings, {
        windowMountMode: draftWindowMountMode,
        enableWindowOverlay: draftWindowMountMode !== 'sidebar',
        popoverWidthMode: draftPopoverWidthMode,
        popoverWidth: draftPopoverWidth,
        showTopbarMultiSession: draftShowTopbarMulti,
        quotaDisplayMode: draftQuotaDisplayMode,
        topbarCapsuleSlots: draftTopbarSlots,
        hoverModules: draftHoverModules,
        overviewModules: draftOverviewModules,
        overviewMetrics: draftOverviewMetrics,
        showStepTurnRail: draftShowStepTurnRail,
        showStepAgentBadge: draftShowStepAgentBadge,
        showStepSpeedColor: draftShowStepSpeedColor,
        stepTokenComboFormat: draftStepTokenComboFormat,
        stepTableColumns: draftStepColumns,
      });
    }

    async function persistStructurePatch(sectionComp, patchObj, successKey = 'settings.saved') {
      sectionComp.refs.showStatus(t('settings.saving'), 0);
      try {
        await saveSettingsPatch(patchObj);
        sectionComp.refs.showStatus(t(successKey), 1500);
      } catch {
        if (latestSettings) {
          renderSettings(latestSettings);
        }
        sectionComp.refs.showStatus(t('settings.saveFailed'), 2500);
      }
    }

    // --- 3rd-Level Navigation Bar ---
    const thirdNavBtnMap = new Map();
    const thirdNavBtns = STRUCTURE_THIRD_TABS.map((item) => {
      const labelEl = h('span', {
        className: 'structure-thirdnav-label',
        text: t(item.labelKey),
      });
      const btn = h(
        'button',
        {
          type: 'button',
          className: `structure-thirdnav-btn${item.key === activeThirdTab ? ' is-active' : ''}`,
          role: 'tab',
          'aria-selected': item.key === activeThirdTab ? 'true' : 'false',
          'data-structure-tab': item.key,
          onClick: () => {
            if (uiStore.getState().settingsStructureTab !== item.key) {
              uiStore.setState({ settingsStructureTab: item.key });
            } else {
              applyActiveThirdTab(item.key);
            }
          },
        },
        [createSvgIcon(item.icon, { size: 12 }), labelEl]
      );
      thirdNavBtnMap.set(item.key, { btn, labelEl, labelKey: item.labelKey });
      return btn;
    });

    const thirdNavBar = h(
      'div',
      {
        className: 'settings-thirdnav-bar',
        role: 'tablist',
        'aria-label': t('settings.str.thirdTabAria'),
      },
      thirdNavBtns
    );

    // --- Pane 1: (`mount`) ---
    const capsulePreviewWidget = CapsuleBarWidget({});
    const mountPreviewCanvas = h('div', { className: 'structure-preview-canvas' }, [
      capsulePreviewWidget.el,
    ]);

    const mountModeLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.mountMode'),
    });
    const composerPermLeftLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.composerPermLeftToggle'),
    });
    const popoverWidthLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.popoverWidthLabel'),
    });
    const popoverWidthHintEl = h('span', {
      className: 'settings-hint-text',
      text: t('settings.str.popoverWidthHint'),
    });
    const multiToggleLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.multiToggle'),
    });
    const quotaDisplayModeLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.quotaDisplayModeLabel'),
    });
    const capsuleSlotsLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.capsuleSlotsLabel'),
    });

    const windowMountSelect = CustomSelect({
      modelValue: draftWindowMountMode,
      icon: 'dock',
      options: getMountModeOptions(),
      onUpdateModelValue: (val) => {
        const nextMode = normalizeClientWindowMountMode(val);
        draftWindowMountMode = nextMode;
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          windowMountMode: nextMode,
          enableWindowOverlay: nextMode !== 'sidebar',
        });
      },
    });

    const popoverWidthStepper = CustomNumberInput({
      modelValue: draftPopoverWidth,
      min: MIN_CLIENT_POPOVER_WIDTH,
      max: MAX_CLIENT_POPOVER_WIDTH,
      step: 10,
      ariaLabel: t('settings.str.popoverWidthLabel'),
      onUpdateModelValue: (val) => {
        const nextWidth = normalizeClientPopoverWidth(val);
        draftPopoverWidth = nextWidth;
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          popoverWidthMode: draftPopoverWidthMode,
          popoverWidth: draftPopoverWidth,
        });
      },
    });

    const popoverWidthNumWrap = h(
      'span',
      { className: 'settings-number-wrap', hidden: draftPopoverWidthMode !== 'custom' },
      [popoverWidthStepper.el, h('span', { className: 'settings-number-unit', text: 'px' })]
    );

    const popoverWidthModeToggle = SegmentedControl({
      ariaLabel: t('settings.str.popoverWidthLabel'),
      modelValue: draftPopoverWidthMode,
      options: getPopoverWidthModeOptions(),
      onUpdateModelValue: (val) => {
        draftPopoverWidthMode = normalizeClientPopoverWidthMode(val);
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          popoverWidthMode: draftPopoverWidthMode,
          popoverWidth: draftPopoverWidth,
        });
      },
    });

    const multiSessionToggle = SegmentedControl({
      ariaLabel: t('settings.str.multiToggle'),
      modelValue: 'show',
      options: getMultiToggleOptions(),
      onUpdateModelValue: (val) => {
        draftShowTopbarMulti = val !== 'hide';
        syncMountSectionMeta();
        void persistStructurePatch(mountSection, {
          showTopbarMultiSession: draftShowTopbarMulti,
        });
      },
    });

    const composerPermLeftToggle = SegmentedControl({
      ariaLabel: t('settings.str.composerPermLeftToggle'),
      modelValue: 'off',
      options: getEnableToggleOptions(),
      onUpdateModelValue: (val) => {
        draftMoveComposerPermLeft = val !== 'off';
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          moveComposerPermissionLeft: draftMoveComposerPermLeft,
        });
      },
    });

    const composerPermLeftRow = h('div', { className: 'settings-inline-row' }, [
      composerPermLeftLabelEl,
      composerPermLeftToggle.el,
    ]);

    const quotaDisplayModeToggle = SegmentedControl({
      ariaLabel: t('settings.str.quotaDisplayModeLabel'),
      modelValue: draftQuotaDisplayMode,
      options: getQuotaDisplayModeOptions(),
      onUpdateModelValue: (val) => {
        draftQuotaDisplayMode = normalizeClientQuotaDisplayMode(val);
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          quotaDisplayMode: draftQuotaDisplayMode,
        });
      },
    });

    const topbarSlotsList = EditableSlotList({
      items: draftTopbarSlots,
      options: getCapsuleMetricOptions(),
      minItems: 1,
      maxItems: 2,
      addBtnTextFn: (count, max) => t('settings.str.addCapsuleSlot', { count, max }),
      onPreview: (previewItems) => {
        draftTopbarSlots = normalizeClientTopbarSlots(previewItems);
        refreshMountPreview();
      },
      onChange: (nextItems) => {
        draftTopbarSlots = normalizeClientTopbarSlots(nextItems);
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(mountSection, {
          topbarCapsuleSlots: draftTopbarSlots,
        });
      },
    });

    const mountSection = CollapsibleSection({
      collapsible: false,
      icon: 'dock',
      title: t('settings.str.mountSection'),
      badgeText: t('settings.str.mountBadge', { count: draftTopbarSlots.length }),
      onReset: () => {
        draftWindowMountMode = 'composer';
        draftMoveComposerPermLeft = true;
        draftPopoverWidthMode = 'auto';
        draftPopoverWidth = DEFAULT_CLIENT_POPOVER_WIDTH;
        popoverWidthStepper.setProps({ modelValue: DEFAULT_CLIENT_POPOVER_WIDTH });
        draftShowTopbarMulti = false;
        draftQuotaDisplayMode = 'left';
        draftTopbarSlots = [...DEFAULT_CLIENT_TOPBAR_SLOTS];
        syncMountSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(
          mountSection,
          {
            windowMountMode: 'composer',
            enableWindowOverlay: true,
            moveComposerPermissionLeft: true,
            popoverWidthMode: 'auto',
            popoverWidth: DEFAULT_CLIENT_POPOVER_WIDTH,
            showTopbarMultiSession: false,
            quotaDisplayMode: 'left',
            topbarCapsuleSlots: [...DEFAULT_CLIENT_TOPBAR_SLOTS],
          },
          'settings.resetDone'
        );
      },
      children: [
        mountPreviewCanvas,
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'form-row' }, [mountModeLabelEl, windowMountSelect.el]),
        composerPermLeftRow,
        h('div', { className: 'form-row' }, [
          h('div', { className: 'settings-inline-row' }, [
            popoverWidthLabelEl,
            h('div', { className: 'settings-inline-controls' }, [
              popoverWidthModeToggle.el,
              popoverWidthNumWrap,
            ]),
          ]),
          popoverWidthHintEl,
        ]),
        h('div', { className: 'settings-inline-row' }, [
          multiToggleLabelEl,
          multiSessionToggle.el,
        ]),
        h('div', { className: 'settings-inline-row' }, [
          quotaDisplayModeLabelEl,
          quotaDisplayModeToggle.el,
        ]),
        h('div', { className: 'form-row' }, [capsuleSlotsLabelEl, topbarSlotsList.el]),
      ],
    });

    function refreshMountPreview() {
      if (!isStructureVisible() || activeThirdTab !== 'mount') return;
      capsulePreviewWidget.refs.update({ data: buildDraftTelemetry() });
    }

    function syncMountSectionMeta() {
      windowMountSelect.setProps({
        modelValue: draftWindowMountMode,
        options: getMountModeOptions(),
      });
      composerPermLeftToggle.setProps({
        modelValue: draftMoveComposerPermLeft ? 'on' : 'off',
        options: getEnableToggleOptions(),
        ariaLabel: t('settings.str.composerPermLeftToggle'),
      });
      patchAttr(composerPermLeftRow, 'hidden', draftWindowMountMode !== 'composer');
      popoverWidthModeToggle.setProps({
        modelValue: draftPopoverWidthMode,
        options: getPopoverWidthModeOptions(),
      });
      patchAttr(popoverWidthNumWrap, 'hidden', draftPopoverWidthMode !== 'custom');
      if (document?.activeElement !== popoverWidthStepper.refs.textField) {
        popoverWidthStepper.setProps({
          modelValue: draftPopoverWidth,
          ariaLabel: t('settings.str.popoverWidthLabel'),
        });
      }
      multiSessionToggle.setProps({
        modelValue: draftShowTopbarMulti ? 'show' : 'hide',
        options: getMultiToggleOptions(),
      });
      quotaDisplayModeToggle.setProps({
        modelValue: draftQuotaDisplayMode,
        options: getQuotaDisplayModeOptions(),
        ariaLabel: t('settings.str.quotaDisplayModeLabel'),
      });
      topbarSlotsList.refs.setProps({
        items: draftTopbarSlots,
        options: getCapsuleMetricOptions(),
        addBtnTextFn: (count, max) => t('settings.str.addCapsuleSlot', { count, max }),
      });
      mountSection.refs.setBadge(
        t('settings.str.mountBadge', { count: draftTopbarSlots.length })
      );
      const isDefault =
        draftWindowMountMode === 'composer' &&
        draftMoveComposerPermLeft === true &&
        draftPopoverWidthMode === 'auto' &&
        draftPopoverWidth === DEFAULT_CLIENT_POPOVER_WIDTH &&
        draftShowTopbarMulti === false &&
        draftQuotaDisplayMode === 'left' &&
        isSameList(draftTopbarSlots, DEFAULT_CLIENT_TOPBAR_SLOTS);
      mountSection.refs.setResetDisabled(isDefault);
      refreshMountPreview();
    }

    // --- Pane 2: (`hover`) ---
    const hoverWidgetsContainerEl = h('div', { className: 'wm-hover-widgets' });
    const hoverPreviewTipEl = h('div', { className: 'wm-hover-tip is-preview' }, [
      hoverWidgetsContainerEl,
    ]);
    const hoverPreviewEmptyEl = h('div', {
      className: 'structure-preview-empty',
      hidden: true,
      text: t('settings.str.hoverEmptyHint'),
    });
    const hoverPreviewHost = createDynamicWidgetHost({
      containerEl: hoverWidgetsContainerEl,
      mode: 'hover',
      preview: true,
      isVisibleFn: () => isStructureVisible() && activeThirdTab === 'hover',
      initialModuleKeys: [],
    });
    const hoverPreviewCanvas = h('div', { className: 'structure-preview-canvas is-scaled' }, [
      hoverPreviewTipEl,
      hoverPreviewEmptyEl,
    ]);

    const hoverModulesLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.hoverModulesLabel'),
    });

    const hoverModulesList = EditableSlotList({
      items: draftHoverModules,
      options: getOverviewModuleOptions(),
      minItems: 0,
      maxItems: 5,
      emptyHintText: t('settings.str.hoverEmptyHint'),
      addBtnTextFn: (count, max) => t('settings.str.addHoverModule', { count, max }),
      onPreview: (previewItems) => {
        draftHoverModules = normalizeClientHoverModules(previewItems);
        refreshHoverPreview();
      },
      onChange: (nextItems) => {
        draftHoverModules = normalizeClientHoverModules(nextItems);
        syncHoverSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(hoverSection, {
          hoverModules: draftHoverModules,
        });
      },
    });

    const hoverSection = CollapsibleSection({
      collapsible: false,
      icon: 'layers',
      title: t('settings.str.hoverSection'),
      badgeText: t('settings.str.hoverBadgeCount', { count: draftHoverModules.length }),
      onReset: () => {
        draftHoverModules = [...DEFAULT_CLIENT_HOVER_MODULES];
        syncHoverSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(
          hoverSection,
          { hoverModules: [...DEFAULT_CLIENT_HOVER_MODULES] },
          'settings.resetDone'
        );
      },
      children: [
        hoverPreviewCanvas,
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'form-row' }, [hoverModulesLabelEl, hoverModulesList.el]),
      ],
    });

    function refreshHoverPreview() {
      if (!isStructureVisible() || activeThirdTab !== 'hover') return;
      const hasModules = draftHoverModules.length > 0;
      patchAttr(hoverPreviewTipEl, 'hidden', !hasModules);
      patchAttr(hoverPreviewEmptyEl, 'hidden', hasModules);
      patchText(hoverPreviewEmptyEl, t('settings.str.hoverEmptyHint'));
      hoverPreviewHost.update({
        moduleKeys: draftHoverModules,
        data: buildDraftTelemetry(),
      });
    }

    function syncHoverSectionMeta() {
      hoverModulesList.refs.setProps({
        items: draftHoverModules,
        options: getOverviewModuleOptions(),
        emptyHintText: t('settings.str.hoverEmptyHint'),
        addBtnTextFn: (count, max) => t('settings.str.addHoverModule', { count, max }),
      });
      hoverSection.refs.setBadge(
        draftHoverModules.length === 0
          ? t('settings.str.hoverBadgeOff')
          : t('settings.str.hoverBadgeCount', { count: draftHoverModules.length })
      );
      hoverSection.refs.setResetDisabled(
        isSameList(draftHoverModules, DEFAULT_CLIENT_HOVER_MODULES)
      );
      refreshHoverPreview();
    }

    // --- Pane 3: (`overview`) ---
    const overviewPreviewContainerEl = h('div', { className: 'overview-modules-host is-preview' });
    const overviewPreviewHost = createDynamicWidgetHost({
      containerEl: overviewPreviewContainerEl,
      mode: 'overview',
      preview: true,
      isVisibleFn: () => isStructureVisible() && activeThirdTab === 'overview',
      initialModuleKeys: [],
    });
    const overviewPreviewCanvas = h('div', { className: 'structure-preview-canvas is-scaled' }, [
      overviewPreviewContainerEl,
    ]);

    const overviewModulesLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.overviewModulesLabel'),
    });
    const overviewMetricsLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.overviewMetricsLabel'),
    });
    const overviewMetricsHintEl = h('span', {
      className: 'settings-hint-text',
      hidden: true,
      text: t('settings.str.overviewMetricsInactiveHint'),
    });

    const overviewModulesList = EditableSlotList({
      items: draftOverviewModules,
      options: getOverviewModuleOptions(),
      minItems: 1,
      maxItems: 5,
      addBtnTextFn: (count, max) => t('settings.str.addOverviewModule', { count, max }),
      onPreview: (previewItems) => {
        draftOverviewModules = normalizeClientOverviewModules(previewItems);
        patchAttr(overviewMetricsHintEl, 'hidden', draftOverviewModules.includes('metrics'));
        refreshOverviewPreview();
      },
      onChange: (nextItems) => {
        draftOverviewModules = normalizeClientOverviewModules(nextItems);
        syncOverviewSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(overviewSection, {
          overviewModules: draftOverviewModules,
        });
      },
    });

    const overviewMetricsList = EditableSlotList({
      items: draftOverviewMetrics,
      options: getOverviewMetricOptions(),
      minItems: 1,
      maxItems: 4,
      addBtnTextFn: (count, max) => t('settings.str.addOverviewMetric', { count, max }),
      onPreview: (previewItems) => {
        draftOverviewMetrics = normalizeClientOverviewMetrics(previewItems);
        refreshOverviewPreview();
      },
      onChange: (nextItems) => {
        draftOverviewMetrics = normalizeClientOverviewMetrics(nextItems);
        syncOverviewSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(overviewSection, {
          overviewMetrics: draftOverviewMetrics,
        });
      },
    });

    const overviewSection = CollapsibleSection({
      collapsible: false,
      icon: 'pulse',
      title: t('settings.str.overviewSection'),
      badgeText: t('settings.str.overviewBadge', {
        modCount: draftOverviewModules.length,
        metCount: draftOverviewMetrics.length,
      }),
      onReset: () => {
        draftOverviewModules = [...DEFAULT_CLIENT_OVERVIEW_MODULES];
        draftOverviewMetrics = [...DEFAULT_CLIENT_OVERVIEW_METRICS];
        syncOverviewSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(
          overviewSection,
          {
            overviewModules: [...DEFAULT_CLIENT_OVERVIEW_MODULES],
            overviewMetrics: [...DEFAULT_CLIENT_OVERVIEW_METRICS],
          },
          'settings.resetDone'
        );
      },
      children: [
        overviewPreviewCanvas,
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'form-row' }, [overviewModulesLabelEl, overviewModulesList.el]),
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'form-row' }, [
          overviewMetricsLabelEl,
          overviewMetricsHintEl,
          overviewMetricsList.el,
        ]),
      ],
    });

    function refreshOverviewPreview() {
      if (!isStructureVisible() || activeThirdTab !== 'overview') return;
      overviewPreviewHost.update({
        moduleKeys: draftOverviewModules,
        data: buildDraftTelemetry(),
      });
    }

    function syncOverviewSectionMeta() {
      overviewModulesList.refs.setProps({
        items: draftOverviewModules,
        options: getOverviewModuleOptions(),
        addBtnTextFn: (count, max) => t('settings.str.addOverviewModule', { count, max }),
      });
      overviewMetricsList.refs.setProps({
        items: draftOverviewMetrics,
        options: getOverviewMetricOptions(),
        addBtnTextFn: (count, max) => t('settings.str.addOverviewMetric', { count, max }),
      });
      const metricsModuleActive = draftOverviewModules.includes('metrics');
      patchAttr(overviewMetricsHintEl, 'hidden', metricsModuleActive);
      overviewSection.refs.setBadge(
        t('settings.str.overviewBadge', {
          modCount: draftOverviewModules.length,
          metCount: draftOverviewMetrics.length,
        })
      );
      const isDefault =
        isSameList(draftOverviewModules, DEFAULT_CLIENT_OVERVIEW_MODULES) &&
        isSameList(draftOverviewMetrics, DEFAULT_CLIENT_OVERVIEW_METRICS);
      overviewSection.refs.setResetDisabled(isDefault);
      refreshOverviewPreview();
    }

    // --- Pane 4: (`steps`) ---
    const stepTablePreview = StepTableWidget({
      standalone: true,
      interactiveBadges: false,
    });
    const stepsPreviewCanvas = h('div', { className: 'structure-preview-canvas' }, [
      stepTablePreview.el,
    ]);

    const stepTurnRailLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.stepTurnRailToggle'),
    });
    const stepAgentBadgeLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.stepAgentBadgeToggle'),
    });
    const stepSpeedColorLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.stepSpeedColorToggle'),
    });
    const stepTokenComboLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.stepTokenComboLabel'),
    });
    const stepTokenComboHintEl = h('span', {
      className: 'settings-hint-text',
      text: t('settings.str.stepTokenComboHint'),
    });
    const stepColsLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.str.stepsColsLabel'),
    });

    const stepTurnRailToggle = SegmentedControl({
      ariaLabel: t('settings.str.stepTurnRailToggle'),
      modelValue: 'hide',
      options: getMultiToggleOptions(),
      onUpdateModelValue: (val) => {
        draftShowStepTurnRail = val !== 'hide';
        syncStepsSectionMeta();
        void persistStructurePatch(stepsSection, {
          showStepTurnRail: draftShowStepTurnRail,
        });
      },
    });

    const stepAgentBadgeToggle = SegmentedControl({
      ariaLabel: t('settings.str.stepAgentBadgeToggle'),
      modelValue: 'show',
      options: getMultiToggleOptions(),
      onUpdateModelValue: (val) => {
        draftShowStepAgentBadge = val !== 'hide';
        syncStepsSectionMeta();
        void persistStructurePatch(stepsSection, {
          showStepAgentBadge: draftShowStepAgentBadge,
        });
      },
    });

    const stepSpeedColorToggle = SegmentedControl({
      ariaLabel: t('settings.str.stepSpeedColorToggle'),
      modelValue: 'off',
      options: getEnableToggleOptions(),
      onUpdateModelValue: (val) => {
        draftShowStepSpeedColor = val !== 'off';
        syncStepsSectionMeta();
        void persistStructurePatch(stepsSection, {
          showStepSpeedColor: draftShowStepSpeedColor,
        });
      },
    });

    function commitStepTokenComboInput() {
      const rawTrimmed = String(stepTokenComboInput.value || '').trim();
      const normFmt = normalizeClientStepTokenComboFormat(rawTrimmed);
      rawStepTokenComboText = normFmt;
      draftStepTokenComboFormat = normFmt;
      stepTokenComboInput.value = normFmt;
      if (rawTrimmed && !draftStepColumns.includes('tokens_custom')) {
        const comboIdx = draftStepColumns.findIndex(
          (k) => k === 'tokens_combo' || k === 'tokens_io_cache'
        );
        if (comboIdx >= 0) {
          const nextCols = [...draftStepColumns];
          nextCols[comboIdx] = 'tokens_custom';
          draftStepColumns = normalizeClientStepColumns(nextCols);
        } else {
          draftStepColumns = normalizeClientStepColumns([...draftStepColumns, 'tokens_custom']);
        }
      }
      syncStepsSectionMeta();
      props.onLayoutChange?.();
      void persistStructurePatch(stepsSection, {
        stepTokenComboFormat: draftStepTokenComboFormat,
        stepTableColumns: draftStepColumns,
      });
    }

    const stepTokenComboInput = h('input', {
      type: 'text',
      className: 'settings-text-input',
      spellcheck: 'false',
      value: rawStepTokenComboText,
      placeholder: t('settings.str.stepTokenComboPlaceholder'),
      'aria-label': t('settings.str.stepTokenComboLabel'),
      onInput: () => {
        rawStepTokenComboText = stepTokenComboInput.value;
        draftStepTokenComboFormat = normalizeClientStepTokenComboFormat(rawStepTokenComboText);
        stepColumnsList.refs.setProps({
          items: draftStepColumns,
          options: getStepColumnOptions(draftStepTokenComboFormat),
          addBtnTextFn: (count, max) => t('settings.str.addStepCol', { count, max }),
        });
        refreshStepsPreview();
      },
      onChange: () => {
        commitStepTokenComboInput();
      },
      onKeydown: (e) => {
        if (e?.key === 'Enter') {
          e.preventDefault();
          stepTokenComboInput.blur();
        }
      },
    });

    const stepColumnsList = EditableSlotList({
      items: draftStepColumns,
      options: getStepColumnOptions(draftStepTokenComboFormat),
      minItems: 2,
      maxItems: 15,
      addBtnTextFn: (count, max) => t('settings.str.addStepCol', { count, max }),
      onPreview: (previewItems) => {
        draftStepColumns = normalizeClientStepColumns(previewItems);
        refreshStepsPreview();
      },
      onChange: (nextItems) => {
        draftStepColumns = normalizeClientStepColumns(nextItems);
        syncStepsSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(stepsSection, {
          stepTableColumns: draftStepColumns,
        });
      },
    });

    const stepsSection = CollapsibleSection({
      collapsible: false,
      icon: 'table',
      title: t('settings.str.stepsSection'),
      badgeText: t('settings.str.stepsBadge', { count: draftStepColumns.length }),
      onReset: () => {
        draftShowStepTurnRail = true;
        draftShowStepAgentBadge = true;
        draftShowStepSpeedColor = true;
        draftStepTokenComboFormat = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT;
        rawStepTokenComboText = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT;
        stepTokenComboInput.value = DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT;
        draftStepColumns = [...DEFAULT_CLIENT_STEP_COLUMNS];
        syncStepsSectionMeta();
        props.onLayoutChange?.();
        void persistStructurePatch(
          stepsSection,
          {
            showStepTurnRail: true,
            showStepAgentBadge: true,
            showStepSpeedColor: true,
            stepTokenComboFormat: DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT,
            stepTableColumns: [...DEFAULT_CLIENT_STEP_COLUMNS],
          },
          'settings.resetDone'
        );
      },
      children: [
        stepsPreviewCanvas,
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'settings-inline-row' }, [
          stepTurnRailLabelEl,
          stepTurnRailToggle.el,
        ]),
        h('div', { className: 'settings-inline-row' }, [
          stepAgentBadgeLabelEl,
          stepAgentBadgeToggle.el,
        ]),
        h('div', { className: 'settings-inline-row' }, [
          stepSpeedColorLabelEl,
          stepSpeedColorToggle.el,
        ]),
        h('div', { className: 'settings-divider' }),
        h('div', { className: 'form-row' }, [
          stepTokenComboLabelEl,
          stepTokenComboInput,
          stepTokenComboHintEl,
        ]),
        h('div', { className: 'form-row' }, [stepColsLabelEl, stepColumnsList.el]),
      ],
    });

    function refreshStepsPreview() {
      if (!isStructureVisible() || activeThirdTab !== 'steps') return;
      const mockData = buildDraftTelemetry();
      const mockSteps = mockData.activeConversation?.recentSteps || [];
      const previewCols =
        document?.activeElement === stepTokenComboInput &&
        String(rawStepTokenComboText || '').trim() &&
        !draftStepColumns.includes('tokens_custom')
          ? normalizeClientStepColumns(
              draftStepColumns.some((k) => k === 'tokens_combo' || k === 'tokens_io_cache')
                ? draftStepColumns.map((k) =>
                    k === 'tokens_combo' || k === 'tokens_io_cache' ? 'tokens_custom' : k
                  )
                : [...draftStepColumns, 'tokens_custom']
            )
          : draftStepColumns;
      stepTablePreview.refs.renderStepTable(
        mockSteps,
        'mock-preview-conv',
        previewCols,
        getEffectiveLocale(),
        {
          effectiveScopes: ['all'],
          hasSubagents: true,
          isMergedMultiAgents: true,
          showStepTurnRail: draftShowStepTurnRail,
          showStepAgentBadge: draftShowStepAgentBadge,
          showStepSpeedColor: draftShowStepSpeedColor,
          stepTokenComboFormat: draftStepTokenComboFormat,
          displaySettings: mockData.settings,
        }
      );
    }

    function syncStepsSectionMeta() {
      stepTurnRailToggle.setProps({
        modelValue: draftShowStepTurnRail ? 'show' : 'hide',
        options: getMultiToggleOptions(),
      });
      stepAgentBadgeToggle.setProps({
        modelValue: draftShowStepAgentBadge ? 'show' : 'hide',
        options: getMultiToggleOptions(),
      });
      stepSpeedColorToggle.setProps({
        modelValue: draftShowStepSpeedColor ? 'on' : 'off',
        options: getEnableToggleOptions(),
      });
      if (document?.activeElement !== stepTokenComboInput) {
        stepTokenComboInput.value = rawStepTokenComboText;
      }
      stepColumnsList.refs.setProps({
        items: draftStepColumns,
        options: getStepColumnOptions(draftStepTokenComboFormat),
        addBtnTextFn: (count, max) => t('settings.str.addStepCol', { count, max }),
      });
      stepsSection.refs.setBadge(t('settings.str.stepsBadge', { count: draftStepColumns.length }));
      const isDefault =
        draftShowStepTurnRail === true &&
        draftShowStepAgentBadge === true &&
        draftShowStepSpeedColor === true &&
        draftStepTokenComboFormat === DEFAULT_CLIENT_STEP_TOKEN_COMBO_FORMAT &&
        isSameList(draftStepColumns, DEFAULT_CLIENT_STEP_COLUMNS);
      stepsSection.refs.setResetDisabled(isDefault);
      refreshStepsPreview();
    }

    function syncPreviewTickers() {
      const visible = isStructureVisible();
      if (visible && activeThirdTab === 'hover') {
        hoverPreviewHost.resumeTickers();
      } else {
        hoverPreviewHost.pauseTickers();
      }
      if (visible && activeThirdTab === 'overview') {
        overviewPreviewHost.resumeTickers();
      } else {
        overviewPreviewHost.pauseTickers();
      }
      if (!visible || activeThirdTab !== 'steps') {
        stepTablePreview.refs.hideTurnTip();
      }
    }

    function refreshActivePreview() {
      if (!isStructureVisible()) return;
      if (activeThirdTab === 'mount') refreshMountPreview();
      else if (activeThirdTab === 'hover') refreshHoverPreview();
      else if (activeThirdTab === 'overview') refreshOverviewPreview();
      else if (activeThirdTab === 'steps') refreshStepsPreview();
    }

    function applyActiveThirdTab(nextRawTab) {
      const nextTab = normalizeStructureTabKey(nextRawTab);
      activeThirdTab = nextTab;
      for (const [key, entry] of thirdNavBtnMap.entries()) {
        const isActive = key === nextTab;
        patchClasses(entry.btn, { 'is-active': isActive });
        patchAttr(entry.btn, 'aria-selected', isActive ? 'true' : 'false');
      }
      patchAttr(mountSection.el, 'hidden', nextTab !== 'mount');
      patchAttr(hoverSection.el, 'hidden', nextTab !== 'hover');
      patchAttr(overviewSection.el, 'hidden', nextTab !== 'overview');
      patchAttr(stepsSection.el, 'hidden', nextTab !== 'steps');
      refreshActivePreview();
      syncPreviewTickers();
      props.onLayoutChange?.();
    }

    const rootEl = h('div', { className: 'settings-tab-stack' }, [
      mountSection.el,
      hoverSection.el,
      overviewSection.el,
      stepsSection.el,
    ]);

    function renderSettings(settings) {
      if (!settings) return;
      latestSettings = settings;
      draftWindowMountMode = normalizeClientWindowMountMode(
        settings.windowMountMode,
        settings.enableWindowOverlay
      );
      draftMoveComposerPermLeft = settings.moveComposerPermissionLeft === true;
      draftPopoverWidthMode = normalizeClientPopoverWidthMode(settings.popoverWidthMode);
      draftPopoverWidth = normalizeClientPopoverWidth(settings.popoverWidth);
      draftShowTopbarMulti = settings.showTopbarMultiSession !== false;
      draftQuotaDisplayMode = normalizeClientQuotaDisplayMode(settings.quotaDisplayMode);
      draftTopbarSlots = normalizeClientTopbarSlots(settings.topbarCapsuleSlots);
      draftHoverModules = normalizeClientHoverModules(settings.hoverModules);
      draftOverviewModules = normalizeClientOverviewModules(settings.overviewModules);
      draftOverviewMetrics = normalizeClientOverviewMetrics(settings.overviewMetrics);
      draftShowStepTurnRail = settings.showStepTurnRail === true;
      draftShowStepAgentBadge = settings.showStepAgentBadge !== false;
      draftShowStepSpeedColor = settings.showStepSpeedColor === true;
      draftStepTokenComboFormat = normalizeClientStepTokenComboFormat(
        settings.stepTokenComboFormat
      );
      rawStepTokenComboText = draftStepTokenComboFormat;
      draftStepColumns = normalizeClientStepColumns(settings.stepTableColumns);

      syncMountSectionMeta();
      syncHoverSectionMeta();
      syncOverviewSectionMeta();
      syncStepsSectionMeta();
    }

    function refreshLabels() {
      patchAttr(thirdNavBar, 'aria-label', t('settings.str.thirdTabAria'));
      for (const entry of thirdNavBtnMap.values()) {
        patchText(entry.labelEl, t(entry.labelKey));
      }

      mountSection.refs.setTitle(t('settings.str.mountSection'));
      mountSection.refs.setResetLabel(t('settings.resetBtn'));
      patchText(mountModeLabelEl, t('settings.str.mountMode'));
      patchText(composerPermLeftLabelEl, t('settings.str.composerPermLeftToggle'));
      composerPermLeftToggle.setProps({ ariaLabel: t('settings.str.composerPermLeftToggle') });
      patchText(popoverWidthLabelEl, t('settings.str.popoverWidthLabel'));
      patchText(popoverWidthHintEl, t('settings.str.popoverWidthHint'));
      popoverWidthStepper.setProps({ ariaLabel: t('settings.str.popoverWidthLabel') });
      patchText(multiToggleLabelEl, t('settings.str.multiToggle'));
      patchText(quotaDisplayModeLabelEl, t('settings.str.quotaDisplayModeLabel'));
      patchText(capsuleSlotsLabelEl, t('settings.str.capsuleSlotsLabel'));

      hoverSection.refs.setTitle(t('settings.str.hoverSection'));
      hoverSection.refs.setResetLabel(t('settings.resetBtn'));
      patchText(hoverModulesLabelEl, t('settings.str.hoverModulesLabel'));

      overviewSection.refs.setTitle(t('settings.str.overviewSection'));
      overviewSection.refs.setResetLabel(t('settings.resetBtn'));
      patchText(overviewModulesLabelEl, t('settings.str.overviewModulesLabel'));
      patchText(overviewMetricsLabelEl, t('settings.str.overviewMetricsLabel'));
      patchText(overviewMetricsHintEl, t('settings.str.overviewMetricsInactiveHint'));

      stepsSection.refs.setTitle(t('settings.str.stepsSection'));
      stepsSection.refs.setResetLabel(t('settings.resetBtn'));
      patchText(stepTurnRailLabelEl, t('settings.str.stepTurnRailToggle'));
      patchText(stepAgentBadgeLabelEl, t('settings.str.stepAgentBadgeToggle'));
      patchText(stepSpeedColorLabelEl, t('settings.str.stepSpeedColorToggle'));
      patchText(stepTokenComboLabelEl, t('settings.str.stepTokenComboLabel'));
      patchText(stepTokenComboHintEl, t('settings.str.stepTokenComboHint'));
      patchAttr(stepTokenComboInput, 'placeholder', t('settings.str.stepTokenComboPlaceholder'));
      patchAttr(stepTokenComboInput, 'aria-label', t('settings.str.stepTokenComboLabel'));
      patchText(stepColsLabelEl, t('settings.str.stepsColsLabel'));

      syncMountSectionMeta();
      syncHoverSectionMeta();
      syncOverviewSectionMeta();
      syncStepsSectionMeta();
    }

    let wasStructureVisible = isStructureVisible();
    const unsubUi = uiStore.subscribe(
      (st) => ({
        activeView: getVisibleMonitorView(st),
        settingsSubTab: st.settingsSubTab,
        settingsStructureTab: st.settingsStructureTab,
      }),
      (slice) => {
        const nowVisible =
          slice.activeView === 'settings' && slice.settingsSubTab === 'structure';
        const enteredStructure = nowVisible && !wasStructureVisible;
        wasStructureVisible = nowVisible;
        if (normalizeStructureTabKey(slice.settingsStructureTab) !== activeThirdTab) {
          applyActiveThirdTab(slice.settingsStructureTab);
        } else {
          if (enteredStructure) {
            refreshActivePreview();
          }
          syncPreviewTickers();
        }
      }
    );

    syncMountSectionMeta();
    syncHoverSectionMeta();
    syncOverviewSectionMeta();
    syncStepsSectionMeta();
    applyActiveThirdTab(activeThirdTab);

    onCleanup(() => {
      unsubUi();
      capsulePreviewWidget.destroy();
      hoverPreviewHost.destroy();
      overviewPreviewHost.destroy();
      stepTablePreview.destroy();
      windowMountSelect.destroy();
      popoverWidthStepper.destroy();
      popoverWidthModeToggle.destroy();
      multiSessionToggle.destroy();
      quotaDisplayModeToggle.destroy();
      topbarSlotsList.destroy();
      hoverModulesList.destroy();
      overviewModulesList.destroy();
      overviewMetricsList.destroy();
      stepTurnRailToggle.destroy();
      stepAgentBadgeToggle.destroy();
      stepSpeedColorToggle.destroy();
      stepColumnsList.destroy();
      mountSection.destroy();
      hoverSection.destroy();
      overviewSection.destroy();
      stepsSection.destroy();
    });

    return {
      el: rootEl,
      refs: {
        thirdNavBar,
        capsulePreviewWidget,
        hoverPreviewHost,
        overviewPreviewHost,
        stepTablePreview,
        windowMountSelect,
        multiSessionToggle,
        topbarSlotsList,
        hoverModulesList,
        overviewModulesList,
        overviewMetricsList,
        stepTurnRailToggle,
        stepAgentBadgeToggle,
        stepSpeedColorToggle,
        stepColumnsList,
        mountSection,
        hoverSection,
        overviewSection,
        stepsSection,
        renderSettings,
        refreshLabels,
      },
    };
  },
});

// --- src/views/settings/SettingsOtherTab.js ---
/**
 * @fileoverview Preferences Tab 3: `SettingsOtherTab.js` (" ").
 * Houses Model Identifier Formatting, Per-Model Context Windows,
 * Local Trajectory Cache Rebuild, and Two-Step Factory Preference Reset.
 */


function getStepModelDisplayOptions() {
  return [
    { value: 'short', label: t('settings.oth.modelShort') },
    { value: 'upstream', label: t('settings.oth.modelUpstream') },
    { value: 'upstream_compact', label: t('settings.oth.modelUpstreamCompact') },
  ];
}

function getOrchestratorIdDisplayOptions() {
  return [
    { value: 'compact', label: t('settings.oth.orchCompact') },
    { value: 'full', label: t('settings.oth.orchFull') },
  ];
}

const SettingsOtherTab = defineComponent({
  name: 'SettingsOtherTab',
  setup({ onCleanup, getProps }) {
    let draftModelDisplayMode = 'short';
    let draftOrchestratorIdMode = 'compact';
    let draftContextRiskAccepted = false;
    let acceptingContextRisk = false;
    let latestSettings = null;
    let contextWindowModels = [];
    let discoveredModels = [];
    let contextModelId = '';
    let savingContextWindow = false;
    let contextFeedback = '';
    let modelTimer = null;
    let customPriceTimer = null;
    let maintTimer = null;
    let resetConfirmTimer = null;
    let resetConfirmArmed = false;
    let isRebuilding = false;
    let isResetting = false;

    const modelStatusText = h('span', {
      className: 'text-muted',
      style: 'font-size: var(--fs-md);',
      text: '',
    });
    const maintStatusText = h('span', {
      className: 'text-muted',
      style: 'font-size: var(--fs-md);',
      text: '',
    });

    function showModelFeedback(text, autoClearMs = 1500) {
      if (modelTimer) {
        clearTimeout(modelTimer);
        modelTimer = null;
      }
      patchText(modelStatusText, text);
      if (text && autoClearMs > 0) {
        modelTimer = setTimeout(() => {
          modelTimer = null;
          patchText(modelStatusText, '');
        }, autoClearMs);
      }
    }

    function showMaintFeedback(text, autoClearMs = 2500) {
      if (maintTimer) {
        clearTimeout(maintTimer);
        maintTimer = null;
      }
      patchText(maintStatusText, text);
      if (text && autoClearMs > 0) {
        maintTimer = setTimeout(() => {
          maintTimer = null;
          patchText(maintStatusText, '');
        }, autoClearMs);
      }
    }

    // --- Card 1: ---
    const modelCardTitleEl = h('span', { text: t('settings.oth.modelTitle') });
    const modelFormatLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.oth.modelFormat'),
    });
    const orchFormatLabelEl = h('span', {
      className: 'form-label',
      text: t('settings.oth.orchFormat'),
    });

    const stepModelSelect = CustomSelect({
      modelValue: 'short',
      icon: 'table',
      options: getStepModelDisplayOptions(),
      onUpdateModelValue: async (val) => {
        const nextMode = normalizeClientModelDisplayMode(val);
        draftModelDisplayMode = nextMode;
        stepModelSelect.setValue(nextMode);
        showModelFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({
            modelDisplayMode: nextMode,
            showUpstreamModel: nextMode !== 'short',
          });
          showModelFeedback(t('settings.saved'), 1500);
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          showModelFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const orchestratorIdSelect = CustomSelect({
      modelValue: 'compact',
      icon: 'layers',
      options: getOrchestratorIdDisplayOptions(),
      onUpdateModelValue: async (val) => {
        const nextMode = normalizeClientOrchestratorIdMode(val);
        draftOrchestratorIdMode = nextMode;
        orchestratorIdSelect.setValue(nextMode);
        showModelFeedback(t('settings.saving'), 0);
        try {
          await saveSettingsPatch({ orchestratorIdMode: nextMode });
          showModelFeedback(t('settings.saved'), 1500);
        } catch {
          if (latestSettings) renderSettings(latestSettings);
          showModelFeedback(t('settings.saveFailed'), 2500);
        }
      },
    });

    const modelPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('sliders', { size: 13 }),
          modelCardTitleEl,
        ]),
        modelStatusText,
      ]),
      h('div', { className: 'form-row' }, [modelFormatLabelEl, stepModelSelect.el]),
      h('div', { className: 'form-row' }, [orchFormatLabelEl, orchestratorIdSelect.el]),
    ]);

    // --- Card 2: ---
    const baselineTitleEl = h('span', { text: t('settings.oth.baselineTitle') });
    const ctxModelLabel = h('span', { className: 'form-label' });
    const ctxWindowLabel = h('span', { className: 'form-label' });
    const ctxHint = h('span', { className: 'settings-hint-text' });
    const ctxStatus = h('span', { className: 'text-muted', role: 'status' });
    const ctxModelSelect = CustomSelect({
      className: 'settings-context-model',
      options: [],
      onUpdateModelValue: (id) => {
        if (!draftContextRiskAccepted || savingContextWindow) return;
        contextModelId = id;
        contextFeedback = '';
        renderContextWindows();
      },
    });
    const ctxWindowSelect = CustomSelect({
      options: [],
      onUpdateModelValue: async (value) => {
        if (!draftContextRiskAccepted || savingContextWindow || !contextModelId) return;
        savingContextWindow = true;
        contextFeedback = 'settings.saving';
        renderContextWindows();
        try {
          const modelContextWindows = await saveModelContextWindow(contextModelId, value || null);
          latestSettings = { ...latestSettings, modelContextWindows };
          contextFeedback = 'settings.saved';
        } catch {
          contextFeedback = 'settings.saveFailed';
        } finally {
          savingContextWindow = false;
          renderContextWindows();
        }
      },
    });
    const ctxModelRow = h('div', { className: 'form-row' }, [ctxModelLabel, ctxModelSelect.el]);
    const ctxWindowRow = h('div', { className: 'form-row' }, [ctxWindowLabel, ctxWindowSelect.el]);
    const ctxControlsBody = h('div', { className: 'ctx-controls-body is-locked' }, [
      ctxModelRow,
      ctxWindowRow,
      h('div', { className: 'form-row' }, [ctxHint]),
    ]);

    const ctxRiskTitleEl = h('strong', {
      className: 'ctx-risk-title',
      text: t('settings.oth.ctxRiskTitle'),
    });
    const ctxRiskBodyEl = h('p', {
      className: 'ctx-risk-desc',
      text: t('settings.oth.ctxRiskBody'),
    });
    const ctxRiskAcceptBtnText = h('span', { text: t('settings.oth.ctxRiskAcceptBtn') });
    const ctxRiskAcceptBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary btn-danger-confirm ctx-risk-accept-btn',
        onClick: async () => {
          if (acceptingContextRisk || draftContextRiskAccepted) return;
          acceptingContextRisk = true;
          draftContextRiskAccepted = true;
          latestSettings = { ...(latestSettings || {}), contextWindowRiskAccepted: true };
          contextFeedback = 'settings.saving';
          renderContextWindows();
          try {
            await saveSettingsPatch({ contextWindowRiskAccepted: true });
            contextFeedback = 'settings.saved';
          } catch {
            draftContextRiskAccepted = false;
            latestSettings = { ...(latestSettings || {}), contextWindowRiskAccepted: false };
            contextFeedback = 'settings.saveFailed';
          } finally {
            acceptingContextRisk = false;
            renderContextWindows();
          }
        },
      },
      [createSvgIcon('warning', { size: 12 }), ctxRiskAcceptBtnText]
    );
    const ctxRiskMask = h(
      'div',
      {
        className: 'ctx-risk-mask',
        role: 'region',
        'aria-label': t('settings.oth.ctxRiskTitle'),
      },
      [
        h('div', { className: 'ctx-risk-head' }, [
          createSvgIcon('warning', { size: 14, className: 'ctx-risk-icon' }),
          ctxRiskTitleEl,
        ]),
        ctxRiskBodyEl,
        ctxRiskAcceptBtn,
      ]
    );
    const ctxRiskStage = h('div', { className: 'ctx-risk-stage' }, [ctxControlsBody, ctxRiskMask]);

    function renderContextWindows() {
      const unlocked = Boolean(draftContextRiskAccepted);
      if (!unlocked) {
        ctxModelSelect.close();
        ctxWindowSelect.close();
      }
      patchClasses(ctxControlsBody, { 'is-locked': !unlocked });
      patchAttr(ctxControlsBody, 'inert', !unlocked);
      patchAttr(ctxControlsBody, 'aria-hidden', unlocked ? null : 'true');
      patchAttr(ctxRiskMask, 'hidden', unlocked);
      patchAttr(ctxRiskMask, 'aria-label', t('settings.oth.ctxRiskTitle'));
      patchText(ctxRiskTitleEl, t('settings.oth.ctxRiskTitle'));
      patchText(ctxRiskBodyEl, t('settings.oth.ctxRiskBody'));
      patchText(ctxRiskAcceptBtnText, t('settings.oth.ctxRiskAcceptBtn'));
      patchAttr(ctxRiskAcceptBtn, 'disabled', acceptingContextRisk);

      const saved = latestSettings?.modelContextWindows || {};
      const models = new Map(contextWindowModels.map((model) => [model.id, model]));
      const knownIds = new Set(contextWindowModels.flatMap(({ id, members = [] }) => [id, ...members]));
      for (const id of Object.keys(saved)) {
        if (!knownIds.has(id)) models.set(id, { id, label: id.replace(/^model:/, ''), options: [] });
      }
      if (!models.has(contextModelId)) contextModelId = '';
      const mixed = '\u0000mixed';
      const getSelection = ({ id, members = [] }) => {
        const legacy = new Set(members.map((member) => saved[member]).filter(Boolean));
        return saved[id] || (legacy.size > 1 ? mixed : legacy.values().next().value) || '';
      };
      const formatLimit = (value) => /^\d+$/.test(value) ? t('settings.oth.ctxTokens', { count: Number(value).toLocaleString() }) : value;
      const isAvailable = (model, value) => model.options.some(({ name }) => name === value) ||
        (/^[1-9]\d*$/.test(value) && Number(value) <= model.capacity);
      const current = models.get(contextModelId);
      const options = current?.options || [];
      const selected = current ? getSelection(current) : '';
      const choices = [
        { value: '', label: t('settings.oth.ctxDefault') },
        ...options.map(({ name, expensive, tokens }) => ({
          value: name,
          label: tokens ? formatLimit(name) :
            (expensive ? t('settings.oth.ctxExpensive', { name }) : name),
        })),
      ];
      if (selected && !choices.some((item) => item.value === selected)) {
        let label = t('settings.oth.ctxMixed');
        if (selected !== mixed) {
          const name = formatLimit(selected);
          label = isAvailable(current, selected) ? name : t('settings.oth.ctxUnavailable', { name });
        }
        choices.push({ value: selected, label, disabled: true });
      }
      ctxModelSelect.setProps({
        modelValue: contextModelId,
        options: [
          { value: '', label: t('settings.oth.ctxChooseModel') },
          ...[...models.values()].map((model) => {
            const value = getSelection(model);
            let meta = t('settings.oth.ctxDefault');
            if (value === mixed) meta = t('settings.oth.ctxMixed');
            else if (value) {
              const name = formatLimit(value);
              if (!isAvailable(model, value)) meta = t('settings.oth.ctxUnavailable', { name });
              else if (/^\d+$/.test(value) && model.reportedLimitTokens && Number(value) !== model.reportedLimitTokens) {
                meta = t('settings.oth.ctxConfiguredReported', {
                  name,
                  reported: formatLimit(String(model.reportedLimitTokens)),
                });
              } else meta = t('settings.oth.ctxConfigured', { name });
            }
            else if (model.reportedLimitTokens) meta = t('settings.oth.ctxDefaultReported', { name: formatLimit(String(model.reportedLimitTokens)) });
            return { value: model.id, label: model.label, meta };
          }),
        ],
      });
      ctxWindowSelect.setProps({ modelValue: selected, options: choices });
      patchAttr(ctxModelSelect.refs.triggerBtn, 'disabled', !unlocked || savingContextWindow);
      patchAttr(ctxWindowSelect.refs.triggerBtn, 'disabled', !unlocked || savingContextWindow || (!options.length && !selected));
      patchAttr(ctxModelSelect.refs.triggerBtn, 'aria-label', t('settings.oth.ctxModel'));
      patchAttr(ctxWindowSelect.refs.triggerBtn, 'aria-label', t('settings.oth.ctxBaselineLabel'));
      patchAttr(ctxModelRow, 'hidden', !models.size);
      patchAttr(ctxWindowRow, 'hidden', !contextModelId);
      patchText(ctxModelLabel, t('settings.oth.ctxModel'));
      patchText(ctxWindowLabel, t('settings.oth.ctxBaselineLabel'));
      const hint = !models.size ? 'ctxNoModels' : selected === mixed ? 'ctxMixedHint' :
        contextModelId && !options.length ? 'ctxNoOptions' : 'ctxBaselineHint';
      const reported = current?.reportedLimitTokens;
      patchText(ctxHint, [t(`settings.oth.${hint}`), reported &&
        t('settings.oth.ctxReported', { name: formatLimit(String(reported)) })].filter(Boolean).join(' '));
      patchText(ctxStatus, contextFeedback ? t(contextFeedback) : '');
      getProps().onLayoutChange?.();
    }

    const baselinePanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('layers', { size: 13 }),
          baselineTitleEl,
        ]),
        ctxStatus,
      ]),
      ctxRiskStage,
    ]);
    renderContextWindows();

    // --- Card 3: ---
    const maintTitleEl = h('span', { text: t('settings.oth.maintTitle') });
    const cacheLabelEl = h('span', {
      className: 'settings-action-title',
      text: t('settings.oth.cacheLabel'),
    });
    const cacheDescEl = h('span', {
      className: 'settings-action-desc',
      text: t('settings.oth.cacheDesc'),
    });

    const rebuildBtnText = h('span', { text: t('settings.oth.rebuildBtn') });
    const rebuildCacheBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary',
        onClick: async () => {
          if (isRebuilding) return;
          isRebuilding = true;
          patchAttr(rebuildCacheBtn, 'disabled', true);
          patchText(rebuildBtnText, t('settings.oth.rebuildingBtn'));
          showMaintFeedback(t('settings.oth.rebuildingBtn'), 0);
          try {
            const res = await rebuildTrajectoryCache();
            if (res?.ok !== false) {
              showMaintFeedback(t('settings.oth.rebuildDone'), 2800);
            } else {
              showMaintFeedback(t('settings.oth.rebuildFailed'), 3000);
            }
          } catch {
            showMaintFeedback(t('settings.oth.rebuildFailed'), 3000);
          } finally {
            isRebuilding = false;
            patchAttr(rebuildCacheBtn, 'disabled', false);
            patchText(rebuildBtnText, t('settings.oth.rebuildBtn'));
          }
        },
      },
      [createSvgIcon('refresh', { size: 12 }), rebuildBtnText]
    );

    const resetLabelEl = h('span', {
      className: 'settings-action-title',
      text: t('settings.oth.resetLabel'),
    });
    const resetDescEl = h('span', {
      className: 'settings-action-desc',
      text: t('settings.oth.resetDesc'),
    });

    const resetBtnText = h('span', { text: t('settings.oth.resetAllBtn') });

    function disarmResetConfirm() {
      resetConfirmArmed = false;
      if (resetConfirmTimer) {
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = null;
      }
      patchClasses(resetAllBtn, { 'btn-danger-confirm': false });
      if (!isResetting) {
        patchText(resetBtnText, t('settings.oth.resetAllBtn'));
      }
    }

    const resetAllBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary',
        onClick: async () => {
          if (isResetting) return;
          if (!resetConfirmArmed) {
            resetConfirmArmed = true;
            patchClasses(resetAllBtn, { 'btn-danger-confirm': true });
            patchText(resetBtnText, t('settings.oth.resetConfirmBtn'));
            if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
            resetConfirmTimer = setTimeout(() => {
              disarmResetConfirm();
            }, 3000);
            return;
          }

          disarmResetConfirm();
          isResetting = true;
          patchAttr(resetAllBtn, 'disabled', true);
          patchText(resetBtnText, t('settings.oth.resettingBtn'));
          showMaintFeedback(t('settings.oth.resettingBtn'), 0);
          try {
            const res = await resetAllSettings();
            setI18nLanguage(res?.settings?.language || 'th-TH');
            showMaintFeedback(t('settings.oth.resetAllDone'), 2800);
          } catch {
            showMaintFeedback(t('settings.saveFailed'), 2800);
          } finally {
            isResetting = false;
            patchAttr(resetAllBtn, 'disabled', false);
            patchText(resetBtnText, t('settings.oth.resetAllBtn'));
          }
        },
      },
      [resetBtnText]
    );

    const maintPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('refresh', { size: 13 }),
          maintTitleEl,
        ]),
        maintStatusText,
      ]),
      h('div', { className: 'settings-action-block' }, [
        h('div', { className: 'settings-action-info' }, [cacheLabelEl, cacheDescEl]),
        rebuildCacheBtn,
      ]),
      h('div', { className: 'settings-action-block' }, [
        h('div', { className: 'settings-action-info' }, [resetLabelEl, resetDescEl]),
        resetAllBtn,
      ]),
    ]);

    // --- Card 4: Custom Offline Model Pricing (Future-Model Ready) ---
    const customPriceTitleEl = h('span', { text: t('settings.oth.customPriceTitle') });
    const customPriceHintEl = h('span', {
      className: 'settings-hint-text',
      text: t('settings.oth.customPriceHint'),
    });
    const customPriceStatusText = h('span', {
      className: 'text-muted',
      style: 'font-size: var(--fs-md);',
      text: '',
    });
    function showCustomPriceFeedback(text, autoClearMs = 2000) {
      if (customPriceTimer) {
        clearTimeout(customPriceTimer);
        customPriceTimer = null;
      }
      patchText(customPriceStatusText, text);
      if (text && autoClearMs > 0) {
        customPriceTimer = setTimeout(() => {
          customPriceTimer = null;
          patchText(customPriceStatusText, '');
        }, autoClearMs);
      }
    }

    const cpModelIdLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceModelId') });
    const cpShortLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceShort') });
    const cpFamilyLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceFamily') });
    const cpInLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceIn') });
    const cpCacheLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceCache') });
    const cpOutLabel = h('span', { className: 'form-label', text: t('settings.oth.customPriceOut') });

    const cpModelIdInput = h('input', {
      type: 'text',
      className: 'custom-price-input text-mono',
      placeholder: 'gemini-5-pro / MODEL_PLACEHOLDER_...',
    });
    const cpShortInput = h('input', {
      type: 'text',
      className: 'custom-price-input',
      placeholder: 'Gemini 5 Pro',
    });
    let cpFamilyValue = 'Gemini';
    const cpFamilySelect = CustomSelect({
      modelValue: 'Gemini',
      options: [
        { value: 'Gemini', label: 'Gemini' },
        { value: 'Claude', label: 'Claude' },
        { value: 'GPT', label: 'GPT' },
        { value: 'Other', label: 'Other' },
      ],
      onUpdateModelValue: (val) => {
        cpFamilyValue = val || 'Other';
        cpFamilySelect.setValue(cpFamilyValue);
      },
    });
    const cpInInput = h('input', { type: 'number', min: '0', step: '0.01', className: 'custom-price-input text-mono', placeholder: '1.25' });
    const cpCacheInput = h('input', { type: 'number', min: '0', step: '0.01', className: 'custom-price-input text-mono', placeholder: '0.125' });
    const cpOutInput = h('input', { type: 'number', min: '0', step: '0.01', className: 'custom-price-input text-mono', placeholder: '10.00' });

    const cpSaveBtnText = h('span', { text: t('settings.oth.customPriceSave') });
    const cpSaveBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-secondary',
        onClick: async () => {
          const key = String(cpModelIdInput.value || '').trim();
          const inVal = Number(cpInInput.value);
          const cacheVal = cpCacheInput.value === '' ? +(inVal * 0.1).toFixed(4) : Number(cpCacheInput.value);
          const outVal = Number(cpOutInput.value);
          if (
            !key ||
            !Number.isFinite(inVal) || inVal < 0 ||
            !Number.isFinite(cacheVal) || cacheVal < 0 ||
            !Number.isFinite(outVal) || outVal < 0
          ) {
            showCustomPriceFeedback(t('settings.oth.customPriceInvalid'), 2500);
            return;
          }
          const nextMap = {
            ...(latestSettings?.customModelPricing || {}),
            [key]: {
              input: +inVal.toFixed(6),
              cache: +cacheVal.toFixed(6),
              output: +outVal.toFixed(6),
              short: String(cpShortInput.value || '').trim() || key,
              family: cpFamilyValue || 'Other',
            },
          };
          showCustomPriceFeedback(t('settings.saving'), 0);
          try {
            await saveSettingsPatch({ customModelPricing: nextMap });
            latestSettings = { ...(latestSettings || {}), customModelPricing: nextMap };
            cpModelIdInput.value = '';
            cpShortInput.value = '';
            cpInInput.value = '';
            cpCacheInput.value = '';
            cpOutInput.value = '';
            renderCustomPricing();
            showCustomPriceFeedback(t('settings.saved'), 1800);
          } catch {
            showCustomPriceFeedback(t('settings.saveFailed'), 2500);
          }
        },
      },
      [cpSaveBtnText]
    );

    const cpDetectedHeader = h('span', { className: 'form-label' });
    const cpDetectedList = h('div', { className: 'custom-price-list' });
    const cpSavedHeader = h('span', { className: 'form-label' });
    const cpSavedList = h('div', { className: 'custom-price-list' });

    function fillCustomPriceForm({ modelId = '', shortName = '', family = 'Other', pricing = null }) {
      cpModelIdInput.value = modelId;
      cpShortInput.value = shortName || modelId;
      cpFamilyValue = ['Gemini', 'Claude', 'GPT', 'Other'].includes(family) ? family : 'Other';
      cpFamilySelect.setValue(cpFamilyValue);
      cpInInput.value = pricing?.input != null ? String(pricing.input) : '';
      cpCacheInput.value = pricing?.cache != null ? String(pricing.cache) : '';
      cpOutInput.value = pricing?.output != null ? String(pricing.output) : '';
      cpInInput.focus?.();
    }

    function replaceNodeChildren(parent, nodes) {
      while (parent.firstChild) parent.removeChild(parent.firstChild);
      for (const node of nodes) {
        if (node) parent.appendChild(node);
      }
    }

    function renderCustomPricing() {
      const unpriced = (discoveredModels || []).filter((m) => m && !m.pricing);
      patchText(
        cpDetectedHeader,
        unpriced.length > 0
          ? t('settings.oth.customPriceDetected', { count: unpriced.length })
          : t('settings.oth.customPriceAllPriced')
      );
      replaceNodeChildren(
        cpDetectedList,
        unpriced.map((m) =>
          h('div', { className: 'custom-price-row' }, [
            h('div', { className: 'custom-price-row-info' }, [
              h('span', { className: 'custom-price-row-title', text: m.label || m.modelId }),
              h('span', {
                className: 'custom-price-row-meta text-mono',
                text: `${m.modelId} · ${m.family || 'Other'}`,
              }),
            ]),
            h('div', { className: 'custom-price-row-actions' }, [
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn-secondary custom-price-mini-btn',
                  text: t('settings.oth.customPriceConfigure'),
                  onClick: () => fillCustomPriceForm(m),
                }
              ),
            ]),
          ])
        )
      );

      const savedEntries = Object.entries(latestSettings?.customModelPricing || {});
      patchText(cpSavedHeader, t('settings.oth.customPriceSavedList', { count: savedEntries.length }));
      if (savedEntries.length === 0) {
        replaceNodeChildren(cpSavedList, [
          h('span', { className: 'settings-hint-text', text: t('settings.oth.customPriceEmpty') }),
        ]);
      } else {
        replaceNodeChildren(
          cpSavedList,
          savedEntries.map(([id, p]) =>
            h('div', { className: 'custom-price-row' }, [
              h('div', { className: 'custom-price-row-info' }, [
                h('span', { className: 'custom-price-row-title', text: `${p.short || id} (${id})` }),
                h('span', {
                  className: 'custom-price-row-meta text-mono',
                  text: `In $${p.input} · Cache $${p.cache} · Out $${p.output} / 1M · ${p.family || 'Other'}`,
                }),
              ]),
              h('div', { className: 'custom-price-row-actions' }, [
                h('button', {
                  type: 'button',
                  className: 'btn-secondary custom-price-mini-btn',
                  text: t('settings.oth.customPriceEdit'),
                  onClick: () =>
                    fillCustomPriceForm({ modelId: id, shortName: p.short || id, family: p.family, pricing: p }),
                }),
                h('button', {
                  type: 'button',
                  className: 'btn-secondary custom-price-mini-btn',
                  text: t('settings.oth.customPriceDelete'),
                  onClick: async () => {
                    const nextMap = { ...(latestSettings?.customModelPricing || {}) };
                    delete nextMap[id];
                    showCustomPriceFeedback(t('settings.saving'), 0);
                    try {
                      await saveSettingsPatch({ customModelPricing: nextMap });
                      latestSettings = { ...(latestSettings || {}), customModelPricing: nextMap };
                      renderCustomPricing();
                      showCustomPriceFeedback(t('settings.saved'), 1500);
                    } catch {
                      showCustomPriceFeedback(t('settings.saveFailed'), 2500);
                    }
                  },
                }),
              ]),
            ])
          )
        );
      }
      getProps()?.onLayoutChange?.();
    }

    const customPricingPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          createSvgIcon('sliders', { size: 13 }),
          customPriceTitleEl,
        ]),
        customPriceStatusText,
      ]),
      customPriceHintEl,
      h('div', { className: 'form-row' }, [cpDetectedHeader, cpDetectedList]),
      h('div', { className: 'custom-price-grid' }, [
        h('div', { className: 'custom-price-field' }, [cpModelIdLabel, cpModelIdInput]),
        h('div', { className: 'custom-price-field' }, [cpShortLabel, cpShortInput]),
      ]),
      h('div', { className: 'form-row' }, [cpFamilyLabel, cpFamilySelect.el]),
      h('div', { className: 'custom-price-rates-grid' }, [
        h('div', { className: 'custom-price-field' }, [cpInLabel, cpInInput]),
        h('div', { className: 'custom-price-field' }, [cpCacheLabel, cpCacheInput]),
        h('div', { className: 'custom-price-field' }, [cpOutLabel, cpOutInput]),
      ]),
      h('div', { className: 'form-row' }, [cpSaveBtn]),
      h('div', { className: 'form-row' }, [cpSavedHeader, cpSavedList]),
    ]);

    const rootEl = h('div', { className: 'settings-tab-stack' }, [
      modelPanel,
      customPricingPanel,
      baselinePanel,
      maintPanel,
    ]);

    function renderSettings(settings, models = contextWindowModels, discovered = discoveredModels) {
      if (!settings) return;
      latestSettings = settings;
      contextWindowModels = models;
      discoveredModels = Array.isArray(discovered) ? discovered : [];
      draftModelDisplayMode = normalizeClientModelDisplayMode(
        settings.modelDisplayMode,
        settings.showUpstreamModel
      );
      draftOrchestratorIdMode = normalizeClientOrchestratorIdMode(settings.orchestratorIdMode);
      if (!acceptingContextRisk) {
        draftContextRiskAccepted = Boolean(settings.contextWindowRiskAccepted);
      }
      stepModelSelect.setProps({
        modelValue: draftModelDisplayMode,
        options: getStepModelDisplayOptions(),
      });
      orchestratorIdSelect.setProps({
        modelValue: draftOrchestratorIdMode,
        options: getOrchestratorIdDisplayOptions(),
      });
      renderContextWindows();
      renderCustomPricing();
    }

    function refreshLabels() {
      patchText(modelCardTitleEl, t('settings.oth.modelTitle'));
      patchText(modelFormatLabelEl, t('settings.oth.modelFormat'));
      patchText(orchFormatLabelEl, t('settings.oth.orchFormat'));
      patchText(customPriceTitleEl, t('settings.oth.customPriceTitle'));
      patchText(customPriceHintEl, t('settings.oth.customPriceHint'));
      patchText(cpModelIdLabel, t('settings.oth.customPriceModelId'));
      patchText(cpShortLabel, t('settings.oth.customPriceShort'));
      patchText(cpFamilyLabel, t('settings.oth.customPriceFamily'));
      patchText(cpInLabel, t('settings.oth.customPriceIn'));
      patchText(cpCacheLabel, t('settings.oth.customPriceCache'));
      patchText(cpOutLabel, t('settings.oth.customPriceOut'));
      patchText(cpSaveBtnText, t('settings.oth.customPriceSave'));
      renderCustomPricing();
      patchText(baselineTitleEl, t('settings.oth.baselineTitle'));
      renderContextWindows();
      patchText(maintTitleEl, t('settings.oth.maintTitle'));
      patchText(cacheLabelEl, t('settings.oth.cacheLabel'));
      patchText(cacheDescEl, t('settings.oth.cacheDesc'));
      patchText(resetLabelEl, t('settings.oth.resetLabel'));
      patchText(resetDescEl, t('settings.oth.resetDesc'));

      if (!isRebuilding) {
        patchText(rebuildBtnText, t('settings.oth.rebuildBtn'));
      }
      if (!isResetting) {
        patchText(
          resetBtnText,
          resetConfirmArmed ? t('settings.oth.resetConfirmBtn') : t('settings.oth.resetAllBtn')
        );
      }

      stepModelSelect.setProps({
        modelValue: draftModelDisplayMode,
        options: getStepModelDisplayOptions(),
      });
      orchestratorIdSelect.setProps({
        modelValue: draftOrchestratorIdMode,
        options: getOrchestratorIdDisplayOptions(),
      });
    }

    onCleanup(() => {
      if (modelTimer) clearTimeout(modelTimer);
      if (customPriceTimer) clearTimeout(customPriceTimer);
      if (maintTimer) clearTimeout(maintTimer);
      if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
      stepModelSelect.destroy();
      orchestratorIdSelect.destroy();
      cpFamilySelect.destroy();
      ctxModelSelect.destroy();
      ctxWindowSelect.destroy();
    });

    return {
      el: rootEl,
      refs: {
        stepModelSelect,
        orchestratorIdSelect,
        ctxModelSelect,
        ctxWindowSelect,
        rebuildCacheBtn,
        resetAllBtn,
        renderSettings,
        refreshLabels,
      },
    };
  },
});

// --- src/components/layout/TopSessionHeader.js ---
/**
 * @fileoverview Row 1 of the compact top bar:
 * Bespoke CustomSelect for session switching, SVG live status indicator,
 * and async force-refresh button.
 */


function formatConvOptionMeta(c) {
  if (!c) return '';
  const subs = Number(c.subagentCount || 0);
  if (subs > 0) {
    return t('header.convMetaWithSubs', {
      main: c.stepCount || 0,
      subs,
      total: c.totalStepCount || c.stepCount || 0,
    });
  }
  return t('header.convMetaSteps', { count: c.stepCount || 0 });
}

const TopSessionHeader = defineComponent({
  name: 'TopSessionHeader',
  setup({ onCleanup }) {
    const convSelect = CustomSelect({
      modelValue: telemetryStore.getState().selectedConversationId,
      placeholder: t('header.followLatest'),
      options: [{ value: '', label: t('header.followLatest') }],
      onUpdateModelValue: (nextConvId) => {
        uiStore.setState({ selectedAgentScope: 'all', ctxInspectorAgentId: 'auto' });
        telemetryStore.setState({ selectedConversationId: nextConvId });
        fetchTelemetry({ force: false });
      },
    });

    const updateBtnIcon = createSvgIcon('arrow-down', { size: 11 });
    const updateBtnText = h('span', { text: t('header.hasUpdate') });
    let isHeaderUpdating = false;
    const updateBtn = h(
      'button',
      {
        type: 'button',
        className: 'update-badge-btn',
        hidden: true,
        'aria-label': t('header.ariaUpdate'),
        onClick: () => {
          const cs = telemetryStore.getState().telemetry?.cloudStatus;
          const targetUrl =
            cs?.releaseUrl ||
            'https://github.com/Lavich99/antigravity-usage-monitor-th/releases/latest';
          if (typeof window !== 'undefined' && typeof window.open === 'function') {
            window.open(targetUrl, '_blank', 'noopener,noreferrer');
          } else {
            uiStore.setState({ activeView: 'settings' });
          }
        },
      },
      [updateBtnIcon, updateBtnText]
    );

    const statusIcon = createSvgIcon('pulse', { size: 12 });
    const statusText = h('span', { text: t('header.statusLive') });
    const statusTag = h('span', { className: 'status-tag' }, [statusIcon, statusText]);

    const refreshBtn = h(
      'button',
      {
        type: 'button',
        className: 'icon-btn',
        'aria-label': t('header.ariaRefresh'),
        onClick: () => fetchTelemetry({ force: true }),
      },
      [createSvgIcon('refresh', { size: 13 })]
    );

    const headerRowEl = h('div', { className: 'session-header' }, [
      h('div', { className: 'session-left' }, [convSelect.el]),
      h('div', { className: 'session-right' }, [updateBtn, statusTag, refreshBtn]),
    ]);

    const headerEl = h('header', { className: 'top-session-stack' }, [headerRowEl]);

    let lastActiveCascadeId = '';

    function renderHeaderState() {
      const telSt = telemetryStore.getState();
      const uiSt = uiStore.getState();
      const telemetry = telSt.telemetry;
      const currentCascadeId = telemetry?.activeConversation?.cascadeId || '';
      if (currentCascadeId && lastActiveCascadeId && currentCascadeId !== lastActiveCascadeId) {
        lastActiveCascadeId = currentCascadeId;
        if (uiSt.selectedAgentScope !== 'all' || uiSt.ctxInspectorAgentId !== 'auto') {
          uiStore.setState({ selectedAgentScope: 'all', ctxInspectorAgentId: 'auto' });
          return;
        }
      } else if (currentCascadeId) {
        lastActiveCascadeId = currentCascadeId;
      }
      if (!uiSt.monitorVisible) return;

      patchAttr(updateBtn, 'aria-label', t('header.ariaUpdate'));
      patchAttr(refreshBtn, 'aria-label', t('header.ariaRefresh'));

      const actConv = telemetry?.activeConversation;
      const convs = telemetry?.conversations || [];
      const hostRouteId = telSt.hostRouteConversationId || '';
      const hostMatchedConv = hostRouteId
        ? convs.find((c) => c.cascadeId === hostRouteId) ||
          (actConv?.cascadeId === hostRouteId ? actConv : null)
        : null;
      const defaultOptLabel = hostRouteId
        ? t('header.currentWindowNamed', {
            title: hostMatchedConv?.title || hostRouteId.slice(0, 8),
          })
        : convs[0]?.title
          ? t('header.latestNamed', { title: convs[0].title })
          : t('header.followLatest');
      const defaultOptMeta = hostRouteId
        ? hostMatchedConv
          ? formatConvOptionMeta({
              stepCount: hostMatchedConv.stepCount,
              subagentCount: hostMatchedConv.subagentCount,
              totalStepCount: hostMatchedConv.totalStepCount ?? hostMatchedConv.totalStepsAllAgents,
            })
          : ''
        : convs[0]
          ? formatConvOptionMeta(convs[0])
          : '';
      const options = [
        { value: '', label: defaultOptLabel, meta: defaultOptMeta },
        ...convs.map((c) => ({
          value: c.cascadeId,
          label: c.title || c.cascadeId.slice(0, 8),
          meta: formatConvOptionMeta(c),
        })),
      ];
      const lockedId = telSt.selectedConversationId;
      if (lockedId && !convs.some((c) => c.cascadeId === lockedId)) {
        const isLoadedLocked = actConv?.cascadeId === lockedId;
        const lockedTitle =
          isLoadedLocked && actConv?.title
            ? actConv.title
            : t('header.lockedSession', { id: String(lockedId).slice(0, 8) });
        const lockedMeta = isLoadedLocked
          ? formatConvOptionMeta({
              stepCount: actConv.stepCount,
              subagentCount: actConv.subagentCount,
              totalStepCount: actConv.totalStepsAllAgents,
            })
          : t('header.lockedMeta');
        options.splice(1, 0, {
          value: lockedId,
          label: lockedTitle,
          meta: lockedMeta,
        });
      }
      convSelect.setProps({
        modelValue: telSt.selectedConversationId,
        placeholder: t('header.followLatest'),
        options,
      });

      const hasSubagents = Boolean(actConv?.hasSubagents || (actConv?.subagentCount || 0) > 0);
      const aggregated = actConv?.aggregated;

      const cloudStatus = telemetry?.cloudStatus;
      const updateMode = normalizeClientUpdateMode(
        telemetry?.settings?.pluginUpdateMode,
        telemetry?.settings?.autoUpdatePlugin
      );
      const showUpdate = Boolean(cloudStatus?.updateAvailable) && updateMode !== 'off';
      patchAttr(updateBtn, 'hidden', !showUpdate);
      if (showUpdate && !isHeaderUpdating) {
        patchText(
          updateBtnText,
          cloudStatus?.latestPluginVersion
            ? t('header.upgradeToVer', { ver: cloudStatus.latestPluginVersion })
            : t('header.hasUpdate')
        );
      }

      const isSyncing = telSt.syncState === 'syncing';
      const isSynced = telSt.syncState === 'synced';
      const isError = telSt.syncState === 'error';
      const isRunning = Boolean(aggregated?.isRunning || telemetry?.activeConversation?.isRunning);
      const quotaMeta = telemetry?.quotas?.meta;
      const quotaStale = Boolean(quotaMeta?.refreshFailed || quotaMeta?.isStale);

      patchClasses(refreshBtn, { 'is-spinning': isSyncing });
      patchAttr(refreshBtn, 'disabled', isSyncing);

      if (isSyncing) {
        patchSvgIcon(statusIcon, 'refresh');
        patchText(statusText, t('header.statusSyncing'));
        patchClasses(statusTag, {
          'state-running': false,
          'state-synced': true,
          'state-warn': false,
        });
      } else if (isSynced) {
        patchSvgIcon(statusIcon, 'check');
        patchText(statusText, t('header.statusSynced'));
        patchClasses(statusTag, {
          'state-running': false,
          'state-synced': true,
          'state-warn': false,
        });
      } else if (isError) {
        patchSvgIcon(statusIcon, 'warning');
        patchText(statusText, t('header.statusRetrying'));
        patchClasses(statusTag, {
          'state-running': false,
          'state-synced': false,
          'state-warn': true,
        });
      } else if (isRunning) {
        const runningAgent = (telemetry?.activeConversation?.agents || []).find((a) => a.isRunning);
        const runSuffix =
          hasSubagents && runningAgent ? ` · ${runningAgent.badgeText || runningAgent.shortLabel}` : '';
        patchSvgIcon(statusIcon, 'bolt');
        patchText(statusText, t('header.statusGenerating', { suffix: runSuffix }));
        patchClasses(statusTag, {
          'state-running': true,
          'state-synced': false,
          'state-warn': false,
        });
      } else if (quotaStale) {
        patchSvgIcon(statusIcon, 'warning');
        patchText(
          statusText,
          quotaMeta?.hasOfficialData ? t('header.statusQuotaCached') : t('header.statusQuotaOffline')
        );
        patchClasses(statusTag, {
          'state-running': false,
          'state-synced': false,
          'state-warn': true,
        });
      } else {
        patchSvgIcon(statusIcon, 'pulse');
        patchText(statusText, t('header.statusLive'));
        patchClasses(statusTag, {
          'state-running': false,
          'state-synced': false,
          'state-warn': false,
        });
      }
    }

    const unsubTelemetry = telemetryStore.subscribe(
      (st) => ({
        selectedConversationId: st.selectedConversationId,
        hostRouteConversationId: st.hostRouteConversationId,
        syncState: st.syncState,
        telemetry: st.telemetry,
      }),
      () => renderHeaderState()
    );

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => renderHeaderState()
    );
    const unsubVisibility = uiStore.subscribe(
      (st) => st.monitorVisible,
      (visible) => {
        if (visible) renderHeaderState();
      },
      { immediate: false }
    );

    onCleanup(() => {
      unsubTelemetry();
      unsubI18n();
      unsubVisibility();
      convSelect.destroy();
    });

    return {
      el: headerEl,
      refs: { convSelect, statusTag, refreshBtn },
    };
  },
});

// --- src/views/LiveOverviewView.js ---
/**
 * @fileoverview View 1: Decoupled `LiveOverviewView.js` ( ).
 * Acts as a lightweight host container delegating all telemetry cards
 * (`metrics`, `context`, `quotas`, `live_tasks`) to `widgetRegistry.js` (`a` calls `b`),
 * allowing users to freely reorder or remove any module down to 1 item.
 */



const LiveOverviewView = defineComponent({
  name: 'LiveOverviewView',
  setup({ onCleanup }) {
    const overviewInner = h('div', {
      className: 'overview-modules-host',
      style: 'display: flex; flex-direction: column; gap: var(--space-3); padding-bottom: 2px;',
    });

    const widgetHost = createDynamicWidgetHost({
      containerEl: overviewInner,
      mode: 'overview',
      isVisibleFn: () => getVisibleMonitorView() === 'overview',
      initialModuleKeys: DEFAULT_CLIENT_OVERVIEW_MODULES,
    });

    const viewScrollbar = CustomScrollbar({
      contentEl: overviewInner,
      className: 'view-pane',
    });

    let latestData = null;
    let isDirty = false;
    let countdownTickTimer = null;

    function stopCountdownTicker() {
      if (countdownTickTimer) {
        clearInterval(countdownTickTimer);
        countdownTickTimer = null;
      }
    }

    function ensureCountdownTicker() {
      if (getVisibleMonitorView() !== 'overview') {
        stopCountdownTicker();
        return;
      }
      if (!countdownTickTimer) {
        countdownTickTimer = setInterval(() => {
          if (getVisibleMonitorView() === 'overview' && latestData) {
            renderData(latestData);
          }
        }, 30_000);
      }
    }

    function renderData(data) {
      if (!data) return;
      const moduleKeys = normalizeClientOverviewModules(data.settings?.overviewModules);
      const minuteTick = Math.floor(Date.now() / 30000);
      widgetHost.update({
        moduleKeys,
        data,
        minuteTick,
      });
      ensureCountdownTicker();
      viewScrollbar.refresh();
    }

    const unsubTelemetry = telemetryStore.subscribe(
      (st) => ({ telemetry: st.telemetry, minuteTick: st.minuteTick }),
      ({ telemetry: data }) => {
        latestData = data;
        if (getVisibleMonitorView() !== 'overview') {
          const stillRunning =
            (Array.isArray(data?.runningConversations) && data.runningConversations.length > 0) ||
            Boolean(
              data?.activeConversation?.isRunning ||
                data?.activeConversation?.aggregated?.isRunning
            );
          if (!stillRunning) {
            widgetHost.pauseTickers();
          }
          isDirty = true;
          return;
        }
        isDirty = false;
        renderData(data);
      }
    );

    let prevCtxTarget = uiStore.getState().ctxInspectorAgentId;

    const unsubView = uiStore.subscribe(
      (st) => ({
        activeView: getVisibleMonitorView(st),
        ctxInspectorAgentId: st.ctxInspectorAgentId,
      }),
      (slice) => {
        const scopeChanged = slice.ctxInspectorAgentId !== prevCtxTarget;
        prevCtxTarget = slice.ctxInspectorAgentId;

        if (slice.activeView !== 'overview') {
          widgetHost.pauseTickers();
          stopCountdownTicker();
          if (scopeChanged) isDirty = true;
          return;
        }
        ensureCountdownTicker();
        if ((isDirty || scopeChanged) && latestData) {
          isDirty = false;
          renderData(latestData);
        } else {
          widgetHost.resumeTickers();
        }
      }
    );

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => {
        if (getVisibleMonitorView() !== 'overview') {
          isDirty = true;
          // Refresh initial skeleton labels even before telemetry arrives
          if (!latestData) {
            widgetHost.update({
              moduleKeys: DEFAULT_CLIENT_OVERVIEW_MODULES,
              data: null,
            });
          }
          return;
        }
        if (latestData) {
          renderData(latestData);
        } else {
          widgetHost.update({
            moduleKeys: DEFAULT_CLIENT_OVERVIEW_MODULES,
            data: null,
          });
        }
      }
    );

    onCleanup(() => {
      stopCountdownTicker();
      unsubTelemetry();
      unsubView();
      unsubI18n();
      widgetHost.destroy();
      viewScrollbar.destroy();
    });

    return {
      el: viewScrollbar.el,
      refs: { viewScrollbar, widgetHost },
    };
  },
});

// --- src/views/ConsumptionView.js ---
/**
 * @fileoverview View 2: ConsumptionView ( ).
 * 5 Token 
 * 1. 3+3 Token/ 
 * USD/CNY / / 4 (`FourSegmentBar`) 
 * 2. `TrendAreaChart` SVG 
 * 3. Token 4 / / / / 
 * 4. Token 
 * 5. 12 4 Token / 
 */


/** */
function getConsumptionTimeRangeOptions() {
  return [
    { value: 'today', label: t('cons.rangeToday') },
    { value: '24h', label: t('cons.range24h') },
    { value: '7d', label: t('cons.range7d') },
    { value: '14d', label: t('cons.range14d') },
    { value: '30d', label: t('cons.range30d') },
    { value: 'all', label: t('cons.rangeAll') },
    { value: 'custom', label: t('cons.rangeCustom') },
  ];
}

const ConsumptionView = defineComponent({
  name: 'ConsumptionView',
  setup({ onCleanup }) {
    // --- ---
    let draftStartMs = telemetryStore.getState().customStartMs;
    let draftEndMs = telemetryStore.getState().customEndMs;
    let hasUncommittedCustomDraft = false;

    const timeFilterSwitch = SegmentedControl({
      ariaLabel: t('cons.rangeAria'),
      modelValue: telemetryStore.getState().selectedTimeRange,
      options: getConsumptionTimeRangeOptions(),
      onUpdateModelValue: (nextRange) => {
        if (nextRange === 'custom') {
          const st = telemetryStore.getState();
          draftStartMs = st.customStartMs;
          draftEndMs = st.customEndMs;
          hasUncommittedCustomDraft = false;
          startPicker.setValue(draftStartMs);
          endPicker.setValue(draftEndMs);
        } else {
          hasUncommittedCustomDraft = false;
        }
        telemetryStore.setState({ selectedTimeRange: nextRange });
        fetchTelemetry({ force: false });
      },
    });

    const startPicker = CustomDateTimePicker({
      modelValue: draftStartMs,
      onUpdateModelValue: (ms) => {
        draftStartMs = ms;
        hasUncommittedCustomDraft = true;
        startPicker.setValue(ms);
      },
    });

    const endPicker = CustomDateTimePicker({
      modelValue: draftEndMs,
      onUpdateModelValue: (ms) => {
        draftEndMs = ms;
        hasUncommittedCustomDraft = true;
        endPicker.setValue(ms);
      },
    });

    const applyCustomBtnLabel = h('span', { text: t('cons.applyFilter') });
    const applyCustomBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn-primary',
        style: 'height: 26px; padding: 0 10px;',
        onClick: () => {
          const sMs = Number(draftStartMs || 0);
          const eMs = Number(draftEndMs || 0);
          const minMs = sMs > 0 && eMs > 0 ? Math.min(sMs, eMs) : sMs;
          const maxMs = sMs > 0 && eMs > 0 ? Math.max(sMs, eMs) : eMs;
          draftStartMs = minMs;
          draftEndMs = maxMs;
          hasUncommittedCustomDraft = false;
          startPicker.setValue(minMs);
          endPicker.setValue(maxMs);
          telemetryStore.setState({
            selectedTimeRange: 'custom',
            customStartMs: minMs,
            customEndMs: maxMs,
          });
          fetchTelemetry({ force: true });
        },
      },
      [createSvgIcon('check', { size: 12 }), applyCustomBtnLabel]
    );

    const rangeToSpan = h('span', { className: 'text-muted', text: t('cons.rangeTo') });
    const customRangeBar = h(
      'div',
      {
        style:
          'display: flex; align-items: center; flex-wrap: wrap; gap: 6px; padding: 6px 8px; background: var(--surface-subtle); border: 1px solid var(--border-hairline); border-radius: var(--radius-xs);',
        hidden: true,
      },
      [
        startPicker.el,
        rangeToSpan,
        endPicker.el,
        applyCustomBtn,
      ]
    );

    // --- Section 1: ( 3 + 3 / / + 4 ) ---
    const dateSpanBadge = h('span', { className: 'cons-badge text-mono', text: '-- ~ --' });
    const heroTotalTokens = h('strong', { className: 'cons-hero-num text-mono', text: '0' });
    const heroTotalCalls = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: t('cons.callsCount', { calls: 0 }) });
    const heroCostUsd = h('strong', { className: 'cons-hero-cost text-mono', text: '$0.00' });
    const heroCostCny = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: formatCnyApprox(0) });

    const cacheHitPctEl = h('strong', { className: 'cons-hero-cache text-mono', text: '0%' });
    const cacheTokensEl = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: t('cons.cacheHitTokens', { tokens: 0 }) });

    const inputSharePct = h('span', { className: 'text-mono', style: 'color: var(--ctx-input); font-weight: 600; font-size: var(--fs-base-sm);', text: '0%' });
    const inputMainTokens = h('strong', { className: 'cons-mid-num text-mono', text: '0' });
    const inputSubText = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: t('cons.uncachedInput') });

    const cacheSharePct = h('span', { className: 'text-mono', style: 'color: var(--ctx-cached); font-weight: 600; font-size: var(--fs-base-sm);', text: '0%' });
    const cacheMainTokens = h('strong', { className: 'cons-mid-num text-mono', text: '0' });
    const cacheSubText = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: t('cons.savedCost', { cost: '$0.00' }) });

    const outputSharePct = h('span', { className: 'text-mono', style: 'color: var(--ctx-output); font-weight: 600; font-size: var(--fs-base-sm);', text: '0%' });
    const outputMainTokens = h('strong', { className: 'cons-mid-num text-mono', text: '0' });
    const outputSubText = h('span', { className: 'text-muted text-mono', style: 'font-size: var(--fs-md);', text: t('cons.replyAndThink', { resp: 0, think: 0 }) });

    const overviewSegBar = createFourSegmentBar();
    const overviewTitleSpan = h('span', { text: t('cons.overviewTitle') });
    const totalTokensLabel = h('span', { className: 'text-muted', style: 'font-size: var(--fs-md);', text: t('cons.totalTokens') });
    const estCostLabel = h('span', { className: 'text-muted', style: 'font-size: var(--fs-md);', text: t('cons.estCost') });
    const cacheHitRateLabel = h('span', { text: t('cons.cacheHitRate') });
    const newInputLabel = h('span', { text: t('cons.newInput') });
    const cacheReadLabel = h('span', { text: t('cons.cacheRead') });
    const outputUsageLabel = h('span', { text: t('cons.outputUsage') });

    const overviewPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header cons-overview-head' }, [
        h('span', { className: 'panel-title' }, [
          overviewTitleSpan,
          dateSpanBadge,
        ]),
        timeFilterSwitch.el,
      ]),
      customRangeBar,
      h('div', { className: 'cons-box cons-unified-matrix' }, [
        h('div', { className: 'cons-split-3' }, [
          h('div', { className: 'cons-col' }, [
            totalTokensLabel,
            h('div', { className: 'cons-baseline' }, [heroTotalTokens, heroTotalCalls]),
          ]),
          h('div', { className: 'cons-col is-bordered-col' }, [
            estCostLabel,
            h('div', { className: 'cons-baseline' }, [heroCostUsd, heroCostCny]),
          ]),
          h('div', { className: 'cons-col is-bordered-col' }, [
            h('span', { className: 'legend-left', style: 'font-size: var(--fs-md);' }, [
              h('span', { className: 'dot-swatch seg-cached' }),
              cacheHitRateLabel,
            ]),
            h('div', { className: 'cons-baseline' }, [cacheHitPctEl, cacheTokensEl]),
          ]),
        ]),
        h('div', { className: 'cons-split-3 cons-matrix-bottom' }, [
          h('div', { className: 'cons-col' }, [
            h('div', { className: 'cons-sub-head' }, [
              h('span', { className: 'legend-left cons-sub-label' }, [
                h('span', { className: 'dot-swatch seg-input' }),
                newInputLabel,
              ]),
              inputSharePct,
            ]),
            inputMainTokens,
            inputSubText,
          ]),
          h('div', { className: 'cons-col is-bordered-col' }, [
            h('div', { className: 'cons-sub-head' }, [
              h('span', { className: 'legend-left cons-sub-label' }, [
                h('span', { className: 'dot-swatch seg-cached' }),
                cacheReadLabel,
              ]),
              cacheSharePct,
            ]),
            cacheMainTokens,
            cacheSubText,
          ]),
          h('div', { className: 'cons-col is-bordered-col' }, [
            h('div', { className: 'cons-sub-head' }, [
              h('span', { className: 'legend-left cons-sub-label' }, [
                h('span', { className: 'dot-swatch seg-output' }),
                outputUsageLabel,
              ]),
              outputSharePct,
            ]),
            outputMainTokens,
            outputSubText,
          ]),
        ]),
      ]),
      overviewSegBar.el,
    ]);

    // --- Section 2: ( SVG + / + ) ---
    const trendTitleSpan = h('span', { text: t('cons.trendTitle') });
    const trendRangeBadge = h('span', { className: 'cons-badge', text: t('cons.allTime') });
    const trendGranularityHint = h('span', {
      className: 'text-muted text-mono',
      style: 'font-size: var(--fs-sm);',
      text: t('cons.trendPointsHintHourly', { points: 0 }),
    });
    const trendChart = createTrendAreaChart();

    const trendPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        h('span', { className: 'panel-title' }, [
          trendTitleSpan,
          trendRangeBadge,
        ]),
        trendGranularityHint,
      ]),
      trendChart.el,
    ]);

    // --- Section 3: ---
    const modelsTitleSpan = h('span', { className: 'panel-title', text: t('cons.topModels') });
    const modelsListEl = h('div', { className: 'cons-item-list' });
    const modelsPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        modelsTitleSpan,
      ]),
      modelsListEl,
    ]);

    // --- Section 4: ---
    const sourcesTitleSpan = h('span', { className: 'panel-title', text: t('cons.clientSources') });
    const sourcesListEl = h('div', { className: 'cons-item-list' });
    const sourcesPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        sourcesTitleSpan,
      ]),
      sourcesListEl,
    ]);

    // --- Section 5: (12 4 ) ---
    const monthlyTitleSpan = h('span', { className: 'panel-title', text: t('cons.monthlyTitle') });
    const monthlyYearBadge = h('span', { className: 'cons-badge text-mono', text: '2026' });
    const monthlyCols = Array.from({ length: 12 }, (_, idx) => {
      const costText = h('span', { className: 'month-cost text-mono', text: '' });
      const barThink = h('div', { className: 'month-seg seg-thinking' });
      const barOut = h('div', { className: 'month-seg seg-output' });
      const barCache = h('div', { className: 'month-seg seg-cached' });
      const barIn = h('div', { className: 'month-seg seg-input' });
      const stackWrap = h('div', { className: 'month-stack' }, [
        barThink,
        barOut,
        barCache,
        barIn,
      ]);
      const zeroDot = h('span', { className: 'month-zero-dot' });
      const monthLabel = h('span', { className: 'month-label', text: t('cons.monthLabel', { m: idx + 1 }) });
      const tokText = h('span', { className: 'month-tok text-mono', text: '' });

      const colEl = h('div', { className: 'month-col' }, [
        costText,
        h('div', { className: 'month-bar-well' }, [stackWrap, zeroDot]),
        monthLabel,
        tokText,
      ]);
      return {
        el: colEl,
        costText,
        stackWrap,
        zeroDot,
        barThink,
        barOut,
        barCache,
        barIn,
        monthLabel,
        tokText,
      };
    });

    const legInputSpan = h('span', { text: t('cons.legInput') });
    const legCacheSpan = h('span', { text: t('cons.legCache') });
    const legOutputSpan = h('span', { text: t('cons.legOutput') });
    const legThinkingSpan = h('span', { text: t('cons.legThinking') });

    const monthlyPanel = h('section', { className: 'panel' }, [
      h('div', { className: 'panel-header' }, [
        monthlyTitleSpan,
        monthlyYearBadge,
      ]),
      h(
        'div',
        { className: 'monthly-grid' },
        monthlyCols.map((c) => c.el)
      ),
      h('div', { className: 'monthly-legend' }, [
        h('span', { className: 'legend-left' }, [
          h('span', { className: 'dot-swatch seg-input' }),
          legInputSpan,
        ]),
        h('span', { className: 'legend-left' }, [
          h('span', { className: 'dot-swatch seg-cached' }),
          legCacheSpan,
        ]),
        h('span', { className: 'legend-left' }, [
          h('span', { className: 'dot-swatch seg-output' }),
          legOutputSpan,
        ]),
        h('span', { className: 'legend-left' }, [
          h('span', { className: 'dot-swatch seg-thinking' }),
          legThinkingSpan,
        ]),
      ]),
    ]);

    const scrollInner = h(
      'div',
      {
        style: 'display: flex; flex-direction: column; gap: var(--space-3); padding-bottom: var(--space-3);',
      },
      [
        overviewPanel,
        trendPanel,
        modelsPanel,
        sourcesPanel,
        monthlyPanel,
      ]
    );

    const viewScrollbar = CustomScrollbar({
      contentEl: scrollInner,
      className: 'view-pane',
    });

    /**
 * DOM 4 
 */
    function createBreakdownItemRow() {
      const nameEl = h('strong', { className: 'cons-row-title' });
      const pctBadge = h('span', { className: 'cons-share-pill text-mono', text: '0%' });
      const totalTokEl = h('span', { className: 'cons-row-tok text-mono' });
      const costEl = h('strong', { className: 'cons-row-cost text-mono' });
      const segBar = createFourSegmentBar();

      const inLbl = h('span', { text: t('cons.footInput') });
      const cacheLbl = h('span', { text: t('cons.footCache') });
      const outLbl = h('span', { text: t('cons.footOutput') });
      const thinkLbl = h('span', { text: t('cons.footThinking') });
      const callsLbl = h('span', { text: t('cons.footCalls') });

      const inVal = h('strong', { className: 'text-mono' });
      const cacheVal = h('strong', { className: 'text-mono' });
      const outVal = h('strong', { className: 'text-mono' });
      const thinkVal = h('strong', { className: 'text-mono' });
      const callsVal = h('strong', { className: 'text-mono' });

      const rowEl = h('div', { className: 'cons-item-row' }, [
        h('div', { className: 'panel-header' }, [
          nameEl,
          h('span', { className: 'cons-row-metrics' }, [
            pctBadge,
            totalTokEl,
            costEl,
          ]),
        ]),
        segBar.el,
        h('div', { className: 'cons-item-foot' }, [
          h('span', { className: 'legend-left' }, [
            h('span', { className: 'dot-swatch seg-input' }),
            inLbl,
            inVal,
          ]),
          h('span', { className: 'legend-left' }, [
            h('span', { className: 'dot-swatch seg-cached' }),
            cacheLbl,
            cacheVal,
          ]),
          h('span', { className: 'legend-left' }, [
            h('span', { className: 'dot-swatch seg-output' }),
            outLbl,
            outVal,
          ]),
          h('span', { className: 'legend-left' }, [
            h('span', { className: 'dot-swatch seg-thinking' }),
            thinkLbl,
            thinkVal,
          ]),
          h('span', { className: 'legend-left' }, [
            callsLbl,
            callsVal,
          ]),
        ]),
      ]);

      return {
        el: rowEl,
        refs: {
          nameEl,
          pctBadge,
          totalTokEl,
          costEl,
          segBar,
          inLbl,
          cacheLbl,
          outLbl,
          thinkLbl,
          callsLbl,
          inVal,
          cacheVal,
          outVal,
          thinkVal,
          callsVal,
        },
      };
    }

    /**
 * 4 
 */
    function updateBreakdownItemRow(refs, item, grandTotalTokens, showTokensInHeader = true) {
      patchText(refs.inLbl, t('cons.footInput'));
      patchText(refs.cacheLbl, t('cons.footCache'));
      patchText(refs.outLbl, t('cons.footOutput'));
      patchText(refs.thinkLbl, t('cons.footThinking'));
      patchText(refs.callsLbl, t('cons.footCalls'));
      const displayLabel = item.label || item.name || item.shortName || '—';
      patchText(refs.nameEl, displayLabel);
      patchAttr(refs.nameEl, 'title', item.title || displayLabel);
      const total = Number(item.totalTokens || 0);
      const share = grandTotalTokens > 0 ? +((total / grandTotalTokens) * 100).toFixed(1) : 0;
      patchText(refs.pctBadge, `${share.toFixed(1)}%`);
      patchText(refs.totalTokEl, showTokensInHeader ? formatTokensPrecise(total) : '');
      patchAttr(refs.totalTokEl, 'hidden', !showTokensInHeader);
      const costVal = Number(item.costUsd || 0);
      const callsCount = Number(item.calls || 0);
      const isAllUnpriced =
        callsCount > 0 && Number(item.unpricedCalls || 0) >= callsCount && !(costVal > 0);
      patchText(
        refs.costEl,
        formatUsd(isAllUnpriced ? null : costVal, {
          precise: costVal > 0 && costVal < 0.1,
        })
      );

      const responseTok =
        item.responseTokens != null
          ? Number(item.responseTokens)
          : Math.max(0, Number(item.outputTokens || 0) - Number(item.thinkingTokens || 0));
      const thinkingTok = Number(item.thinkingTokens || 0);

      refs.segBar.update({
        inputTokens: Number(item.inputTokens || 0),
        cacheReadTokens: Number(item.cacheReadTokens || 0),
        responseTokens: responseTok,
        thinkingTokens: thinkingTok,
      });

      patchText(refs.inVal, formatTokensPrecise(item.inputTokens || 0));
      patchText(refs.cacheVal, formatTokensPrecise(item.cacheReadTokens || 0));
      patchText(refs.outVal, formatTokensPrecise(responseTok));
      patchText(refs.thinkVal, formatTokensPrecise(thinkingTok));
      patchText(refs.callsVal, String(Number(item.calls || 0)));
    }

    let latestSlice = null;
    let isDirty = false;

    let lastRenderedUsage = '';

    /**
 * 5 
 */
    function renderConsumptionData(slice) {
      if (!slice) return;
      const cons = slice.consumption || {};
      const preset =
        slice.range !== 'custom' && cons.presets?.[slice.range]
          ? cons.presets[slice.range]
          : null;
      const acct = preset?.account || cons.account || {};
      const rangeInfo = cons.selectedRange || {};
      const dateSpan = formatDateSpanBadge(rangeInfo.startMs, rangeInfo.endMs);
      const now = new Date();
      const currentMonthIdx = now.getMonth();
      const monthlyYear = cons.monthlyYear || now.getFullYear();
      const locale = i18nStore.getState().locale;
      
      const signature = JSON.stringify([
        locale, slice.range, slice.customStartMs, slice.customEndMs, slice.modelDisplayMode,
        slice.showUpstreamModel, slice.orchestratorIdMode, dateSpan,
        preset?.label || rangeInfo.label, acct,
        cons.trendSeries, slice.modelBreakdown, cons.sourcesBreakdown,
        monthlyYear, currentMonthIdx, cons.monthlySeries,
      ]);
      if (signature === lastRenderedUsage) return;
      drawConsumptionData(slice, { cons, preset, acct, rangeInfo, dateSpan, currentMonthIdx, monthlyYear });
      lastRenderedUsage = signature;
    }

    function drawConsumptionData(slice, { cons, preset, acct, rangeInfo, dateSpan, currentMonthIdx, monthlyYear }) {
      timeFilterSwitch.setValue(slice.range);
      patchAttr(customRangeBar, 'hidden', slice.range !== 'custom');
      if (!hasUncommittedCustomDraft) {
        draftStartMs = slice.customStartMs;
        draftEndMs = slice.customEndMs;
        startPicker.setValue(draftStartMs);
        endPicker.setValue(draftEndMs);
      }

      // 1. 4
      patchText(dateSpanBadge, dateSpan);
      const totalTokens = Number(acct.totalTokens || 0);
      const inputTokens = Number(acct.inputTokens || 0);
      const cacheTokens = Number(acct.cacheReadTokens || 0);
      const outputTokens = Number(acct.outputTokens || 0);
      const responseTokens = Number(acct.responseTokens || 0);
      const thinkingTokens = Number(acct.thinkingTokens || 0);
      const costUsd = Number(acct.costUsd || 0);
      const savedCostUsd = Number(acct.savedCostUsd || 0);

      patchText(heroTotalTokens, formatTokensPrecise(totalTokens));
      patchText(heroTotalCalls, t('cons.callsCount', { calls: acct.calls || 0 }));
      patchText(heroCostUsd, formatUsd(costUsd));
      patchText(heroCostCny, formatCnyApprox(costUsd));

      patchText(cacheHitPctEl, `${Number(acct.cacheHitPct ?? 0).toFixed(1)}%`);
      patchText(cacheTokensEl, t('cons.cacheHitTokens', { tokens: formatTokensPrecise(cacheTokens) }));

      let inPct = 0;
      let cachePct = 0;
      let outPct = 0;
      if (totalTokens > 0) {
        const rawTenths = [
          (inputTokens / totalTokens) * 1000,
          (cacheTokens / totalTokens) * 1000,
          (outputTokens / totalTokens) * 1000,
        ];
        const floored = rawTenths.map((v) => Math.max(0, Math.floor(v)));
        const rem = Math.max(0, 1000 - (floored[0] + floored[1] + floored[2]));
        const order = [0, 1, 2].sort(
          (a, b) => rawTenths[b] - floored[b] - (rawTenths[a] - floored[a])
        );
        for (let k = 0; k < rem && k < 3; k++) {
          floored[order[k]] += 1;
        }
        inPct = +(floored[0] / 10).toFixed(1);
        cachePct = +(floored[1] / 10).toFixed(1);
        outPct = +(floored[2] / 10).toFixed(1);
      }

      patchText(inputSharePct, `${inPct}%`);
      patchText(inputMainTokens, formatTokensPrecise(inputTokens));
      patchText(inputSubText, t('cons.uncachedInput'));

      patchText(cacheSharePct, `${cachePct}%`);
      patchText(cacheMainTokens, formatTokensPrecise(cacheTokens));
      patchText(
        cacheSubText,
        t('cons.savedCost', {
          cost: formatUsd(savedCostUsd, { precise: savedCostUsd > 0 && savedCostUsd < 0.01 }),
        })
      );

      patchText(outputSharePct, `${outPct}%`);
      patchText(outputMainTokens, formatTokensPrecise(outputTokens));
      patchText(
        outputSubText,
        t('cons.replyAndThink', {
          resp: formatTokensPrecise(responseTokens),
          think: formatTokensPrecise(thinkingTokens),
        })
      );

      overviewSegBar.update({
        inputTokens,
        cacheReadTokens: cacheTokens,
        responseTokens,
        thinkingTokens,
      });

      // 2. SVG / GitHub >90
      const rangeBadgeText = isEnglishLocale()
        ? getConsumptionTimeRangeOptions().find((o) => o.value === slice.range)?.label ||
          t('cons.allTime')
        : preset?.label || rangeInfo.label || t('cons.allTime');
      patchText(trendRangeBadge, rangeBadgeText);
      const trendSeries = cons.trendSeries || [];
      const isHourlyTrend =
        trendSeries[0]?.granularity === 'hour' ||
        (trendSeries[0]?.label || '').includes(':');
      const isHeatmapTrend = !isHourlyTrend && trendSeries.length > HEATMAP_DAYS_THRESHOLD;
      patchText(
        trendGranularityHint,
        isHeatmapTrend
          ? t('cons.trendHeatmapHint', { days: trendSeries.length })
          : isHourlyTrend
            ? t('cons.trendPointsHintHourly', { points: trendSeries.length || 0 })
            : t('cons.trendPointsHintDaily', { points: trendSeries.length || 0 })
      );
      trendChart.update(trendSeries);

      // 3. Token
      const localeSig = i18nStore.getState().locale;
      const displaySettings = {
        modelDisplayMode: normalizeModelDisplayMode(
          slice.modelDisplayMode,
          slice.showUpstreamModel
        ),
        showUpstreamModel: Boolean(slice.showUpstreamModel),
        orchestratorIdMode: slice.orchestratorIdMode,
      };
      const models = mergeModelsByDisplayName(slice.modelBreakdown || [], displaySettings, {
        preferLabelInShort: true,
      }).sort((a, b) => (b.totalTokens || 0) - (a.totalTokens || 0));
      const modelsTotalTok = models.reduce((s, m) => s + Number(m.totalTokens || 0), 0);

      patchKeyedList(modelsListEl, models, {
        keyFn: (m) => m.displayText || m.label || m.shortName,
        sigFn: (m) =>
          `${localeSig}:${m.displayText}:${m.displayTitle}:${m.totalTokens}:${m.costUsd}:${m.unpricedCalls}:${m.calls}:${modelsTotalTok}`,
        createRow: createBreakdownItemRow,
        updateRow: (refs, m) =>
          updateBreakdownItemRow(
            refs,
            { ...m, label: m.displayText, title: m.displayTitle },
            modelsTotalTok,
            true
          ),
      });

      
      const sources = cons.sourcesBreakdown || [];
      const sourcesTotalTok = sources.reduce((s, x) => s + Number(x.totalTokens || 0), 0);
      patchKeyedList(sourcesListEl, sources, {
        keyFn: (s) => s.name,
        sigFn: (s) => `${localeSig}:${s.name}:${s.totalTokens}:${s.costUsd}:${s.unpricedCalls}:${s.calls}:${sourcesTotalTok}`,
        createRow: createBreakdownItemRow,
        updateRow: (refs, s) => updateBreakdownItemRow(refs, s, sourcesTotalTok, true),
      });

      // 5. 12 8%
      patchText(monthlyYearBadge, String(monthlyYear));
      const monthlySeries = cons.monthlySeries || [];
      const maxMonthTokens = Math.max(
        1,
        ...monthlySeries.map((m) => Number(m.totalTokens || 0))
      );

      for (let i = 0; i < 12; i++) {
        const col = monthlyCols[i];
        const m = monthlySeries[i] || { totalTokens: 0, costUsd: 0 };
        const mTot = Number(m.totalTokens || 0);
        const hasData = mTot > 0;

        patchClasses(col.monthLabel, { 'is-current': i === currentMonthIdx });
        patchAttr(col.stackWrap, 'hidden', !hasData);
        patchAttr(col.zeroDot, 'hidden', hasData);

        if (!hasData) {
          patchText(col.costText, '');
          patchText(col.tokText, '');
        } else {
          const cVal = Number(m.costUsd || 0);
          patchText(
            col.costText,
            cVal >= 10 ? `$${Math.round(cVal)}` : `$${cVal.toFixed(2)}`
          );
          patchText(col.tokText, formatTokensPrecise(mTot));

          const totalHeightPct = Math.max(8, Math.min(100, (mTot / maxMonthTokens) * 100));
          patchStyleVar(col.stackWrap, '--bar-h', `${totalHeightPct.toFixed(1)}%`);

          const inPctM = (Number(m.inputTokens || 0) / mTot) * 100;
          const cachePctM = (Number(m.cacheReadTokens || 0) / mTot) * 100;
          const outPctM = (Number(m.responseTokens || 0) / mTot) * 100;
          const thinkPctM = (Number(m.thinkingTokens || 0) / mTot) * 100;

          patchStyleVar(col.barIn, '--seg-h', `${inPctM.toFixed(1)}%`);
          patchStyleVar(col.barCache, '--seg-h', `${cachePctM.toFixed(1)}%`);
          patchStyleVar(col.barOut, '--seg-h', `${outPctM.toFixed(1)}%`);
          patchStyleVar(col.barThink, '--seg-h', `${thinkPctM.toFixed(1)}%`);
        }
      }

      viewScrollbar.refresh();
    }

    const unsub = telemetryStore.subscribe(
      (st) => ({
        range: st.selectedTimeRange,
        customStartMs: st.customStartMs,
        customEndMs: st.customEndMs,
        consumption: st.telemetry?.consumption,
        modelBreakdown: st.telemetry?.modelBreakdown,
        modelDisplayMode: normalizeModelDisplayMode(
          st.telemetry?.settings?.modelDisplayMode,
          st.telemetry?.settings?.showUpstreamModel
        ),
        showUpstreamModel: Boolean(st.telemetry?.settings?.showUpstreamModel),
        orchestratorIdMode: normalizeOrchestratorIdDisplayMode(
          st.telemetry?.settings?.orchestratorIdMode
        ),
      }),
      (slice) => {
        latestSlice = slice;
        if (getVisibleMonitorView() !== 'consumption') {
          isDirty = true;
          return;
        }
        isDirty = false;
        renderConsumptionData(slice);
      }
    );

    const unsubView = uiStore.subscribe(
      getVisibleMonitorView,
      (activeView) => {
        if (activeView === 'consumption' && isDirty) {
          isDirty = false;
          if (latestSlice) {
            renderConsumptionData(latestSlice);
          }
        }
      }
    );

    function syncStaticLocaleLabels() {
      timeFilterSwitch.setProps({
        ariaLabel: t('cons.rangeAria'),
        options: getConsumptionTimeRangeOptions(),
      });
      patchText(applyCustomBtnLabel, t('cons.applyFilter'));
      patchText(rangeToSpan, t('cons.rangeTo'));
      patchText(overviewTitleSpan, t('cons.overviewTitle'));
      patchText(totalTokensLabel, t('cons.totalTokens'));
      patchText(estCostLabel, t('cons.estCost'));
      patchText(cacheHitRateLabel, t('cons.cacheHitRate'));
      patchText(newInputLabel, t('cons.newInput'));
      patchText(cacheReadLabel, t('cons.cacheRead'));
      patchText(outputUsageLabel, t('cons.outputUsage'));
      patchText(trendTitleSpan, t('cons.trendTitle'));
      patchText(modelsTitleSpan, t('cons.topModels'));
      patchText(sourcesTitleSpan, t('cons.clientSources'));
      patchText(monthlyTitleSpan, t('cons.monthlyTitle'));
      for (let i = 0; i < 12; i++) {
        patchText(monthlyCols[i].monthLabel, t('cons.monthLabel', { m: i + 1 }));
      }
      patchText(legInputSpan, t('cons.legInput'));
      patchText(legCacheSpan, t('cons.legCache'));
      patchText(legOutputSpan, t('cons.legOutput'));
      patchText(legThinkingSpan, t('cons.legThinking'));
    }

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => {
        syncStaticLocaleLabels();
        if (getVisibleMonitorView() === 'consumption' && latestSlice) {
          isDirty = false;
          renderConsumptionData(latestSlice);
        } else {
          isDirty = true;
        }
      }
    );

    onCleanup(() => {
      unsub();
      unsubView();
      unsubI18n();
      trendChart.destroy?.();
      timeFilterSwitch.destroy();
      startPicker.destroy();
      endPicker.destroy();
      viewScrollbar.destroy();
    });

    return {
      el: viewScrollbar.el,
      refs: { timeFilterSwitch, startPicker, endPicker, viewScrollbar },
    };
  },
});

// --- src/views/StepsDetailView.js ---
/**
 * @fileoverview View 3: StepsDetailView ( ).
 * “ ” “ ” 
 * - `stepColumnRegistry.js` 2..12 
 * - 
 */


function mergeSelectedAgentUnits(units) {
  const combinedSteps = [];
  const modelMap = new Map();

  for (const ag of units) {
    if (!ag || typeof ag !== 'object') continue;
    if (Array.isArray(ag.recentSteps)) {
      for (const step of ag.recentSteps) combinedSteps.push(step);
    }
    const breakdown = Array.isArray(ag.modelBreakdown) ? ag.modelBreakdown : [];
    for (const m of breakdown) {
      if (!m || typeof m !== 'object') continue;
      const gk = getStepModelGroupKey(m);
      let acc = modelMap.get(gk);
      if (!acc) {
        acc = {
          label: m.label || gk,
          shortName: m.shortName || gk,
          rawModel: m.rawModel || '',
          upstreamName: m.upstreamName || m.upstreamModel || '',
          upstreamSet: new Set(
            Array.isArray(m.upstreamModels) ? m.upstreamModels.filter(Boolean) : []
          ),
          calls: 0,
          inputTokens: 0,
          cacheReadTokens: 0,
          outputTokens: 0,
          thinkingTokens: 0,
          responseTokens: 0,
          totalTokens: 0,
          costUsd: 0,
          unpricedCalls: 0,
          _speedWeightedSum: 0,
          _speedWeight: 0,
          _ttftWeightedSum: 0,
          _ttftWeight: 0,
        };
        if (acc.upstreamName) acc.upstreamSet.add(acc.upstreamName);
        modelMap.set(gk, acc);
      }
      if (!acc.upstreamName && (m.upstreamName || m.upstreamModel)) {
        acc.upstreamName = m.upstreamName || m.upstreamModel;
      }
      if (m.upstreamName) acc.upstreamSet.add(m.upstreamName);
      if (Array.isArray(m.upstreamModels)) {
        for (const u of m.upstreamModels) {
          if (u) acc.upstreamSet.add(u);
        }
      }
      const calls = Math.max(0, Number(m.calls || 0));
      const inTok = Math.max(0, Number(m.inputTokens || 0));
      const cacheTok = Math.max(0, Number(m.cacheReadTokens || 0));
      const outTok = Math.max(0, Number(m.outputTokens || 0));
      const thinkTok = Math.max(0, Number(m.thinkingTokens || 0));
      const respTok =
        m.responseTokens != null
          ? Math.max(0, Number(m.responseTokens))
          : Math.max(0, outTok - thinkTok);
      const totTok = Math.max(0, Number(m.totalTokens ?? inTok + cacheTok + outTok));
      const costUsd = Number.isFinite(Number(m.costUsd)) ? Math.max(0, Number(m.costUsd)) : 0;
      const unpricedCalls = Math.max(0, Number(m.unpricedCalls || 0));

      acc.calls += calls;
      acc.inputTokens += inTok;
      acc.cacheReadTokens += cacheTok;
      acc.outputTokens += outTok;
      acc.thinkingTokens += thinkTok;
      acc.responseTokens += respTok;
      acc.totalTokens += totTok;
      acc.costUsd += costUsd;
      acc.unpricedCalls += unpricedCalls;

      if (Number.isFinite(Number(m.avgTokPerSec)) && Number(m.avgTokPerSec) > 0) {
        const w = Math.max(1, outTok || calls || 1);
        acc._speedWeightedSum += Number(m.avgTokPerSec) * w;
        acc._speedWeight += w;
      }
      if (
        m.avgTtftSec != null &&
        Number.isFinite(Number(m.avgTtftSec)) &&
        Number(m.avgTtftSec) >= 0
      ) {
        const w = Math.max(1, calls || 1);
        acc._ttftWeightedSum += Number(m.avgTtftSec) * w;
        acc._ttftWeight += w;
      }
    }
  }

  combinedSteps.sort(
    (a, b) =>
      (Number(b?.createdAtMs) || 0) - (Number(a?.createdAtMs) || 0) ||
      (Number(b?.agentIndex) || 0) - (Number(a?.agentIndex) || 0) ||
      (Number(b?.stepIndex) || 0) - (Number(a?.stepIndex) || 0)
  );

  const mergedModels = Array.from(modelMap.values())
    .map((acc) => {
      const promptTok = acc.inputTokens + acc.cacheReadTokens;
      return {
        label: acc.label,
        shortName: acc.shortName,
        rawModel: acc.rawModel,
        upstreamName: acc.upstreamName,
        upstreamModels: Array.from(acc.upstreamSet),
        calls: acc.calls,
        inputTokens: acc.inputTokens,
        cacheReadTokens: acc.cacheReadTokens,
        outputTokens: acc.outputTokens,
        thinkingTokens: acc.thinkingTokens,
        responseTokens: acc.responseTokens,
        totalTokens: acc.totalTokens,
        costUsd: +acc.costUsd.toFixed(6),
        unpricedCalls: acc.unpricedCalls,
        avgTokPerSec:
          acc._speedWeight > 0 ? +(acc._speedWeightedSum / acc._speedWeight).toFixed(1) : null,
        avgTtftSec:
          acc._ttftWeight > 0 ? +(acc._ttftWeightedSum / acc._ttftWeight).toFixed(1) : null,
        cacheHitPct: promptTok > 0 ? +((acc.cacheReadTokens / promptTok) * 100).toFixed(1) : 0,
      };
    })
    .sort((a, b) => b.totalTokens - a.totalTokens || b.calls - a.calls);

  return { steps: combinedSteps, models: mergedModels };
}

function getLineMetricSwitchOptions() {
  return [
    { value: 'totalTokens', label: t('steps.metricTotalTokens') },
    { value: 'context', label: t('steps.metricContext') },
    { value: 'tps', label: t('steps.metricTps') },
    { value: 'ttft', label: t('steps.metricTtft') },
    { value: 'cost', label: t('steps.metricCost') },
  ];
}

function getFitMetricSwitchOptions() {
  return [
    { value: 'tps', label: t('steps.metricTps') },
    { value: 'ttft', label: t('steps.metricTtft') },
    { value: 'cache', label: t('steps.metricCache') },
    { value: 'cost', label: t('steps.metricCost') },
  ];
}

const StepsDetailView = defineComponent({
  name: 'StepsDetailView',
  setup({ onCleanup }) {
    let selectedAgentScopes = [uiStore.getState().selectedAgentScope || 'all'];
    let lastSyncedUiScope = uiStore.getState().selectedAgentScope || 'all';
    let selectedTableModels = ['__all__'];
    let selectedLineModels = ['__all__'];

    function applyAgentScopesSelection(nextScopes) {
      selectedAgentScopes = nextScopes;
      const mappedSingle =
        nextScopes.length === 1 && nextScopes[0] !== 'all' ? nextScopes[0] : 'all';
      const prevUiScope = uiStore.getState().selectedAgentScope;
      lastSyncedUiScope = mappedSingle;
      if (prevUiScope !== mappedSingle) {
        uiStore.setState({
          selectedAgentScope: mappedSingle,
          ...(mappedSingle === 'all' ? { ctxInspectorAgentId: 'auto' } : {}),
        });
      } else if (latestSlice) {
        renderStepsData(latestSlice);
      }
    }

    const inlineScopeSelect = CustomSelect({
      multiple: true,
      allValue: 'all',
      collapseAll: true,
      multiUnit: t('steps.unitAgent'),
      modelValue: selectedAgentScopes,
      icon: 'layers',
      placeholder: t('steps.allAgents'),
      className: 'steps-inline-scope-select',
      options: [{ value: 'all', label: t('steps.allAgents') }],
      onUpdateModelValue: (nextScopes) => {
        if (!Array.isArray(nextScopes) || nextScopes.length === 0) return;
        applyAgentScopesSelection(nextScopes);
      },
    });
    inlineScopeSelect.el.setAttribute('hidden', '');

    const stepsModelSelect = CustomSelect({
      multiple: true,
      allValue: '__all__',
      collapseAll: false,
      multiUnit: t('steps.unitModel'),
      modelValue: selectedTableModels,
      placeholder: t('steps.allModels'),
      className: 'steps-inline-model-select',
      options: [{ value: '__all__', label: t('steps.allModels') }],
      onUpdateModelValue: (nextModels) => {
        if (!Array.isArray(nextModels) || nextModels.length === 0) return;
        selectedTableModels = nextModels;
        if (latestSlice) renderStepsData(latestSlice);
      },
    });
    stepsModelSelect.el.setAttribute('hidden', '');

    const subTabSwitch = SegmentedControl({
      ariaLabel: t('steps.title'),
      modelValue: uiStore.getState().stepsSubTab,
      options: [
        { value: 'steps', label: t('steps.tabSteps', { count: 0 }) },
        { value: 'models', label: t('steps.tabModels') },
      ],
      onUpdateModelValue: (nextTab) => {
        uiStore.setState({ stepsSubTab: nextTab });
      },
    });

    // --- 1 `StepTableWidget` ---
    const stepTableWidget = StepTableWidget({
      onSelectAgentScopes: applyAgentScopesSelection,
    });
    const {
      stepsTablePane,
      stepsTableEl,
      stepsTheadRow,
      stepsTbody,
      turnTipEl,
      hideTurnTip,
      syncTableHeaderColumns,
      renderStepTable,
    } = stepTableWidget.refs;
    const stepsScroll = CustomScrollbar({
      contentEl: stepsTablePane,
      className: 'table-scroll-host',
    });

    // --- 2 ---
    let selectedLineMetric = 'totalTokens';
    let selectedFitMetric = 'tps';

    let fitLockedCascadeId = null;
    let fitLockedModelKeys = [];
    let fitPinnedWhileVisible = false;
    let fitUserPicked = false;

    const lineTitleEl = h('span', { className: 'sstep-card-title', text: t('steps.lineTitle') });
    const lineSummaryBadge = h('span', {
      className: 'cons-badge text-mono',
      text: t('header.convMetaSteps', { count: 0 }),
    });
    const lineModelSelect = CustomSelect({
      multiple: true,
      allValue: '__all__',
      collapseAll: false,
      multiUnit: t('steps.unitModel'),
      modelValue: selectedLineModels,
      placeholder: t('steps.allModels'),
      className: 'sstep-fit-model-select sstep-line-model-select',
      options: [{ value: '__all__', label: t('steps.allModels') }],
      onUpdateModelValue: (nextModels) => {
        if (!Array.isArray(nextModels) || nextModels.length === 0) return;
        selectedLineModels = nextModels;
        if (latestSlice) renderStepsData(latestSlice);
      },
    });
    lineModelSelect.el.setAttribute('hidden', '');

    const lineMetricSwitch = SegmentedControl({
      ariaLabel: t('steps.lineTitle'),
      modelValue: selectedLineMetric,
      options: getLineMetricSwitchOptions(),
      onUpdateModelValue: (nextMetric) => {
        selectedLineMetric = nextMetric;
        if (latestSlice) renderStepsData(latestSlice);
      },
    });
    const sessionLineChart = createSessionLineChart();
    const sessionLineCard = h('div', { className: 'sstep-card sstep-line-card' }, [
      h('div', { className: 'sstep-card-head' }, [
        h('div', { className: 'sstep-card-title-group' }, [lineTitleEl, lineSummaryBadge]),
        h('div', { className: 'sstep-fit-controls' }, [
          lineModelSelect.el,
          lineMetricSwitch.el,
        ]),
      ]),
      sessionLineChart.el,
    ]);

    const fitTitleEl = h('span', { className: 'sstep-card-title', text: t('steps.fitTitle') });
    const fitSummaryBadge = h('span', {
      className: 'cons-badge text-mono',
      text: t('header.convMetaSteps', { count: 0 }),
    });
    const fitModelSelect = CustomSelect({
      multiple: true,
      allValue: '__all__',
      collapseAll: false,
      multiUnit: t('steps.unitModel'),
      modelValue: ['__all__'],
      placeholder: t('steps.selectModel'),
      className: 'sstep-fit-model-select',
      options: [{ value: '__all__', label: t('steps.allModels') }],
      onUpdateModelValue: (nextModelKeys) => {
        if (!Array.isArray(nextModelKeys) || nextModelKeys.length === 0) return;
        fitLockedModelKeys = nextModelKeys;
        fitUserPicked = true;
        fitPinnedWhileVisible = true;
        if (latestSlice) renderStepsData(latestSlice);
      },
    });
    fitModelSelect.el.setAttribute('hidden', '');

    const fitMetricSwitch = SegmentedControl({
      ariaLabel: t('steps.fitTitle'),
      modelValue: selectedFitMetric,
      options: getFitMetricSwitchOptions(),
      onUpdateModelValue: (nextMetric) => {
        selectedFitMetric = nextMetric;
        if (latestSlice) renderStepsData(latestSlice);
      },
    });
    const modelFitChart = createModelFitChart();
    const modelFitCard = h('div', { className: 'sstep-card sstep-fit-card' }, [
      h('div', { className: 'sstep-card-head' }, [
        h('div', { className: 'sstep-card-title-group' }, [fitTitleEl, fitSummaryBadge]),
        h('div', { className: 'sstep-fit-controls' }, [fitModelSelect.el, fitMetricSwitch.el]),
      ]),
      modelFitChart.el,
    ]);

    const modelsSectionTitleEl = h('span', {
      className: 'sstep-card-title',
      text: t('steps.modelsTitle'),
    });
    const modelsSummaryMeta = h('span', {
      className: 'cons-badge text-mono',
      text: t('cons.callsCount', { calls: 0 }),
    });
    const modelsEmptyEl = h('div', {
      className: 'smodel-empty text-muted',
      text: t('steps.modelsEmpty'),
    });
    const modelsListEl = h('div', { className: 'smodel-list' });
    const modelsSummarySection = h('div', { className: 'smodel-section' }, [
      h('div', { className: 'smodel-section-head' }, [modelsSectionTitleEl, modelsSummaryMeta]),
      modelsEmptyEl,
      modelsListEl,
    ]);

    const modelsAnalyticsPane = h('div', { className: 'table-viewport models-analytics-pane' }, [
      sessionLineCard,
      modelFitCard,
      modelsSummarySection,
    ]);
    const modelsScroll = CustomScrollbar({
      contentEl: modelsAnalyticsPane,
      className: 'table-scroll-host',
    });
    modelsScroll.el.setAttribute('hidden', '');

    const panelTitleTextEl = h('span', { text: t('steps.title') });
    const panelEl = h(
      'section',
      {
        className: 'panel',
        style: 'flex: 1; min-height: 0; display: flex; flex-direction: column; position: relative;',
      },
      [
        h('div', { className: 'panel-header steps-panel-header' }, [
          h('span', { className: 'panel-title steps-panel-title' }, [
            createSvgIcon('table', { size: 13 }),
            panelTitleTextEl,
          ]),
          h('div', { className: 'steps-header-controls' }, [
            inlineScopeSelect.el,
            stepsModelSelect.el,
            subTabSwitch.el,
          ]),
        ]),
        stepsScroll.el,
        modelsScroll.el,
        turnTipEl,
      ]
    );
    stepTableWidget.refs.setBoundsElGetter(() => panelEl);

    const rootEl = h('div', { className: 'view-pane' }, [panelEl]);

    let latestSlice = null;
    let isDirty = false;

    function resolveDefaultActiveModelKey(scopedConv, chronoSteps, models, availableModelKeys) {
      const activeCand = getStepModelGroupKey({
        modelLabel: scopedConv?.activeModelLabel,
        modelShort: scopedConv?.activeModelShort,
      });
      if (
        activeCand &&
        activeCand !== 'Unknown Model' &&
        activeCand !== t('fmt.unknownModel') &&
        availableModelKeys.has(activeCand)
      ) {
        return activeCand;
      }
      for (let i = chronoSteps.length - 1; i >= 0; i--) {
        const st = chronoSteps[i];
        if (!st || st.isCompactionStep) continue;
        const gk = getStepModelGroupKey(st);
        if (gk && availableModelKeys.has(gk)) return gk;
      }
      if (chronoSteps.length > 0) {
        const gk = getStepModelGroupKey(chronoSteps[chronoSteps.length - 1]);
        if (gk && availableModelKeys.has(gk)) return gk;
      }
      if (models.length > 0) {
        const firstKey = getStepModelGroupKey(models[0]);
        if (firstKey && availableModelKeys.has(firstKey)) return firstKey;
      }
      return '__all__';
    }

    function normalizeMultiModelSelection(rawSelection, availableModelKeys) {
      if (availableModelKeys.size <= 1) return ['__all__'];
      const arr = Array.isArray(rawSelection) ? rawSelection : [];
      if (arr.length === 0 || arr.includes('__all__')) return ['__all__'];
      const valid = Array.from(new Set(arr.filter((k) => availableModelKeys.has(k))));
      if (valid.length === 0) return ['__all__'];
      return valid;
    }

    function refreshStaticLocaleLabels() {
      patchText(panelTitleTextEl, t('steps.title'));
      patchText(lineTitleEl, t('steps.lineTitle'));
      patchText(fitTitleEl, t('steps.fitTitle'));
      patchText(modelsSectionTitleEl, t('steps.modelsTitle'));
      patchText(modelsEmptyEl, t('steps.modelsEmpty'));
      lineMetricSwitch.setProps({
        modelValue: selectedLineMetric,
        options: getLineMetricSwitchOptions(),
      });
      fitMetricSwitch.setProps({
        modelValue: selectedFitMetric,
        options: getFitMetricSwitchOptions(),
      });
      const colKeys = normalizeClientStepColumns(latestSlice?.stepTableColumns);
      syncTableHeaderColumns(colKeys);
      if (!latestSlice) {
        subTabSwitch.setProps({
          modelValue: uiStore.getState().stepsSubTab,
          options: [
            { value: 'steps', label: t('steps.tabSteps', { count: 0 }) },
            { value: 'models', label: t('steps.tabModels') },
          ],
        });
      }
    }

    function renderStepsData(slice) {
      if (!slice) return;
      const uiSt = uiStore.getState();
      const locale = getEffectiveLocale();

      const currentCid = String(slice.cascadeId || slice.activeConversation?.cascadeId || '');
      if (currentCid !== fitLockedCascadeId) {
        if (fitLockedCascadeId !== null) {
          selectedAgentScopes = [uiSt.selectedAgentScope || 'all'];
          lastSyncedUiScope = uiSt.selectedAgentScope || 'all';
          selectedTableModels = ['__all__'];
          selectedLineModels = ['__all__'];
        }
        fitLockedCascadeId = currentCid;
        fitUserPicked = false;
        fitPinnedWhileVisible = false;
        fitLockedModelKeys = [];
      }

      const baseScope = resolveScopedConversation(
        { activeConversation: slice.activeConversation },
        'all',
        uiSt.ctxInspectorAgentId,
        true
      );
      const { hasSubagents, agents, subagents, mainAgent, aggregated } = baseScope;

      let effectiveScopes = ['main'];
      let isMergedMultiAgents = false;
      let steps = [];
      let models = [];
      let activeModelSource = baseScope.scopedConv;

      patchAttr(inlineScopeSelect.el, 'hidden', !hasSubagents);
      if (hasSubagents) {
        const validAgentIds = ['main', ...subagents.map((s) => s.agentId)];
        const validSet = new Set(validAgentIds);
        if (selectedAgentScopes.length === 0 || selectedAgentScopes.includes('all')) {
          effectiveScopes = ['all'];
        } else {
          const filtered = selectedAgentScopes.filter((id) => validSet.has(id));
          effectiveScopes =
            filtered.length === 0 || filtered.length >= validAgentIds.length
              ? ['all']
              : filtered;
        }
        selectedAgentScopes = effectiveScopes;

        const scopeOpts = [
          {
            value: 'all',
            label: t('steps.allAgents'),
            meta: t('header.convMetaSteps', { count: aggregated?.stepCount ?? 0 }),
          },
          {
            value: 'main',
            label: t('fmt.mainAgent'),
            meta: t('header.convMetaSteps', { count: mainAgent?.stepCount ?? 0 }),
          },
          ...subagents.map((s) => ({
            value: s.agentId,
            label: formatAgentLabel(s),
            meta: t('header.convMetaSteps', { count: s.stepCount || 0 }),
          })),
        ];
        inlineScopeSelect.setProps({
          modelValue: effectiveScopes,
          options: scopeOpts,
          placeholder: t('steps.allAgents'),
          multiUnit: t('steps.unitAgent'),
        });

        if (effectiveScopes[0] === 'all') {
          steps = aggregated?.recentSteps || [];
          models = aggregated?.modelBreakdown || [];
          isMergedMultiAgents = true;
          activeModelSource = aggregated;
        } else if (effectiveScopes.length === 1) {
          const targetId = effectiveScopes[0];
          const unit =
            targetId === 'main'
              ? mainAgent
              : agents.find((a) => a.agentId === targetId) || mainAgent;
          steps = unit?.recentSteps || [];
          models = unit?.modelBreakdown || [];
          isMergedMultiAgents = false;
          activeModelSource = unit;
        } else {
          const scopeSet = new Set(effectiveScopes);
          const selectedUnits = agents.filter((a) =>
            scopeSet.has(a.isMain ? 'main' : a.agentId)
          );
          const merged = mergeSelectedAgentUnits(selectedUnits);
          steps = merged.steps;
          models = merged.models;
          isMergedMultiAgents = true;
          activeModelSource =
            selectedUnits.find((a) => a.isRunning) || selectedUnits[0] || aggregated;
        }
      } else {
        inlineScopeSelect.close();
        steps = slice.recentSteps || [];
        models = slice.sessionModelBreakdown || [];
      }

      const displaySettings = {
        modelDisplayMode: normalizeModelDisplayMode(
          slice.modelDisplayMode,
          slice.showUpstreamModel
        ),
        showUpstreamModel: Boolean(slice.showUpstreamModel),
        orchestratorIdMode: slice.orchestratorIdMode,
      };

      const showAgentPrefix = isMergedMultiAgents;
      const showModels = uiSt.stepsSubTab === 'models';
      const chronoSteps = toChronologicalSteps(steps, isMergedMultiAgents);

      const stepTtftFallbackMap = new Map();
      const stepModelOptionMap = new Map();
      for (const st of chronoSteps) {
        const gk = getStepModelGroupKey(st);
        if (!stepModelOptionMap.has(gk)) {
          const disp = resolveModelDisplayInfo(st, displaySettings, { fallback: gk });
          stepModelOptionMap.set(gk, {
            label: disp.text.replace(/·Compact\s*$/iu, '').trim() || gk,
            calls: 0,
          });
        }
        stepModelOptionMap.get(gk).calls += 1;

        if (showModels && !st.isCompactionStep && Number.isFinite(st.ttftSec) && st.ttftSec >= 0) {
          const prev = stepTtftFallbackMap.get(gk) || { sum: 0, count: 0 };
          prev.sum += Number(st.ttftSec);
          prev.count += 1;
          stepTtftFallbackMap.set(gk, prev);
        }
      }

      const availableModelKeys = new Set();
      const modelColorByGroup = new Map();
      const perModelOptions = [];
      for (const m of models) {
        const gk = getStepModelGroupKey(m);
        if (availableModelKeys.has(gk)) continue;
        availableModelKeys.add(gk);
        modelColorByGroup.set(
          gk,
          MODEL_COLOR_VARS[(availableModelKeys.size - 1) % MODEL_COLOR_VARS.length]
        );
        const disp = resolveModelDisplayInfo(m, displaySettings, {
          preferLabelInShort: false,
          fallback: gk,
        });
        perModelOptions.push({
          value: gk,
          label: disp.text.replace(/·Compact\s*$/iu, '').trim() || gk,
          meta: t('header.convMetaSteps', { count: Number(m.calls || 0) }),
        });
      }
      for (const [gk, info] of stepModelOptionMap.entries()) {
        if (!availableModelKeys.has(gk)) {
          availableModelKeys.add(gk);
          modelColorByGroup.set(
            gk,
            MODEL_COLOR_VARS[(availableModelKeys.size - 1) % MODEL_COLOR_VARS.length]
          );
          perModelOptions.push({
            value: gk,
            label: info.label,
            meta: t('header.convMetaSteps', { count: info.calls }),
          });
        }
      }

      const hasMultipleModels = availableModelKeys.size > 1;
      const modelSelectOptions = [
        {
          value: '__all__',
          label: t('steps.allModels'),
          meta: t('header.convMetaSteps', { count: steps.length }),
        },
        ...perModelOptions,
      ];

      // 1. “ ”
      selectedTableModels = normalizeMultiModelSelection(
        selectedTableModels,
        availableModelKeys
      );
      const showStepsModelFilter = uiSt.stepsSubTab === 'steps' && hasMultipleModels;
      patchAttr(stepsModelSelect.el, 'hidden', !showStepsModelFilter);
      if (hasMultipleModels) {
        stepsModelSelect.setProps({
          modelValue: selectedTableModels,
          options: modelSelectOptions,
          placeholder: t('steps.allModels'),
          multiUnit: t('steps.unitModel'),
        });
        if (!showStepsModelFilter) stepsModelSelect.close();
      } else {
        stepsModelSelect.close();
      }

      const tableModelFilterSet = selectedTableModels.includes('__all__')
        ? null
        : new Set(selectedTableModels);
      const tableSteps = tableModelFilterSet
        ? steps.filter((st) => tableModelFilterSet.has(getStepModelGroupKey(st)))
        : steps;

      const stepsTabLabel =
        tableSteps.length !== steps.length
          ? t('steps.tabStepsFiltered', {
              filtered: tableSteps.length,
              total: steps.length,
            })
          : t('steps.tabSteps', { count: steps.length });

      subTabSwitch.setProps({
        options: [
          { value: 'steps', label: stepsTabLabel },
          { value: 'models', label: t('steps.tabModels') },
        ],
      });

      if (!showModels) {
        const colKeys = normalizeClientStepColumns(slice.stepTableColumns);
        renderStepTable(tableSteps, slice.cascadeId, colKeys, locale, {
          effectiveScopes,
          hasSubagents,
          isMergedMultiAgents,
          showStepTurnRail: slice.showStepTurnRail === true,
          showStepAgentBadge: slice.showStepAgentBadge !== false,
          showStepSpeedColor: slice.showStepSpeedColor === true,
          stepTokenComboFormat: slice.stepTokenComboFormat,
          displaySettings,
        });
        stepsScroll.refresh();
      }

      // 2. “ ”
      selectedLineModels = normalizeMultiModelSelection(
        selectedLineModels,
        availableModelKeys
      );

      // 3. “ ”
      const defaultActiveModelKey = resolveDefaultActiveModelKey(
        activeModelSource,
        chronoSteps,
        models,
        availableModelKeys
      );
      const sanitizedLocked = fitLockedModelKeys.includes('__all__')
        ? ['__all__']
        : Array.from(new Set(fitLockedModelKeys.filter((k) => availableModelKeys.has(k))));

      if (!showModels) {
        fitPinnedWhileVisible = false;
      }
      if ((!fitPinnedWhileVisible && !fitUserPicked) || sanitizedLocked.length === 0) {
        fitLockedModelKeys = [defaultActiveModelKey];
      } else {
        fitLockedModelKeys = sanitizedLocked;
      }
      if (!showModels) return;
      if (availableModelKeys.size > 0) fitPinnedWhileVisible = true;

      patchAttr(lineModelSelect.el, 'hidden', !hasMultipleModels);
      if (hasMultipleModels) {
        lineModelSelect.setProps({
          modelValue: selectedLineModels,
          options: modelSelectOptions,
          placeholder: t('steps.allModels'),
          multiUnit: t('steps.unitModel'),
        });
      } else {
        lineModelSelect.close();
      }

      const lineRes = sessionLineChart.update({
        steps: chronoSteps,
        modelGroupKey: selectedLineModels[0] || '__all__',
        modelGroupKeys: selectedLineModels,
        modelColorByGroup,
        metric: selectedLineMetric,
        showAgentPrefix,
        displaySettings,
      });
      patchText(lineSummaryBadge, lineRes.summaryBadge);

      const effectiveFitModelKeys =
        availableModelKeys.size === 0
          ? ['__all__']
          : !hasMultipleModels
            ? [Array.from(availableModelKeys)[0]]
            : fitLockedModelKeys.length > 0
              ? fitLockedModelKeys
              : [defaultActiveModelKey];

      patchAttr(fitModelSelect.el, 'hidden', !hasMultipleModels);
      if (hasMultipleModels) {
        fitModelSelect.setProps({
          modelValue: effectiveFitModelKeys,
          options: modelSelectOptions,
          placeholder: t('steps.selectModel'),
          multiUnit: t('steps.unitModel'),
        });
      } else {
        fitModelSelect.close();
      }

      const fitRes = modelFitChart.update({
        steps: chronoSteps,
        modelGroupKey: effectiveFitModelKeys[0] || '__all__',
        modelGroupKeys: effectiveFitModelKeys,
        modelColorByGroup,
        metric: selectedFitMetric,
        showAgentPrefix,
        displaySettings,
      });
      patchText(fitSummaryBadge, fitRes.summaryBadge);

      
      const displayModels = mergeModelsByDisplayName(models, displaySettings, { fallback: '—' });
      let sumCalls = 0;
      let sumTokens = 0;
      let sumCost = 0;
      let sumUnpriced = 0;
      for (const m of displayModels) {
        sumCalls += Math.max(0, Number(m.calls || 0));
        sumTokens += Math.max(0, Number(m.totalTokens || 0));
        sumUnpriced += Math.max(0, Number(m.unpricedCalls || 0));
        if (Number.isFinite(Number(m.costUsd))) {
          sumCost += Math.max(0, Number(m.costUsd));
        }
      }

      if (displayModels.length === 0) {
        patchText(modelsSummaryMeta, t('cons.callsCount', { calls: 0 }));
      } else {
        const modelCountPart =
          displayModels.length > 1
            ? t('steps.modelsSummaryPrefix', { count: displayModels.length })
            : '';
        const isAllUnpricedSum = sumCalls > 0 && sumUnpriced >= sumCalls && !(sumCost > 0);
        patchText(
          modelsSummaryMeta,
          `${modelCountPart}${t('cons.callsCount', { calls: sumCalls })} · ${formatTokens(sumTokens)} · ${formatUsd(
            isAllUnpricedSum ? null : sumCost,
            {
              precise: sumCost > 0 && sumCost < 0.1,
            }
          )}`
        );
      }
      patchAttr(modelsEmptyEl, 'hidden', displayModels.length > 0);
      patchAttr(modelsListEl, 'hidden', displayModels.length === 0);

      const isFitPooledAll = effectiveFitModelKeys.includes('__all__');
      const fitActiveKeySet = new Set(isFitPooledAll ? [] : effectiveFitModelKeys);

      patchKeyedList(modelsListEl, displayModels, {
        keyFn: (m) => m.displayText || m.label || m.shortName,
        sigFn: (m) => {
          const gk = getStepModelGroupKey(m);
          const fbTtft = stepTtftFallbackMap.get(gk);
          const avgTtft =
            m.avgTtftSec != null
              ? m.avgTtftSec
              : fbTtft && fbTtft.count > 0
                ? +(fbTtft.sum / fbTtft.count).toFixed(1)
                : null;
          const cardGroupKeys =
            Array.isArray(m.sourceLabels) && m.sourceLabels.length > 0
              ? m.sourceLabels.map((lbl) => getStepModelGroupKey({ label: lbl }))
              : [gk];
          const isActiveFit =
            hasMultipleModels && cardGroupKeys.some((k) => fitActiveKeySet.has(k));
          return `${locale}:${m.displayText}:${m.displayTitle}:${m.calls}:${sumCalls}:${displayModels.length}:${m.avgTokPerSec}:${avgTtft}:${m.cacheHitPct}:${m.inputTokens}:${m.cacheReadTokens}:${m.thinkingTokens}:${m.responseTokens}:${m.totalTokens}:${m.costUsd}:${m.unpricedCalls}:${isActiveFit}:${hasMultipleModels}`;
        },
        createRow: () => {
          const nameEl = h('strong', { className: 'smodel-name' });
          const callsPillEl = h('span', { className: 'smodel-calls-pill text-mono' });
          const tokEl = h('span', { className: 'smodel-tok text-mono' });
          const costEl = h('strong', { className: 'smodel-cost text-mono' });
          const segBar = createFourSegmentBar();
          segBar.el.classList.add('smodel-seg-bar');

          const perfEl = h('span', { className: 'smodel-perf text-mono' });
          const splitEl = h('span', { className: 'smodel-split text-mono' });

          const cardEl = h('div', { className: 'smodel-card' }, [
            h('div', { className: 'smodel-head' }, [
              h('div', { className: 'smodel-ident' }, [nameEl, callsPillEl]),
              h('div', { className: 'smodel-totals' }, [tokEl, costEl]),
            ]),
            segBar.el,
            h('div', { className: 'smodel-foot' }, [perfEl, splitEl]),
          ]);

          return {
            el: cardEl,
            refs: { nameEl, callsPillEl, tokEl, costEl, segBar, perfEl, splitEl },
          };
        },
        updateRow: (refs, m, _idx, cardEl) => {
          const gk = getStepModelGroupKey(m);
          const cardGroupKeys =
            Array.isArray(m.sourceLabels) && m.sourceLabels.length > 0
              ? Array.from(
                  new Set(m.sourceLabels.map((lbl) => getStepModelGroupKey({ label: lbl })))
                )
              : [gk];
          const dispText = m.displayText || '—';
          const dispTitle = m.displayTitle || dispText;
          patchText(refs.nameEl, dispText);
          patchAttr(refs.nameEl, 'title', dispTitle);

          const calls = Math.max(0, Number(m.calls || 0));
          const callSharePct = sumCalls > 0 ? Math.round((calls / sumCalls) * 100) : 0;
          patchText(
            refs.callsPillEl,
            displayModels.length > 1
              ? t('steps.modelCallsShare', { calls, pct: callSharePct })
              : t('steps.modelCallsOnly', { calls })
          );

          const inTok = Math.max(0, Number(m.inputTokens || 0));
          const cacheTok = Math.max(0, Number(m.cacheReadTokens || 0));
          const outTok = Math.max(0, Number(m.outputTokens || 0));
          const thinkTok = Math.max(0, Number(m.thinkingTokens || 0));
          const respTok =
            m.responseTokens != null
              ? Math.max(0, Number(m.responseTokens))
              : Math.max(0, outTok - thinkTok);

          patchText(refs.tokEl, formatTokens(m.totalTokens || 0));
          const costNum = Number(m.costUsd || 0);
          const isAllUnpriced =
            calls > 0 && Number(m.unpricedCalls || 0) >= calls && !(costNum > 0);
          patchText(
            refs.costEl,
            formatUsd(isAllUnpriced ? null : costNum, { precise: costNum > 0 && costNum < 0.1 })
          );

          refs.segBar.update({
            inputTokens: inTok,
            cacheReadTokens: cacheTok,
            responseTokens: respTok,
            thinkingTokens: thinkTok,
          });

          const fbTtft = stepTtftFallbackMap.get(gk);
          const resolvedAvgTtft =
            m.avgTtftSec != null
              ? Number(m.avgTtftSec)
              : fbTtft && fbTtft.count > 0
                ? fbTtft.sum / fbTtft.count
                : null;
          const promptTok = inTok + cacheTok;
          const resolvedCachePct =
            m.cacheHitPct != null
              ? Number(m.cacheHitPct)
              : promptTok > 0
                ? +((cacheTok / promptTok) * 100).toFixed(1)
                : 0;

          patchText(
            refs.perfEl,
            t('steps.modelPerfFoot', {
              tps: formatMetric(m.avgTokPerSec, ' tok/s'),
              ttft: formatMetric(resolvedAvgTtft, 's'),
              cache: resolvedCachePct,
            })
          );
          patchText(
            refs.splitEl,
            t('steps.modelSplitFoot', {
              inTok: formatTokens(inTok),
              cacheTok: formatTokens(cacheTok),
              thinkTok: formatTokens(thinkTok),
              respTok: formatTokens(respTok),
            })
          );

          const isActiveFit =
            hasMultipleModels && cardGroupKeys.some((k) => fitActiveKeySet.has(k));
          patchClasses(cardEl, { 'is-fit-active': isActiveFit });
          patchAttr(
            cardEl,
            'title',
            !hasMultipleModels
              ? dispTitle
              : isActiveFit
                ? t('steps.fitActiveCardTitle', { title: dispTitle })
                : t('steps.fitInactiveCardTitle', { text: dispText })
          );
          cardEl.onclick = (e) => {
            if (!hasMultipleModels) return;
            if (e && (e.ctrlKey || e.metaKey || e.shiftKey) && !isFitPooledAll) {
              const cardSet = new Set(cardGroupKeys);
              const next = isActiveFit
                ? effectiveFitModelKeys.filter((k) => !cardSet.has(k))
                : Array.from(new Set([...effectiveFitModelKeys, ...cardGroupKeys]));
              fitLockedModelKeys = next.length > 0 ? next : [...cardGroupKeys];
              fitUserPicked = true;
              fitPinnedWhileVisible = true;
              if (latestSlice) renderStepsData(latestSlice);
              return;
            }
            const isAlreadySole =
              !isFitPooledAll &&
              effectiveFitModelKeys.length === cardGroupKeys.length &&
              cardGroupKeys.every((k) => fitActiveKeySet.has(k));
            if (!isAlreadySole || !fitUserPicked) {
              fitLockedModelKeys = [...cardGroupKeys];
              fitUserPicked = true;
              fitPinnedWhileVisible = true;
              if (latestSlice) renderStepsData(latestSlice);
            }
          };
        },
      });

      modelsScroll.refresh();
    }

    const unsubUi = uiStore.subscribe(
      (st) => st.stepsSubTab,
      (tab) => {
        hideTurnTip();
        subTabSwitch.setValue(tab);
        patchAttr(stepsScroll.el, 'hidden', tab !== 'steps');
        patchAttr(modelsScroll.el, 'hidden', tab !== 'models');
        if (getVisibleMonitorView() === 'steps' && latestSlice) {
          renderStepsData(latestSlice);
        } else if (tab === 'steps') {
          stepsScroll.refresh();
        } else {
          modelsScroll.refresh();
        }
      }
    );

    const unsubTelemetry = telemetryStore.subscribe(
      (st) => ({
        activeConversation: st.telemetry?.activeConversation,
        cascadeId: st.telemetry?.activeConversation?.cascadeId,
        recentSteps: st.telemetry?.activeConversation?.recentSteps,
        sessionModelBreakdown: st.telemetry?.activeConversation?.modelBreakdown,
        modelDisplayMode: normalizeModelDisplayMode(
          st.telemetry?.settings?.modelDisplayMode,
          st.telemetry?.settings?.showUpstreamModel
        ),
        showUpstreamModel: Boolean(st.telemetry?.settings?.showUpstreamModel),
        orchestratorIdMode: normalizeOrchestratorIdDisplayMode(
          st.telemetry?.settings?.orchestratorIdMode
        ),
        showStepTurnRail: st.telemetry?.settings?.showStepTurnRail === true,
        showStepAgentBadge: st.telemetry?.settings?.showStepAgentBadge !== false,
        showStepSpeedColor: st.telemetry?.settings?.showStepSpeedColor === true,
        stepTokenComboFormat: normalizeClientStepTokenComboFormat(
          st.telemetry?.settings?.stepTokenComboFormat
        ),
        stepTableColumns: st.telemetry?.settings?.stepTableColumns,
      }),
      (slice) => {
        latestSlice = slice;
        if (getVisibleMonitorView() !== 'steps') {
          if (!fitUserPicked) {
            fitPinnedWhileVisible = false;
          }
          isDirty = true;
          return;
        }
        isDirty = false;
        renderStepsData(slice);
      }
    );

    let prevScope = uiStore.getState().selectedAgentScope;
    let prevActiveView = getVisibleMonitorView();

    const unsubView = uiStore.subscribe(
      (st) => ({
        activeView: getVisibleMonitorView(st),
        selectedAgentScope: st.selectedAgentScope,
      }),
      (uiSlice) => {
        const scopeChanged = uiSlice.selectedAgentScope !== prevScope;
        if (uiSlice.selectedAgentScope !== lastSyncedUiScope) {
          lastSyncedUiScope = uiSlice.selectedAgentScope;
          selectedAgentScopes = [uiSlice.selectedAgentScope || 'all'];
        }
        const viewEntered = uiSlice.activeView === 'steps' && prevActiveView !== 'steps';
        prevScope = uiSlice.selectedAgentScope;
        prevActiveView = uiSlice.activeView;
        if (uiSlice.activeView !== 'steps') {
          hideTurnTip();
          fitPinnedWhileVisible = false;
          if (scopeChanged) isDirty = true;
          return;
        }
        if ((isDirty || scopeChanged || viewEntered) && latestSlice) {
          isDirty = false;
          renderStepsData(latestSlice);
        }
      }
    );

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => {
        refreshStaticLocaleLabels();
        if (getVisibleMonitorView() === 'steps' && latestSlice) {
          renderStepsData(latestSlice);
        } else {
          isDirty = true;
        }
      }
    );

    onCleanup(() => {
      unsubUi();
      unsubTelemetry();
      unsubView();
      unsubI18n();
      stepTableWidget.destroy();
      sessionLineChart.destroy?.();
      modelFitChart.destroy?.();
      inlineScopeSelect.destroy();
      stepsModelSelect.destroy();
      subTabSwitch.destroy();
      lineModelSelect.destroy();
      lineMetricSwitch.destroy();
      fitModelSelect.destroy();
      fitMetricSwitch.destroy();
      stepsScroll.destroy();
      modelsScroll.destroy();
    });

    return {
      el: rootEl,
      refs: {
        stepsTableEl,
        stepsTheadRow,
        stepsTbody,
        turnTipEl,
        modelsListEl,
        inlineScopeSelect,
        stepsModelSelect,
        subTabSwitch,
        lineModelSelect,
        lineMetricSwitch,
        fitModelSelect,
        fitMetricSwitch,
        stepsScroll,
        modelsScroll,
      },
    };
  },
});

// --- src/views/SettingsView.js ---
/**
 * @fileoverview View 4: Modular preferences (" " / " " / " ").
 * Orchestrates the three preference tabs
 * with top sub-navigation and a shared `CustomScrollbar` viewport.
 */


function getSettingsSubTabOptions() {
  return [
    { value: 'general', label: t('settings.subTab.general') },
    { value: 'structure', label: t('settings.subTab.structure') },
    { value: 'other', label: t('settings.subTab.other') },
  ];
}

const SettingsView = defineComponent({
  name: 'SettingsView',
  setup({ onCleanup }) {
    const initialSubTab = uiStore.getState().settingsSubTab || 'general';

    const subNavSwitch = SegmentedControl({
      ariaLabel: t('settings.subTab.aria'),
      modelValue: initialSubTab,
      options: getSettingsSubTabOptions(),
      onUpdateModelValue: (nextSubTab) => {
        uiStore.setState({ settingsSubTab: nextSubTab }, { sync: true });
      },
    });

    const subNavBar = h('div', { className: 'settings-subnav-bar' }, [subNavSwitch.el]);

    let viewScrollbar = null;
    const refreshScroll = () => {
      if (viewScrollbar) {
        viewScrollbar.refresh();
      }
    };

    const generalTab = SettingsGeneralTab({ onLayoutChange: refreshScroll });
    const structureTab = SettingsStructureTab({ onLayoutChange: refreshScroll });
    const otherTab = SettingsOtherTab({ onLayoutChange: refreshScroll });

    function applyActiveSubTab(subTab) {
      const target =
        subTab === 'structure' || subTab === 'other'
          ? subTab
          : 'general';
      subNavSwitch.setValue(target);
      patchAttr(generalTab.el, 'hidden', target !== 'general');
      patchAttr(structureTab.el, 'hidden', target !== 'structure');
      patchAttr(structureTab.refs.thirdNavBar, 'hidden', target !== 'structure');
      patchAttr(otherTab.el, 'hidden', target !== 'other');
      refreshScroll();
    }

    const contentContainer = h('div', {}, [generalTab.el, structureTab.el, otherTab.el]);
    viewScrollbar = CustomScrollbar({
      contentEl: contentContainer,
      className: 'view-pane',
    });

    applyActiveSubTab(initialSubTab);

    const rootEl = h('div', { className: 'settings-view-root' }, [
      subNavBar,
      structureTab.refs.thirdNavBar,
      viewScrollbar.el,
    ]);

    function syncActiveTab() {
      const ui = uiStore.getState();
      const { settingsSubTab } = ui;
      if (getVisibleMonitorView(ui) !== 'settings') return;
      const telemetry = telemetryStore.getState().telemetry;
      const settings = telemetry?.settings;
      if (settingsSubTab === 'structure') {
        if (settings) structureTab.refs.renderSettings(settings);
      } else if (settingsSubTab === 'other') {
        if (settings) {
          otherTab.refs.renderSettings(
            settings,
            telemetry.contextWindowModels || [],
            telemetry.discoveredModels || []
          );
        }
      } else {
        if (settings) generalTab.refs.renderSettings(settings);
        if (telemetry?.cloudStatus) generalTab.refs.renderCloudStatus(telemetry.cloudStatus);
      }
      refreshScroll();
    }

    const unsubTelemetry = telemetryStore.subscribe(
      (st) => ({
        settings: st.telemetry?.settings,
        cloudStatus: st.telemetry?.cloudStatus,
        contextWindowModels: st.telemetry?.contextWindowModels,
        discoveredModels: st.telemetry?.discoveredModels,
      }),
      syncActiveTab
    );

    const unsubUi = uiStore.subscribe(
      (st) => ({
        activeView: getVisibleMonitorView(st),
        settingsSubTab: st.settingsSubTab,
      }),
      (slice) => {
        applyActiveSubTab(slice.settingsSubTab);
        syncActiveTab();
      }
    );

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => {
        subNavSwitch.setProps({
          modelValue: uiStore.getState().settingsSubTab || 'general',
          options: getSettingsSubTabOptions(),
        });
        generalTab.refs.refreshLabels();
        structureTab.refs.refreshLabels();
        otherTab.refs.refreshLabels();
        refreshScroll();
      }
    );

    onCleanup(() => {
      unsubTelemetry();
      unsubUi();
      unsubI18n();
      subNavSwitch.destroy();
      generalTab.destroy();
      structureTab.destroy();
      otherTab.destroy();
      viewScrollbar.destroy();
    });

    return {
      el: rootEl,
      refs: {
        subNavSwitch,
        generalTab,
        structureTab,
        otherTab,
        viewScrollbar,
        // Convenience aliases for external callers / tests
        windowMountSelect: structureTab.refs.windowMountSelect,
        multiSessionToggle: structureTab.refs.multiSessionToggle,
        topbarSlotsList: structureTab.refs.topbarSlotsList,
        stepModelSelect: otherTab.refs.stepModelSelect,
        orchestratorIdSelect: otherTab.refs.orchestratorIdSelect,
        autoUpdateSelect: generalTab.refs.autoUpdateSelect,
      },
    };
  },
});

// --- src/App.js ---
/**
 * @fileoverview Root Application Shell (App.js).
 * Combines the compact dual-layer header (TopSessionHeader + TopLongPillNav)
 * and single-viewport functional views.
 */


const App = defineComponent({
  name: 'App',
  setup({ onCleanup }) {
    const sessionHeader = TopSessionHeader();
    const topPillNav = TopLongPillNav({
      modelValue: uiStore.getState().activeView,
      items: getViewTabs(),
      onUpdateModelValue: (nextView) => {
        uiStore.setState({ activeView: nextView });
      },
    });

    const overviewView = LiveOverviewView();
    const consumptionView = ConsumptionView();
    const stepsView = StepsDetailView();
    const settingsView = SettingsView();

    const viewMap = {
      overview: overviewView.el,
      consumption: consumptionView.el,
      steps: stepsView.el,
      settings: settingsView.el,
    };

    const stageEl = h('div', { className: 'viewport-stage' }, [
      overviewView.el,
      consumptionView.el,
      stepsView.el,
      settingsView.el,
    ]);

    const shellEl = h('main', { className: 'app-shell' }, [
      h('div', { className: 'top-deck' }, [sessionHeader.el, topPillNav.el]),
      stageEl,
    ]);

    function syncStepsBadge() {
      const uiSt = uiStore.getState();
      const scopeForBadge = uiSt.activeView === 'steps' ? uiSt.selectedAgentScope : 'all';
      const { scopedConv } = resolveScopedConversation(
        telemetryStore.getState().telemetry,
        scopeForBadge,
        uiSt.ctxInspectorAgentId
      );
      const stepCount = scopedConv?.stepCount ?? 0;
      topPillNav.setProps({
        items: getViewTabs().map((tabItem) =>
          tabItem.value === 'steps'
            ? { ...tabItem, badge: stepCount > 0 ? stepCount : '' }
            : tabItem
        ),
      });
    }

    const unsubUi = uiStore.subscribe(
      (st) => st.activeView,
      (activeView) => {
        topPillNav.setValue(activeView);
        for (const [key, paneEl] of Object.entries(viewMap)) {
          patchAttr(paneEl, 'hidden', key !== activeView);
        }
        if (activeView === 'overview') {
          overviewView.refs?.viewScrollbar?.refresh();
        } else if (activeView === 'consumption') {
          consumptionView.refs?.viewScrollbar?.refresh();
        } else if (activeView === 'steps') {
          stepsView.refs?.stepsScroll?.refresh();
          stepsView.refs?.modelsScroll?.refresh();
        } else if (activeView === 'settings') {
          settingsView.refs?.viewScrollbar?.refresh();
        }
        syncStepsBadge();
      }
    );

    const unsubStepCount = telemetryStore.subscribe(
      (st) => ({
        stepCount: st.telemetry?.activeConversation?.stepCount ?? 0,
        totalStepsAllAgents: st.telemetry?.activeConversation?.totalStepsAllAgents ?? 0,
        subagentCount: st.telemetry?.activeConversation?.subagentCount ?? 0,
      }),
      () => syncStepsBadge()
    );

    const unsubScopeBadge = uiStore.subscribe(
      (st) => st.selectedAgentScope,
      () => syncStepsBadge()
    );

    const unsubI18n = i18nStore.subscribe(
      (st) => st.locale,
      () => syncStepsBadge()
    );

    onCleanup(() => {
      unsubUi();
      unsubStepCount();
      unsubScopeBadge();
      unsubI18n();
      sessionHeader.destroy();
      topPillNav.destroy();
      overviewView.destroy();
      consumptionView.destroy();
      stepsView.destroy();
      settingsView.destroy();
    });

    return {
      el: shellEl,
      refs: {
        sessionHeader,
        topPillNav,
        overviewView,
        consumptionView,
        stepsView,
        settingsView,
      },
    };
  },
});

// --- src/components/layout/WindowOverlayShell.js ---
/**
 * @fileoverview (WindowOverlayShell.js).
 *
 * Shadow Host (`z-0` / `overflow: hidden`) 
 * 1. `#ag-usage-monitor-capsule` `[class*="@container/titlebar"]` 
 * `wide` -> `compact` -> `minimal` -> `ring-only` 
 * 2. `#ag-usage-monitor-portal` `document.body` `App()` 
 * DOM 
 */


const CAPSULE_HOST_ID = 'ag-usage-monitor-capsule';
const PORTAL_HOST_ID = 'ag-usage-monitor-portal';
const COMPOSER_LAYOUT_STYLE_ID = 'ag-usage-monitor-composer-layout-style';
const COMPOSER_LAYOUT_STYLE_CSS = `
[data-wm-composer-row="1"] {
  justify-content: flex-start !important;
}
[data-wm-composer-left="1"] {
  flex: 0 1 auto !important;
  order: 1 !important;
  min-width: 0 !important;
}
[data-wm-composer-right="1"] {
  display: contents !important;
}
[data-wm-composer-perm="1"] {
  order: 2 !important;
  margin-left: 2px !important;
  margin-right: 0 !important;
}
[data-wm-composer-row="1"] > .wm-capsule-host[data-dock="composer"][data-composer-perm-left="1"],
[data-wm-composer-right="1"] > .wm-capsule-host[data-dock="composer"][data-composer-perm-left="1"] {
  order: 3 !important;
  margin-left: auto !important;
  margin-right: 4px !important;
}
[data-wm-composer-actions="1"] {
  order: 4 !important;
}
`.trim();

function syncComposerLayoutStyleElement(enabled) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById?.(COMPOSER_LAYOUT_STYLE_ID) || null;
  if (!enabled) {
    if (existing) {
      try {
        existing.remove?.();
      } catch {
        // ignore remove errors
      }
    }
    return;
  }
  if (existing) return;
  const headOrRoot = document.head || document.documentElement || document.body;
  if (!headOrRoot || typeof document.createElement !== 'function') return;
  const styleEl = document.createElement('style');
  styleEl.id = COMPOSER_LAYOUT_STYLE_ID;
  styleEl.textContent = COMPOSER_LAYOUT_STYLE_CSS;
  headOrRoot.appendChild(styleEl);
}
const SPLIT_CASCADE_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FLOATING_CARD_WIDTH = 522;
const POPOVER_BASE_WIDTH = 540;
const POPOVER_MAX_AUTO_WIDTH = 960;
const MULTI_PANEL_WIDTH = 464;

function isAnyOverlayHostNode(node) {
  if (!node) return false;
  if (
    node.id === CAPSULE_HOST_ID ||
    node.id === PORTAL_HOST_ID ||
    node.classList?.contains?.('wm-capsule-host') ||
    node.classList?.contains?.('wm-portal-host')
  ) {
    return true;
  }
  return Boolean(node.closest?.('.wm-capsule-host, .wm-portal-host'));
}

function resolveNodeCascadeId(node) {
  let cur = node;
  while (cur) {
    const cid = String(cur.getAttribute?.('data-cascade-id') || '').trim();
    if (SPLIT_CASCADE_UUID_RE.test(cid)) return cid;
    cur = cur.parentElement || cur.parentNode;
  }
  return '';
}

function findVisibleConversationViews() {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') {
    return [];
  }
  const out = [];
  let raw = document.querySelectorAll('[data-testid="conversation-view"]');
  if (!raw || raw.length === 0) {
    raw = document.querySelectorAll('[data-testid="conversation-view"][data-cascade-id]');
  }
  for (const el of raw) {
    if (!el || el.hasAttribute?.('hidden') || el.getAttribute?.('aria-hidden') === 'true') continue;
    if (el.getBoundingClientRect) {
      const r = el.getBoundingClientRect();
      if (r.width <= 80 || r.height <= 80) continue;
    }
    const rawCid = String(el.getAttribute?.('data-cascade-id') || '').trim();
    const cascadeId = SPLIT_CASCADE_UUID_RE.test(rawCid) ? rawCid : '__new__';
    out.push({ el, cascadeId });
  }
  return out;
}

/**
 * Hysteresis 
 * `showMulti === false` 76px 
 * 3 4..5 `wide` 
 *
 * @param {number} availWidth
 * @param {'wide'|'compact'|'minimal'|'ring-only'} currentMode
 * @param {{ showMulti?: boolean, hasUpdate?: boolean, slotCount?: number }} [options]
 * @returns {'wide'|'compact'|'minimal'|'ring-only'}
 */
function computeCapsuleLayoutMode(availWidth, currentMode = 'wide', options = undefined) {
  if (availWidth == null || Number.isNaN(availWidth)) return 'wide';
  const showMulti = options?.showMulti !== false;
  const updateReserve = options?.hasUpdate ? 52 : 0;
  const slotCount = Number(options?.slotCount || 3);
  const isTwoSlotOrFewer = slotCount <= 2;
  const extraSlotWidth = slotCount > 3 ? (slotCount - 3) * 58 : 0;
  const wideKeep = isTwoSlotOrFewer ? 172 : 256 + extraSlotWidth;
  const wideEnter = isTwoSlotOrFewer ? 188 : 272 + extraSlotWidth;
  const minimalCut = isTwoSlotOrFewer ? 132 : 196;
  const compactEnter = isTwoSlotOrFewer ? 148 : 212;
  const baseEffWidth = showMulti ? availWidth : availWidth + 76;
  const effWidth = baseEffWidth - updateReserve;
  if (currentMode === 'wide') {
    if (baseEffWidth < 78) return 'ring-only';
    if (effWidth < minimalCut) return 'minimal';
    if (effWidth < wideKeep) return 'compact';
    return 'wide';
  }
  if (currentMode === 'compact') {
    if (effWidth >= wideEnter) return 'wide';
    if (baseEffWidth < 78) return 'ring-only';
    if (effWidth < minimalCut) return 'minimal';
    return 'compact';
  }
  if (currentMode === 'minimal') {
    if (effWidth >= wideEnter) return 'wide';
    if (effWidth >= compactEnter) return 'compact';
    if (baseEffWidth < 78) return 'ring-only';
    return 'minimal';
  }
  if (effWidth >= wideEnter) return 'wide';
  if (effWidth >= compactEnter) return 'compact';
  if (baseEffWidth >= 92) return 'minimal';
  return 'ring-only';
}

function findIdeWorkbenchTitlebar() {
  try {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
      return null;
    }
    const workbench = document.querySelector('.monaco-workbench');
    if (!workbench?.querySelector) return null;
    const partTitlebar = workbench.querySelector('.part.titlebar');
    if (!partTitlebar?.querySelector) return null;
    if (partTitlebar.getBoundingClientRect) {
      const pr = partTitlebar.getBoundingClientRect();
      if (pr.width <= 0 || pr.height <= 0) return null;
    }
    const container =
      partTitlebar.querySelector(':scope > .titlebar-container') ||
      partTitlebar.querySelector('.titlebar-container');
    const rightGroup =
      container?.querySelector?.(':scope > .titlebar-right') ||
      container?.querySelector?.('.titlebar-right');
    if (!container || !rightGroup) return null;
    const actionToolbar =
      rightGroup.querySelector?.(':scope > .action-toolbar-container') ||
      rightGroup.querySelector?.('.action-toolbar-container') ||
      null;
    return {
      kind: 'ide-titlebar',
      workbench,
      titlebar: container,
      targetContainer: rightGroup,
      actionToolbar,
    };
  } catch {
    return null;
  }
}

function findHostTitlebar() {
  try {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
      return null;
    }
    const tb = document.querySelector('[class*="@container/titlebar"]');
    if (tb?.getBoundingClientRect) {
      const r = tb.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return null;
    }
    return tb;
  } catch {
    return null;
  }
}

const COMPOSER_EXCLUDED_ANCESTOR_SELECTOR =
  '.part.titlebar, .part.statusbar, .quick-input-widget, .suggest-widget, .find-widget, .scm-editor, .search-view, [class*="@container/titlebar"]';
const COMPOSER_MODEL_LABEL_RE =
  /\b(?:gemini|claude|gpt|argon|carbon|hydrogen|helix|neon|flash|sonnet|opus|haiku|orchestrator|llama|deepseek|qwen|mistral|model_placeholder|placeholder_m\d+|o[134](?:-\w+)?)\b/i;
const COMPOSER_MODEL_ATTR_RE =
  /\bmodel[-_\s]?(?:select|picker|switch|selector|menu|name)\b/i;
const COMPOSER_MODE_EXACT_RE = /^(?:auto)$/i;
const COMPOSER_MODE_TEXT_RE =
  /^(?:auto|ask|manual|supervised|autonomous|always\s*allow|turbo|safe|yolo|plan|act|review|confirm|normal|fast)(?:\s*mode)?$/i;
const COMPOSER_MODE_ATTR_RE =
  /\b(?:auto(?:nomy|matic)?|execution[-_]?mode|agent[-_]?mode|permission|approval|hitl|policy|mode[-_]?selector|mode[-_]?picker)\b/i;
const COMPOSER_ICON_FONT_CLASS_RE =
  /\b(?:codicon|material-symbols(?:-\w+)?|material-icons(?:-\w+)?|lucide(?:-\w+)?)\b/i;

function querySimpleSelectorList(root, selectors) {
  if (!root || typeof root.querySelectorAll !== 'function') return [];
  const seen = new Set();
  const out = [];
  for (const sel of selectors) {
    let list = [];
    try {
      list = root.querySelectorAll(sel) || [];
    } catch {
      list = [];
    }
    for (const item of list) {
      if (item && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
  }
  return out;
}

function extractVisibleButtonText(node, isRoot = true) {
  if (!node) return '';
  const tag = String(node.tagName || node.nodeName || '').toLowerCase();
  if (tag === 'svg' || tag === 'style' || tag === 'script') return '';
  if (!isRoot) {
    if (node.getAttribute?.('aria-hidden') === 'true') return '';
    const cls = String(node.className || '');
    if (cls && COMPOSER_ICON_FONT_CLASS_RE.test(cls)) return '';
  }
  if (tag === '#text' || node.nodeType === 3) {
    return String(node.nodeValue ?? node.textContent ?? '');
  }
  const childNodes = node.childNodes || node.children;
  if (!childNodes || childNodes.length === 0) {
    return String(node.textContent || '');
  }
  let acc = '';
  for (const ch of childNodes) {
    acc += ` ${extractVisibleButtonText(ch, false)}`;
  }
  return acc;
}

function cleanComposerButtonText(btn) {
  const raw = extractVisibleButtonText(btn, true)
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!raw) return '';
  return raw.replace(/^[⌃⌄▾▴∨∧^<>›‹+\s]+|[⌃⌄▾▴∨∧^<>›‹\s]+$/g, '').trim();
}

function isComposerModelButtonItem(item) {
  if (!item) return false;
  if (item.cleanText && COMPOSER_MODEL_LABEL_RE.test(item.cleanText)) return true;
  if (item.attrText && COMPOSER_MODEL_ATTR_RE.test(item.attrText)) return true;
  return false;
}

function hasExcludedComposerAncestor(el) {
  if (!el) return false;
  if (typeof el.closest === 'function') {
    try {
      if (el.closest(COMPOSER_EXCLUDED_ANCESTOR_SELECTOR)) return true;
    } catch {
      
    }
  }
  let cur = el.parentElement || el.parentNode;
  while (cur) {
    const cls = String(cur.className || '');
    if (
      cls.includes('@container/titlebar') ||
      cls.includes('quick-input-widget') ||
      cls.includes('suggest-widget') ||
      cls.includes('find-widget') ||
      cls.includes('scm-editor') ||
      cls.includes('search-view') ||
      (cls.includes('part') && (cls.includes('titlebar') || cls.includes('statusbar')))
    ) {
      return true;
    }
    cur = cur.parentElement || cur.parentNode;
  }
  return false;
}

function isNodeHiddenByStyle(el) {
  if (!el) return true;
  if (el.hasAttribute?.('hidden') || el.getAttribute?.('aria-hidden') === 'true') return true;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    try {
      const cs = window.getComputedStyle(el);
      if (cs?.display === 'none' || cs?.visibility === 'hidden') return true;
    } catch {
      
    }
  }
  return false;
}

function getInFlowHostChildren(container, capsuleNode, portalNode) {
  const rawChildren = container?.children || [];
  const out = [];
  for (const ch of rawChildren) {
    if (!ch || ch === capsuleNode || ch === portalNode) continue;
    if (isAnyOverlayHostNode(ch)) continue;
    if (ch.hasAttribute?.('hidden')) continue;
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      try {
        const cs = window.getComputedStyle(ch);
        if (cs?.display === 'none') continue;
        if (cs?.position === 'absolute' || cs?.position === 'fixed') continue;
      } catch {
        
      }
    }
    out.push(ch);
  }
  return out;
}

function isHorizontalFlexContainer(el) {
  if (!el) return false;
  const cls = String(el.className || '');
  if (/\b(?:inline-)?flex\b/.test(cls) && !/\bflex-col\b/.test(cls)) return true;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    try {
      const cs = window.getComputedStyle(el);
      const disp = String(cs?.display || '');
      const dir = String(cs?.flexDirection || 'row');
      if (disp.includes('flex') && !dir.startsWith('column')) return true;
    } catch {
      
    }
  }
  return false;
}

function isSpaceDistributedFlexContainer(el) {
  if (!el) return false;
  const cls = String(el.className || '');
  if (/\bjustify-(?:between|around|evenly)\b/.test(cls)) return true;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    try {
      const jc = String(window.getComputedStyle(el)?.justifyContent || '');
      if (jc.includes('space-between') || jc.includes('space-around') || jc.includes('space-evenly')) {
        return true;
      }
    } catch {
      
    }
  }
  return false;
}

function buildComposerDockDescriptor(autoBtn, composerCard, bottomRowBtns, capsuleNode, portalNode, patchedNode) {
  if (!autoBtn || !composerCard) return null;
  let item = autoBtn;
  while (
    (item.parentElement || item.parentNode) &&
    (item.parentElement || item.parentNode) !== composerCard &&
    (item.parentElement || item.parentNode) !== document.body
  ) {
    const parent = item.parentElement || item.parentNode;
    const hostSiblings = getInFlowHostChildren(parent, capsuleNode, portalNode);
    if (hostSiblings.length >= 2) break;
    const grandParent = parent.parentElement || parent.parentNode;
    const parentCls = String(parent.className || '');
    const parentInlineMl = String(parent.style?.marginLeft || '').trim();
    const isSingleClusterInSplitRow =
      !/\b(?:relative|ml-auto|ms-auto)\b/.test(parentCls) &&
      parentInlineMl !== 'auto' &&
      isHorizontalFlexContainer(parent) &&
      grandParent &&
      isSpaceDistributedFlexContainer(grandParent) &&
      getInFlowHostChildren(grandParent, capsuleNode, portalNode).length >= 2;
    if (isSingleClusterInSplitRow) {
      break;
    }
    item = parent;
  }

  const anchorNode = item;
  const targetContainer = anchorNode.parentElement || anchorNode.parentNode;
  if (!targetContainer) return null;

  const hostChildren = getInFlowHostChildren(targetContainer, capsuleNode, portalNode);
  const anchorIdx = hostChildren.indexOf(anchorNode);
  const isFirstHostChild = anchorIdx <= 0;

  let needsAutoMarginTransfer = false;
  let patchMarginNode = null;

  if (!isFirstHostChild) {
    const cls = String(anchorNode.className || '');
    const inlineMl = String(anchorNode.style?.marginLeft || '').trim();
    let computedLargeMl = false;
    if (
      patchedNode !== anchorNode &&
      typeof window !== 'undefined' &&
      typeof window.getComputedStyle === 'function'
    ) {
      try {
        const mlPx = parseFloat(window.getComputedStyle(anchorNode)?.marginLeft) || 0;
        const prevSib = hostChildren[anchorIdx - 1];
        const aRect = anchorNode.getBoundingClientRect?.();
        const pRect = prevSib?.getBoundingClientRect?.();
        if (mlPx > 24 && aRect && pRect && aRect.left - pRect.right >= mlPx - 6) {
          computedLargeMl = true;
        }
      } catch {
        
      }
    }

    if (
      /\b(?:ml-auto|ms-auto)\b/.test(cls) ||
      inlineMl === 'auto' ||
      patchedNode === anchorNode ||
      computedLargeMl
    ) {
      needsAutoMarginTransfer = true;
      patchMarginNode = anchorNode;
    } else if (isSpaceDistributedFlexContainer(targetContainer)) {
      needsAutoMarginTransfer = true;
    }
  }

  const autoRect = anchorNode.getBoundingClientRect?.() || autoBtn.getBoundingClientRect?.();
  let leftClusterRightEdge = 0;
  if (autoRect && Array.isArray(bottomRowBtns)) {
    for (const entry of bottomRowBtns) {
      if (entry.btn === autoBtn || anchorNode.contains?.(entry.btn)) continue;
      if (entry.rect.left < autoRect.left - 2 && entry.rect.right <= autoRect.left + 4) {
        if (entry.rect.right > leftClusterRightEdge) {
          leftClusterRightEdge = entry.rect.right;
        }
      }
    }
  }

  let permLayout = null;
  const cleanPermText = cleanComposerButtonText(autoBtn);
  const permAttrText = `${autoBtn.getAttribute?.('data-testid') || ''} ${autoBtn.getAttribute?.('aria-label') || ''} ${autoBtn.getAttribute?.('title') || ''}`;
  const isPermissionBtn = Boolean(
    autoBtn.getAttribute?.('data-testid') === 'permissions-selector-trigger' ||
      COMPOSER_MODE_EXACT_RE.test(cleanPermText) ||
      COMPOSER_MODE_TEXT_RE.test(cleanPermText) ||
      COMPOSER_MODE_ATTR_RE.test(permAttrText)
  );
  if (isPermissionBtn && anchorIdx >= 0) {
    const trailingInTarget = hostChildren.slice(anchorIdx + 1);
    const parentRow = targetContainer.parentElement || targetContainer.parentNode;
    if (
      targetContainer !== composerCard &&
      parentRow &&
      parentRow !== document.body &&
      isHorizontalFlexContainer(parentRow) &&
      trailingInTarget.length >= 1
    ) {
      const rowChildren = getInFlowHostChildren(parentRow, capsuleNode, portalNode);
      const tcIdx = rowChildren.indexOf(targetContainer);
      if (tcIdx >= 1) {
        permLayout = {
          kind: 'nested-right',
          rowEl: parentRow,
          leftNodes: rowChildren.slice(0, tcIdx),
          rightEl: targetContainer,
          permEl: anchorNode,
          actionEls: trailingInTarget,
        };
      }
    } else if (
      isHorizontalFlexContainer(targetContainer) &&
      anchorIdx >= 1 &&
      trailingInTarget.length >= 1
    ) {
      permLayout = {
        kind: 'flat-row',
        rowEl: targetContainer,
        leftNodes: hostChildren.slice(0, anchorIdx),
        rightEl: null,
        permEl: anchorNode,
        actionEls: trailingInTarget,
      };
    }
  }

  return {
    kind: 'composer',
    workbench: null,
    titlebar: composerCard,
    targetContainer,
    actionToolbar: patchMarginNode,
    anchorNode,
    needsAutoMarginTransfer,
    leftClusterRightEdge,
    permLayout,
  };
}

function buildComposerRightEndDockDescriptor(
  leftAnchorBtn,
  composerCard,
  bottomRowBtns,
  capsuleNode,
  portalNode
) {
  if (!leftAnchorBtn || !composerCard) return null;
  const cardRect = composerCard.getBoundingClientRect?.();
  const minRowWidth = cardRect && cardRect.width > 0 ? cardRect.width * 0.65 : 180;
  let toolbarRow = null;
  let cur = leftAnchorBtn.parentElement || leftAnchorBtn.parentNode;
  for (let d = 0; d < 8 && cur && cur !== composerCard && cur !== document.body; d += 1) {
    const r = cur.getBoundingClientRect?.();
    if (r && r.width >= minRowWidth && r.height > 0 && r.height <= 60 && isHorizontalFlexContainer(cur)) {
      toolbarRow = cur;
      break;
    }
    cur = cur.parentElement || cur.parentNode;
  }
  if (!toolbarRow) {
    const p = leftAnchorBtn.parentElement || leftAnchorBtn.parentNode;
    if (!p || !isHorizontalFlexContainer(p)) return null;
    toolbarRow = p;
  }

  let leftClusterRightEdge = 0;
  if (Array.isArray(bottomRowBtns)) {
    for (const entry of bottomRowBtns) {
      if (entry?.rect?.right > leftClusterRightEdge) {
        leftClusterRightEdge = entry.rect.right;
      }
    }
  }

  const rowChildren = getInFlowHostChildren(toolbarRow, capsuleNode, portalNode);
  const lastChild = rowChildren.length >= 2 ? rowChildren[rowChildren.length - 1] : null;
  if (
    lastChild &&
    !lastChild.contains?.(leftAnchorBtn) &&
    isHorizontalFlexContainer(lastChild) &&
    getInFlowHostChildren(lastChild, capsuleNode, portalNode).length === 0
  ) {
    return {
      kind: 'composer',
      workbench: null,
      titlebar: composerCard,
      targetContainer: lastChild,
      actionToolbar: null,
      anchorNode: null,
      needsAutoMarginTransfer: false,
      leftClusterRightEdge,
    };
  }

  return {
    kind: 'composer',
    workbench: null,
    titlebar: composerCard,
    targetContainer: toolbarRow,
    actionToolbar: null,
    anchorNode: null,
    needsAutoMarginTransfer: true,
    leftClusterRightEdge,
  };
}

function collectComposerBottomButtons(container, editorEl, editorRect, capsuleNode, portalNode) {
  const rawBtns = querySimpleSelectorList(container, ['button', '[role="button"]', '[aria-haspopup]']);
  const hostBtns = [];
  for (const btn of rawBtns) {
    if (!btn || btn === editorEl || editorEl?.contains?.(btn)) continue;
    if (editorEl && btn.contains?.(editorEl)) continue;
    if (
      isAnyOverlayHostNode(btn) ||
      capsuleNode?.contains?.(btn) ||
      portalNode?.contains?.(btn)
    ) {
      continue;
    }
    if (isNodeHiddenByStyle(btn)) continue;
    // / role="button"
    let nestedInBtn = false;
    let p = btn.parentElement || btn.parentNode;
    while (p && p !== container) {
      const pTag = String(p.tagName || '').toLowerCase();
      if (pTag === 'button') {
        nestedInBtn = true;
        break;
      }
      if (
        (p.getAttribute?.('role') === 'button' || p.hasAttribute?.('aria-haspopup')) &&
        !(editorEl && p.contains?.(editorEl))
      ) {
        const pr = p.getBoundingClientRect?.();
        if (pr && pr.height > 0 && pr.height <= 48 && pr.width > 0 && pr.width <= 360) {
          nestedInBtn = true;
          break;
        }
      }
      p = p.parentElement || p.parentNode;
    }
    if (nestedInBtn) continue;

    const br = btn.getBoundingClientRect?.();
    if (!br || br.width <= 0 || br.height <= 0 || br.height > 48) continue;
    const centerY = (br.top + br.bottom) / 2;
    if (editorRect && centerY < editorRect.top - 4) continue;
    hostBtns.push({
      btn,
      rect: br,
      centerY,
      centerX: (br.left + br.right) / 2,
      cleanText: cleanComposerButtonText(btn),
      attrText: `${btn.getAttribute?.('data-testid') || ''} ${btn.getAttribute?.('aria-label') || ''} ${btn.getAttribute?.('title') || ''}`.trim(),
    });
  }
  if (hostBtns.length === 0) return [];
  let maxCenterY = -Infinity;
  for (const item of hostBtns) {
    if (item.centerY > maxCenterY) maxCenterY = item.centerY;
  }
  const bottomBand = hostBtns.filter((item) => Math.abs(item.centerY - maxCenterY) <= 22);
  bottomBand.sort((a, b) => a.rect.left - b.rect.left);
  return bottomBand;
}

function pickAutoButtonFromRow(bottomRowBtns, containerRect, options = undefined) {
  if (!Array.isArray(bottomRowBtns) || bottomRowBtns.length === 0) return null;
  const requireModelForFallback = Boolean(options?.requireModelForFallback);
  const rightSplitX = containerRect ? containerRect.left + containerRect.width * 0.35 : 0;
  const rightFirst = [
    ...bottomRowBtns.filter((b) => b.centerX >= rightSplitX),
    ...bottomRowBtns.filter((b) => b.centerX < rightSplitX),
  ];

  // Tier 1: Auto /
  for (const item of rightFirst) {
    if (COMPOSER_MODE_EXACT_RE.test(item.cleanText)) {
      return { btn: item.btn, tier: 1 };
    }
  }

  // Tier 2: /
  for (const item of rightFirst) {
    if (isComposerModelButtonItem(item)) continue;
    if (
      (item.cleanText && COMPOSER_MODE_TEXT_RE.test(item.cleanText)) ||
      (item.attrText && COMPOSER_MODE_ATTR_RE.test(item.attrText))
    ) {
      return { btn: item.btn, tier: 2 };
    }
  }

  const hasModelBtn = bottomRowBtns.some(isComposerModelButtonItem);

  // Tier 3: Antigravity IDE Auto /
  if (bottomRowBtns.length >= 2 && (!requireModelForFallback || hasModelBtn)) {
    let maxGap = -Infinity;
    let splitIdx = -1;
    for (let i = 1; i < bottomRowBtns.length; i += 1) {
      const gap = bottomRowBtns[i].rect.left - bottomRowBtns[i - 1].rect.right;
      if (gap > maxGap) {
        maxGap = gap;
        splitIdx = i;
      }
    }
    if (splitIdx >= 1 && maxGap >= 16) {
      return { btn: bottomRowBtns[splitIdx].btn, tier: 3 };
    }
  }

  // Tier 4:
  if (hasModelBtn && containerRect && containerRect.width >= 200) {
    const lastItem = bottomRowBtns[bottomRowBtns.length - 1];
    if (lastItem.rect.right <= containerRect.left + containerRect.width * 0.72) {
      return { btn: null, leftAnchorBtn: lastItem.btn, tier: 4 };
    }
  }

  return null;
}

function resolveComposerEditorRect(ed) {
  const er = ed?.getBoundingClientRect?.();
  if (er && er.width >= 80 && er.height >= 12) return er;
  let cur = ed;
  for (let d = 0; d < 6 && cur; d += 1) {
    if (String(cur.className || '').includes('monaco-editor')) {
      const mr = cur.getBoundingClientRect?.();
      if (mr && mr.width >= 80 && mr.height >= 12) return mr;
      break;
    }
    cur = cur.parentElement || cur.parentNode;
  }
  return er || null;
}

function findHostComposerAutoTarget(
  capsuleNode = null,
  portalNode = null,
  patchedNode = null,
  scopeRoot = null
) {
  try {
    if (typeof document === 'undefined') {
      return null;
    }
    const queryRoot = scopeRoot || document;
    if (typeof queryRoot.querySelectorAll !== 'function') {
      return null;
    }
    const capEl = capsuleNode || document.getElementById?.(CAPSULE_HOST_ID) || null;
    const porEl = portalNode || document.getElementById?.(PORTAL_HOST_ID) || null;
    const activeRouteId = extractHostRouteCascadeId();

    // 1. Auto /
    const rawEditors = querySimpleSelectorList(queryRoot, [
      'textarea',
      '[contenteditable]',
      '[role="textbox"]',
      '[data-lexical-editor]',
      '.ProseMirror',
      '.monaco-editor',
    ]);
    const scoredEditors = [];
    for (const ed of rawEditors) {
      if (!ed || capEl?.contains?.(ed) || porEl?.contains?.(ed) || isAnyOverlayHostNode(ed)) continue;
      if (ed.hasAttribute?.('contenteditable')) {
        const ce = String(ed.getAttribute('contenteditable') || '').trim().toLowerCase();
        if (ce === 'false' && ed.getAttribute?.('role') !== 'textbox') continue;
      }
      if (isNodeHiddenByStyle(ed) || hasExcludedComposerAncestor(ed)) continue;
      const er = resolveComposerEditorRect(ed);
      if (!er || er.width < 100 || er.height < 12 || er.height > 540) continue;

      let score = Math.min(1200, er.width) + Math.max(0, er.bottom) * 0.2;
      if (activeRouteId) {
        let anc = ed.parentElement || ed.parentNode;
        while (anc) {
          const cid = anc.getAttribute?.('data-cascade-id');
          if (cid) {
            score += cid === activeRouteId ? 4000 : -2000;
            break;
          }
          anc = anc.parentElement || anc.parentNode;
        }
      }
      if (
        document.activeElement &&
        (ed === document.activeElement || ed.contains?.(document.activeElement))
      ) {
        score += 1000;
      }
      scoredEditors.push({ ed, rect: er, score });
    }
    scoredEditors.sort((a, b) => b.score - a.score);

    for (const { ed, rect: er } of scoredEditors) {
      const isMonacoCandidate = String(ed.className || '').includes('monaco-editor') ||
        String(ed.className || '').includes('inputarea');
      let tier3Candidate = null;
      let tier4Candidate = null;
      let cur = ed.parentElement || ed.parentNode;
      for (let depth = 0; depth < 18 && cur; depth += 1) {
        if (cur === document.body || cur === document.documentElement) break;
        const tag = String(cur.tagName || '').toLowerCase();
        if (tag === 'main' || String(cur.className || '').includes('monaco-workbench')) break;
        const cr = cur.getBoundingClientRect?.();
        if (cr && cr.height > 680) break;
        if (cr && cr.width >= 180 && cr.height > 0) {
          const bottomRowBtns = collectComposerBottomButtons(cur, ed, er, capEl, porEl);
          const picked = pickAutoButtonFromRow(bottomRowBtns, cr, {
            requireModelForFallback: isMonacoCandidate,
          });
          if (picked) {
            if (picked.tier <= 2) {
              const desc = buildComposerDockDescriptor(
                picked.btn,
                cur,
                bottomRowBtns,
                capEl,
                porEl,
                patchedNode
              );
              if (desc) return desc;
            } else if (picked.tier === 3 && !tier3Candidate) {
              tier3Candidate = { btn: picked.btn, card: cur, bottomRowBtns };
            } else if (picked.tier === 4 && !tier4Candidate) {
              tier4Candidate = { leftAnchorBtn: picked.leftAnchorBtn, card: cur, bottomRowBtns };
            }
          }
        }
        cur = cur.parentElement || cur.parentNode;
      }
      if (tier3Candidate) {
        const desc = buildComposerDockDescriptor(
          tier3Candidate.btn,
          tier3Candidate.card,
          tier3Candidate.bottomRowBtns,
          capEl,
          porEl,
          patchedNode
        );
        if (desc) return desc;
      }
      if (tier4Candidate) {
        const desc = buildComposerRightEndDockDescriptor(
          tier4Candidate.leftAnchorBtn,
          tier4Candidate.card,
          tier4Candidate.bottomRowBtns,
          capEl,
          porEl
        );
        if (desc) return desc;
      }
    }

    // 2. Auto
    const vh = Number(window.innerHeight || 800);
    const allBtns = querySimpleSelectorList(queryRoot, ['button', '[role="button"]', '[aria-haspopup]']);
    let modelToolbarFallback = null;
    for (const btn of allBtns) {
      if (!btn || capEl?.contains?.(btn) || porEl?.contains?.(btn) || isAnyOverlayHostNode(btn)) continue;
      if (isNodeHiddenByStyle(btn) || hasExcludedComposerAncestor(btn)) continue;
      const br = btn.getBoundingClientRect?.();
      if (!br || br.width <= 0 || br.height <= 0 || br.height > 48 || (!scopeRoot && br.top < vh * 0.12)) continue;
      const clean = cleanComposerButtonText(btn);
      const attr = `${btn.getAttribute?.('data-testid') || ''} ${btn.getAttribute?.('aria-label') || ''} ${btn.getAttribute?.('title') || ''}`.trim();
      const itemProbe = { cleanText: clean, attrText: attr };
      const isModeBtn =
        COMPOSER_MODE_EXACT_RE.test(clean) ||
        (!isComposerModelButtonItem(itemProbe) &&
          ((clean && COMPOSER_MODE_TEXT_RE.test(clean)) || (attr && COMPOSER_MODE_ATTR_RE.test(attr))));
      const isModelBtn = isComposerModelButtonItem(itemProbe);
      if (!isModeBtn && !isModelBtn) continue;

      let cur = btn.parentElement || btn.parentNode;
      for (let depth = 0; depth < 12 && cur; depth += 1) {
        if (cur === document.body || cur === document.documentElement) break;
        if (String(cur.className || '').includes('monaco-workbench')) break;
        const cr = cur.getBoundingClientRect?.();
        if (!cr || cr.height > 560) break;
        if (cr.width >= 200) {
          const rowBtns = collectComposerBottomButtons(cur, null, null, capEl, porEl);
          if (isModeBtn) {
            const hasModelSibling = rowBtns.some((b) => b.btn !== btn && isComposerModelButtonItem(b));
            if (hasModelSibling) {
              const desc = buildComposerDockDescriptor(btn, cur, rowBtns, capEl, porEl, patchedNode);
              if (desc) return desc;
            }
          } else if (isModelBtn && !modelToolbarFallback) {
            const picked = pickAutoButtonFromRow(rowBtns, cr, { requireModelForFallback: true });
            if (picked) {
              const desc =
                picked.tier <= 3 && picked.btn
                  ? buildComposerDockDescriptor(picked.btn, cur, rowBtns, capEl, porEl, patchedNode)
                  : picked.tier === 4 && picked.leftAnchorBtn
                    ? buildComposerRightEndDockDescriptor(
                        picked.leftAnchorBtn,
                        cur,
                        rowBtns,
                        capEl,
                        porEl
                      )
                    : null;
              if (desc) {
                if (picked.tier <= 2) return desc;
                modelToolbarFallback = desc;
                break;
              }
            }
          }
        }
        cur = cur.parentElement || cur.parentNode;
      }
    }
    if (modelToolbarFallback) return modelToolbarFallback;
  } catch {
    
  }
  return null;
}

function isImmediatelyBeforeNode(node, refNode) {
  if (!node || !refNode) return false;
  if (node.nextElementSibling !== undefined) {
    return node.nextElementSibling === refNode;
  }
  if (node.nextSibling !== undefined) {
    return node.nextSibling === refNode;
  }
  const parent = node.parentElement || node.parentNode;
  if (!parent?.children) return false;
  const idx = Array.prototype.indexOf.call(parent.children, node);
  return idx >= 0 && parent.children[idx + 1] === refNode;
}

function isIdeExtensionChatFrame() {
  try {
    if (typeof window === 'undefined') return false;
    if (window.__AGUsageMonitorBridge?.isIdeChatFrame === true) return true;
    return /[?&]extension(?:View|Variant)=/i.test(String(window.location?.search || ''));
  } catch {
    return false;
  }
}

function buildFlowTitlebarDescriptor(titlebar) {
  if (!titlebar) return null;
  let targetContainer = titlebar;
  try {
    const rightGroup = titlebar.querySelector(':scope > div.shrink-0') || titlebar.lastElementChild;
    if (rightGroup && rightGroup !== titlebar.firstElementChild) {
      targetContainer = rightGroup;
    }
  } catch {
    
  }
  return {
    kind: 'flow',
    workbench: null,
    titlebar,
    targetContainer,
    actionToolbar: null,
    cascadeId: resolveNodeCascadeId(targetContainer) || resolveNodeCascadeId(titlebar),
  };
}

function findSecondarySplitDockTargets(primaryDock, mountMode, portalNode = null) {
  if (
    typeof document === 'undefined' ||
    typeof document.querySelectorAll !== 'function' ||
    isIdeExtensionChatFrame() ||
    !primaryDock ||
    mountMode === 'sidebar'
  ) {
    return [];
  }

  const usedContainers = new Set([primaryDock.targetContainer].filter(Boolean));
  const usedTitlebars = new Set([primaryDock.titlebar].filter(Boolean));
  const out = [];

  // 1. If Antigravity Split View renders multiple @container/titlebar headers (one per split pane)
  if (mountMode !== 'composer') {
    const titlebars = document.querySelectorAll('[class*="@container/titlebar"]');
    for (const tb of titlebars) {
      if (!tb || usedTitlebars.has(tb) || isAnyOverlayHostNode(tb)) continue;
      if (tb.getBoundingClientRect) {
        const r = tb.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
      }
      const desc = buildFlowTitlebarDescriptor(tb);
      if (!desc || !desc.targetContainer || usedContainers.has(desc.targetContainer)) continue;
      usedTitlebars.add(tb);
      usedContainers.add(desc.targetContainer);
      out.push({ keyNode: desc.targetContainer, ...desc });
    }
  }

  // 2. For visible split conversation panes without their own docked capsule, dock on each pane's composer
  const convViews = findVisibleConversationViews();
  if (convViews.length >= 2) {
    for (const { el: convViewEl, cascadeId } of convViews) {
      let alreadyHasCapsule = false;
      for (const container of usedContainers) {
        if (convViewEl.contains?.(container)) {
          alreadyHasCapsule = true;
          break;
        }
      }
      if (alreadyHasCapsule) continue;
      const compDock = findHostComposerAutoTarget(null, portalNode, null, convViewEl);
      if (compDock && compDock.targetContainer && !usedContainers.has(compDock.targetContainer)) {
        usedContainers.add(compDock.targetContainer);
        out.push({
          keyNode: compDock.targetContainer,
          ...compDock,
          cascadeId,
        });
      }
    }
  }

  return out;
}

function resolveActiveDockTarget(options = undefined) {
  const settings = telemetryStore.getState().telemetry?.settings;
  const rawMode =
    settings?.windowMountMode ??
    (typeof window !== 'undefined' ? window.__AGUsageMonitorBridge?.mountMode : undefined);
  const mountMode =
    options?.mountMode ||
    normalizeClientWindowMountMode(rawMode, settings?.enableWindowOverlay);
  if (isIdeExtensionChatFrame()) {
    if (mountMode !== 'composer') return null;
    return findHostComposerAutoTarget(
      options?.capsuleNode || null,
      options?.portalNode || null,
      options?.patchedNode || null
    );
  }
  if (mountMode === 'composer') {
    let scopeRoot = null;
    const convViews = findVisibleConversationViews();
    if (convViews.length >= 2) {
      const capEl = options?.capsuleNode || null;
      const pinnedView =
        (capEl && convViews.find((v) => v.el?.contains?.(capEl))) || convViews[0];
      scopeRoot = pinnedView?.el || null;
    }
    const composerTarget =
      (scopeRoot &&
        findHostComposerAutoTarget(
          options?.capsuleNode || null,
          options?.portalNode || null,
          options?.patchedNode || null,
          scopeRoot
        )) ||
      findHostComposerAutoTarget(
        options?.capsuleNode || null,
        options?.portalNode || null,
        options?.patchedNode || null
      );
    if (composerTarget) {
      const resolvedCid =
        resolveNodeCascadeId(composerTarget.targetContainer) ||
        resolveNodeCascadeId(composerTarget.titlebar);
      const routeCid = !resolvedCid ? extractHostRouteCascadeId() : '';
      return {
        ...composerTarget,
        cascadeId: resolvedCid || (routeCid === '__new__' ? '__new__' : ''),
      };
    }
  }
  const titlebar = findHostTitlebar();
  return buildFlowTitlebarDescriptor(titlebar);
}

function findNativeTopRightAnchor() {
  try {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
      return null;
    }
    const auxToggle = document.querySelector('[data-testid="toggle-aux-sidebar"]');
    if (auxToggle?.closest) {
      return auxToggle.closest('div.absolute.right-0.top-0') || auxToggle;
    }
    const candidates = document.querySelectorAll('button, a, [role="button"]');
    for (const btn of candidates) {
      const text = String(btn.textContent || '').trim();
      if (
        (text === 'Open IDE' || text.includes('Open IDE')) &&
        btn.getBoundingClientRect?.().top < 52
      ) {
        return btn.closest?.('div.flex.items-center, div.absolute.right-0') || btn;
      }
    }
    return document.querySelector('div.absolute.right-0.top-0');
  } catch {
    return null;
  }
}

function getLeftSidebarRightEdge(vw) {
  try {
    if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
      if (document.querySelector('.monaco-workbench')) {
        return 0;
      }
      const navEl = document.querySelector('div[role="navigation"]');
      if (navEl?.getBoundingClientRect) {
        const nr = navEl.getBoundingClientRect();
        if (nr.width > 0 && nr.left <= 8 && nr.right > 0 && nr.right < vw - 280) {
          return Math.ceil(nr.right);
        }
      }
    }
  } catch {
    
  }
  return 0;
}

/**
 * `window.__AGUsageMonitorOverlay` 
 */
function mountWindowOverlay() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  
  let carryOverTelemetry = null;
  let carryOverTooltipOpen = false;
  let carryOverPopoverOpen = false;
  let carryOverMultiHoverOpen = false;
  let carryOverMultiPinnedOpen = false;
  let carryOverPointer = null;
  try {
    const prevOv = window.__AGUsageMonitorOverlay;
    carryOverTelemetry = prevOv?.getTelemetrySnapshot?.() || null;
    carryOverTooltipOpen = Boolean(prevOv?.isHoverOpen?.());
    carryOverPopoverOpen = Boolean(prevOv?.isOpen?.());
    carryOverMultiHoverOpen = Boolean(prevOv?.isMultiHoverOpen?.());
    carryOverMultiPinnedOpen = Boolean(prevOv?.isMultiPinnedOpen?.());
    carryOverPointer = prevOv?.getLastPointer?.() || null;
    prevOv?.dispose?.();
  } catch {
    
  }
  try {
    document.getElementById(CAPSULE_HOST_ID)?.remove?.();
    document.getElementById(PORTAL_HOST_ID)?.remove?.();
    if (typeof document.querySelectorAll === 'function') {
      for (const stale of document.querySelectorAll('.wm-split-capsule')) {
        stale?.remove?.();
      }
    }
  } catch {
    
  }

  const bridgeConfig = getWindowBridgeConfig();
  const bundleVersion = String(bridgeConfig?.bundleVersion || '');
  const stylesCss = String(bridgeConfig?.stylesCss || '');
  const seedTelemetry =
    (bridgeConfig?.initialTelemetry && typeof bridgeConfig.initialTelemetry === 'object'
      ? bridgeConfig.initialTelemetry
      : null) || carryOverTelemetry;
  if (bridgeConfig?.initialTelemetry) {
    delete bridgeConfig.initialTelemetry;
  }
  if (seedTelemetry) {
    setI18nLanguage(seedTelemetry?.settings?.language);
    telemetryStore.setState({
      telemetry: seedTelemetry,
      minuteTick: Math.floor(Date.now() / 30000),
      syncState: 'idle',
    });
  } else {
    setI18nLanguage(telemetryStore.getState().telemetry?.settings?.language);
  }

  let disposed = false;
  let popoverOpen = false;
  let tooltipOpen = false;
  let multiOpen = false;
  let multiPinned = false;
  let hoverLeaveTimer = null;
  let multiLeaveTimer = null;
  const manualSubExpandMap = new Map();
  const multiTimersMap = new Map();
  let multiLiveTickTimer = null;
  let hasPointerCoords = Boolean(
    carryOverPointer &&
      Number.isFinite(carryOverPointer.x) &&
      Number.isFinite(carryOverPointer.y)
  );
  let lastPointerX = hasPointerCoords ? carryOverPointer.x : -1;
  let lastPointerY = hasPointerCoords ? carryOverPointer.y : -1;
  let layoutMode = 'wide';
  let observedTitlebar = null;
  let dockRafId = 0;
  let lastObservedRouteId = extractHostRouteCascadeId();
  const splitCapsulesMap = new Map();
  let activeAnchorSurface = null;

  function setActiveCapsuleAnchor(surface) {
    if (surface) activeAnchorSurface = surface;
  }

  function getActiveAnchorSurface() {
    return activeAnchorSurface || primarySurface;
  }

  function getAllCapsuleSurfaces() {
    return [primarySurface, ...splitCapsulesMap.values()];
  }

  function recordPointerCoords(e) {
    if (e && Number.isFinite(e.clientX) && Number.isFinite(e.clientY)) {
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      hasPointerCoords = true;
    }
  }

  function isPointerStillInCapsule() {
    const surf = getActiveAnchorSurface();
    if (!hasPointerCoords || document.hidden || !surf?.capsuleBtn?.getBoundingClientRect) {
      return false;
    }
    const r = surf.capsuleBtn.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    let rightBound = r.right;
    if (!surf.topbarUpdateBtn.hasAttribute('hidden') && surf.topbarUpdateBtn.getBoundingClientRect) {
      const ur = surf.topbarUpdateBtn.getBoundingClientRect();
      if (ur.width > 0 && ur.height > 0) {
        rightBound = Math.max(rightBound, ur.right);
      }
    }
    return (
      lastPointerX >= r.left - 1 &&
      lastPointerX <= rightBound + 1 &&
      lastPointerY >= r.top - 1 &&
      lastPointerY <= r.bottom + 1
    );
  }

  function isPointerInMultiZone() {
    const surf = getActiveAnchorSurface();
    if (!hasPointerCoords || document.hidden || surf?.multiBtn?.hasAttribute?.('hidden')) {
      return false;
    }
    const bridgePad = multiOpen ? 12 : 1;
    if (surf.multiBtn.getBoundingClientRect) {
      const mr = surf.multiBtn.getBoundingClientRect();
      if (
        mr.width > 0 &&
        mr.height > 0 &&
        lastPointerX >= mr.left - 1 &&
        lastPointerX <= mr.right + 1 &&
        lastPointerY >= mr.top - bridgePad &&
        lastPointerY <= mr.bottom + bridgePad
      ) {
        return true;
      }
    }
    if (multiOpen && multiPanelEl.getBoundingClientRect) {
      const pr = multiPanelEl.getBoundingClientRect();
      if (
        pr.width > 0 &&
        pr.height > 0 &&
        lastPointerX >= pr.left - 1 &&
        lastPointerX <= pr.right + 1 &&
        lastPointerY >= pr.top - 8 &&
        lastPointerY <= pr.bottom + 12
      ) {
        return true;
      }
    }
    return false;
  }

  function scheduleMultiHoverClose() {
    if (multiLeaveTimer) {
      clearTimeout(multiLeaveTimer);
    }
    multiLeaveTimer = setTimeout(() => {
      multiLeaveTimer = null;
      if (disposed || multiPinned || !multiOpen) return;
      const surf = getActiveAnchorSurface();
      let nativeHover = false;
      try {
        nativeHover = Boolean(
          surf?.multiBtn?.matches?.(':hover') || multiPanelEl.matches?.(':hover')
        );
      } catch {
        nativeHover = false;
      }
      if (nativeHover || isPointerInMultiZone()) {
        return;
      }
      setMultiOpen(false);
    }, 90);
  }

  function bindMultiElapsedTimer(timerKey, sig, rawStartMs, targetEl) {
    const now = Date.now();
    const prev = multiTimersMap.get(timerKey);
    let startMs = prev?.startMs || 0;
    if (!prev || prev.sig !== sig) {
      const validRaw = Number(rawStartMs || 0);
      startMs = validRaw > 0 && validRaw <= now + 2000 ? validRaw : now;
    } else if (startMs <= 0 && Number(rawStartMs) > 0 && Number(rawStartMs) <= now + 2000) {
      startMs = Number(rawStartMs);
    }
    multiTimersMap.set(timerKey, { sig, startMs, el: targetEl });
    const elapsedSec = Math.max(0, (now - startMs) / 1000);
    patchText(targetEl, formatElapsedSec(elapsedSec));
  }

  function tickMultiElapsedDisplay() {
    const now = Date.now();
    for (const entry of multiTimersMap.values()) {
      if (!entry?.el) continue;
      const elapsedSec = entry.startMs > 0 ? Math.max(0, (now - entry.startMs) / 1000) : 0;
      patchText(entry.el, formatElapsedSec(elapsedSec));
    }
  }

  function pauseMultiLiveTicker() {
    if (multiLiveTickTimer) {
      clearInterval(multiLiveTickTimer);
      multiLiveTickTimer = null;
    }
  }

  function stopMultiLiveTicker() {
    pauseMultiLiveTicker();
    multiTimersMap.clear();
  }

  function ensureMultiLiveTicker() {
    if (multiTimersMap.size === 0) {
      stopMultiLiveTicker();
      return;
    }
    if (!multiLiveTickTimer) {
      multiLiveTickTimer = setInterval(tickMultiElapsedDisplay, 1000);
    }
  }

  function inspectSessionInMonitor(cascadeId) {
    if (!cascadeId || cascadeId === 'current') return;
    uiStore.setState({
      activeView: 'overview',
      selectedAgentScope: 'all',
      ctxInspectorAgentId: 'auto',
    });
    telemetryStore.setState({ selectedConversationId: cascadeId });
    void fetchTelemetry({ force: false });
    setMultiOpen(false);
    setPopoverOpen(true);
  }

  // --- 1. / Shadow Host Split View ---
  let isTopbarUpdating = false;

  function createCapsuleSurfaceInstance({ isPrimary = false } = {}) {
    const hostEl = document.createElement('div');
    if (isPrimary) {
      hostEl.id = CAPSULE_HOST_ID;
      hostEl.className = 'wm-capsule-host';
    } else {
      hostEl.className = 'wm-capsule-host wm-split-capsule';
    }
    hostEl.setAttribute('data-dock', 'fixed');
    hostEl.setAttribute('data-layout', 'wide');
    
    hostEl.addEventListener?.('mousedown', (e) => e.stopPropagation?.());
    hostEl.addEventListener?.('click', (e) => e.stopPropagation?.());
    hostEl.addEventListener?.('keydown', (e) => {
      if (e?.key !== 'Escape') {
        e.stopPropagation?.();
      }
    });
    const shadow = hostEl.attachShadow({ mode: 'open' });
    const styleNode = document.createElement('style');
    styleNode.textContent = stylesCss;
    shadow.appendChild(styleNode);

    const surface = {
      isPrimary,
      capsuleHost: hostEl,
      multiBtn: null,
      multiLabel: null,
      capsuleBtn: null,
      capsuleSlots: null,
      capsuleSeps: null,
      topbarUpdateBtn: null,
      topbarUpdateIcon: null,
      topbarUpdateLabel: null,
      updateDot: null,
      layoutMode: 'wide',
      lastSlotCount: 3,
      lastShowMulti: true,
      lastShowUpdate: false,
      cascadeId: '',
      dockTarget: null,
      patchedActionToolbar: null,
      patchedActionToolbarPrevMargin: '',
      appliedComposerPermLayout: null,
    };

    const mDot = h('span', { className: 'wm-multi-dot' });
    const mLabel = h('span', { className: 'wm-multi-label', text: t('capsule.multiZero') });
    const mBtn = h(
      'button',
      {
        type: 'button',
        className: 'wm-multi-btn',
        'aria-label': t('capsule.ariaMulti'),
        'aria-expanded': 'false',
        onClick: (e) => {
          e.stopPropagation();
          const sameAnchor = getActiveAnchorSurface() === surface;
          setActiveCapsuleAnchor(surface);
          if (multiOpen && multiPinned && sameAnchor) {
            setMultiOpen(false);
          } else {
            setMultiOpen(true, { pinned: true });
          }
        },
        onContextmenu: (e) => {
          e.preventDefault();
          e.stopPropagation();
          void fetchTelemetry({ force: true });
        },
        onMouseenter: (e) => {
          recordPointerCoords(e);
          setActiveCapsuleAnchor(surface);
          if (multiLeaveTimer) {
            clearTimeout(multiLeaveTimer);
            multiLeaveTimer = null;
          }
          if (!popoverOpen && !multiPinned) {
            setMultiOpen(true, { pinned: false });
          }
        },
        onMouseleave: (e) => {
          recordPointerCoords(e);
          if (!multiPinned) {
            scheduleMultiHoverClose();
          }
        },
      },
      [mDot, mLabel]
    );

    const slots = [
      createCapsuleSlotNode(0, 'tps'),
      createCapsuleSlotNode(1, 'ttft'),
      createCapsuleSlotNode(2, 'context'),
      createCapsuleSlotNode(3, 'none'),
      createCapsuleSlotNode(4, 'none'),
    ];
    const seps = [
      h('span', { className: 'wm-sep wm-sep-speed', 'data-sep-for-rank': '2' }),
      h('span', { className: 'wm-sep wm-sep-quota', 'data-sep-for-rank': '3' }),
      h('span', { className: 'wm-sep', 'data-sep-for-rank': '', hidden: true }),
      h('span', { className: 'wm-sep', 'data-sep-for-rank': '', hidden: true }),
    ];

    const uDot = h('span', { className: 'wm-update-dot', hidden: true });
    const uIcon = createSvgIcon('arrow-down', { size: 10 });
    const uLabel = h('span', {
      className: 'wm-update-label',
      text: t('capsule.newVersion'),
    });
    const uBtn = h(
      'button',
      {
        type: 'button',
        className: 'wm-update-btn',
        hidden: true,
        'aria-label': t('capsule.ariaUpdateTitle'),
        title: t('capsule.ariaUpdateTitle'),
        onClick: async (e) => {
          e.stopPropagation();
          setActiveCapsuleAnchor(surface);
          if (isTopbarUpdating) return;
          const cs = telemetryStore.getState().telemetry?.cloudStatus;
          const targetUrl =
            cs?.releaseUrl ||
            'https://github.com/Lavich99/antigravity-usage-monitor-th/releases/latest';
          if (typeof window !== 'undefined' && typeof window.open === 'function') {
            window.open(targetUrl, '_blank', 'noopener,noreferrer');
          } else {
            uiStore.setState({ activeView: 'settings' });
            setPopoverOpen(true);
          }
        },
        onMouseenter: (e) => {
          recordPointerCoords(e);
          setActiveCapsuleAnchor(surface);
          if (hoverLeaveTimer) {
            clearTimeout(hoverLeaveTimer);
            hoverLeaveTimer = null;
          }
          if (!popoverOpen && !multiPinned) {
            if (multiOpen) {
              setMultiOpen(false);
            }
            setTooltipOpen(true);
          }
        },
        onMouseleave: (e) => {
          recordPointerCoords(e);
          if (hoverLeaveTimer) {
            clearTimeout(hoverLeaveTimer);
          }
          hoverLeaveTimer = setTimeout(() => {
            hoverLeaveTimer = null;
            if (disposed || popoverOpen) return;
            let nativeHover = false;
            try {
              nativeHover = Boolean(cBtn.matches?.(':hover') || uBtn.matches?.(':hover'));
            } catch {
              nativeHover = false;
            }
            if (nativeHover || isPointerStillInCapsule()) {
              return;
            }
            setTooltipOpen(false);
          }, 40);
        },
      },
      [uIcon, uLabel]
    );

    const cBtn = h(
      'button',
      {
        type: 'button',
        className: 'wm-capsule-btn',
        'aria-label': t('capsule.ariaMonitor'),
        'aria-expanded': 'false',
        onClick: (e) => {
          e.stopPropagation();
          const sameAnchor = getActiveAnchorSurface() === surface;
          setActiveCapsuleAnchor(surface);
          const targetCid = String(surface.cascadeId || '').trim();
          const curActiveCid = String(
            telemetryStore.getState().telemetry?.activeConversation?.cascadeId || ''
          ).trim();
          if (targetCid && targetCid.toLowerCase() !== curActiveCid.toLowerCase()) {
            telemetryStore.setState({ selectedConversationId: targetCid });
            void fetchTelemetry({ force: false });
            setPopoverOpen(true);
            return;
          }
          setPopoverOpen(sameAnchor ? !popoverOpen : true);
        },
        onContextmenu: (e) => {
          e.preventDefault();
          e.stopPropagation();
          void fetchTelemetry({ force: true });
        },
        onMouseenter: (e) => {
          recordPointerCoords(e);
          const prevAnchor = getActiveAnchorSurface();
          setActiveCapsuleAnchor(surface);
          if (hoverLeaveTimer) {
            clearTimeout(hoverLeaveTimer);
            hoverLeaveTimer = null;
          }
          if (!popoverOpen && !multiPinned) {
            if (multiOpen) {
              setMultiOpen(false);
            }
            if (tooltipOpen && prevAnchor !== surface) {
              renderHoverWidgets();
              positionFloatingElements();
            }
            setTooltipOpen(true);
          }
        },
        onMouseleave: (e) => {
          recordPointerCoords(e);
          if (hoverLeaveTimer) {
            clearTimeout(hoverLeaveTimer);
          }
          hoverLeaveTimer = setTimeout(() => {
            hoverLeaveTimer = null;
            if (disposed || popoverOpen) return;
            let nativeHover = false;
            try {
              nativeHover = Boolean(cBtn.matches?.(':hover') || uBtn.matches?.(':hover'));
            } catch {
              nativeHover = false;
            }
            if (nativeHover || isPointerStillInCapsule()) {
              return;
            }
            setTooltipOpen(false);
          }, 40);
        },
      },
      [
        slots[0].el,
        seps[0],
        slots[1].el,
        seps[1],
        slots[2].el,
        seps[2],
        slots[3].el,
        seps[3],
        slots[4].el,
        uDot,
      ]
    );

    shadow.appendChild(mBtn);
    shadow.appendChild(cBtn);
    shadow.appendChild(uBtn);

    surface.multiBtn = mBtn;
    surface.multiLabel = mLabel;
    surface.capsuleBtn = cBtn;
    surface.capsuleSlots = slots;
    surface.capsuleSeps = seps;
    surface.topbarUpdateBtn = uBtn;
    surface.topbarUpdateIcon = uIcon;
    surface.topbarUpdateLabel = uLabel;
    surface.updateDot = uDot;
    return surface;
  }

  const primarySurface = createCapsuleSurfaceInstance({ isPrimary: true });
  activeAnchorSurface = primarySurface;
  const {
    capsuleHost,
    multiBtn,
    multiLabel,
    capsuleBtn,
    capsuleSlots,
    capsuleSeps,
    topbarUpdateBtn,
    topbarUpdateIcon,
    topbarUpdateLabel,
    updateDot,
  } = primarySurface;
  let { lastSlotCount, lastShowMulti, lastShowUpdate } = primarySurface;

  // --- 2. Body Portal Shadow Host ---
  const portalHost = document.createElement('div');
  portalHost.id = PORTAL_HOST_ID;
  portalHost.className = 'wm-portal-host';
  const portalShadow = portalHost.attachShadow({ mode: 'open' });

  const portalStyleEl = document.createElement('style');
  portalStyleEl.textContent = stylesCss;
  portalShadow.appendChild(portalStyleEl);

  const initialSettings = telemetryStore.getState().telemetry?.settings;
  applyAppearanceToRoot(capsuleHost, initialSettings, { includeFontScale: false });
  applyAppearanceToRoot(portalHost, initialSettings, { includeFontScale: true });

  // widgetRegistry hoverModules 0..4
  const hoverUpdateVerText = h('span', { text: t('capsule.hoverNewVerGeneric') });
  const hoverUpdateHintText = h('span', {
    className: 'wm-hover-update-hint',
    text: t('capsule.hoverUpdateHintTopbarGeneric'),
  });
  const hoverUpdateBar = h(
    'div',
    {
      className: 'wm-hover-update-bar',
      hidden: true,
    },
    [
      h('span', { className: 'wm-hover-update-left' }, [
        createSvgIcon('arrow-down', { size: 11 }),
        hoverUpdateVerText,
      ]),
      hoverUpdateHintText,
    ]
  );

  const hoverWidgetsContainer = h('div', { className: 'wm-hover-widgets' });
  const hoverWidgetHost = createDynamicWidgetHost({
    containerEl: hoverWidgetsContainer,
    mode: 'hover',
    isVisibleFn: () => Boolean(tooltipOpen && !disposed),
    initialModuleKeys: DEFAULT_CLIENT_HOVER_MODULES,
  });

  const hoverTipEl = h(
    'div',
    {
      className: 'wm-hover-tip',
      hidden: true,
    },
    [hoverUpdateBar, hoverWidgetsContainer]
  );

  
  function createMultiLiveSubRow() {
    const subBadge = h('span', {
      className: 'agent-badge badge-sub-1',
      text: t('fmt.subBadge', { index: 1 }),
    });
    const subRole = h('span', { className: 'live-sub-role', text: t('fmt.subAgent') });
    const subSummary = h('span', { className: 'live-sub-summary', text: '' });
    const subElapsed = h('span', { className: 'live-sub-elapsed text-mono', text: '0s' });
    const rowEl = h('div', { className: 'live-sub-row' }, [
      h('div', { className: 'live-sub-left' }, [subBadge, subRole, subSummary]),
      subElapsed,
    ]);
    return {
      el: rowEl,
      refs: { rowEl, subBadge, subRole, subSummary, subElapsed },
    };
  }

  function createMultiLiveTaskCard() {
    const dotIcon = createSvgIcon('dot', { size: 11 });
    patchClasses(dotIcon, { 'is-pulsing': true });
    const dotWrap = h('span', { className: 'live-activity-dot' }, [dotIcon]);
    const titleEl = h('strong', { className: 'live-task-title', text: t('live.currentSession') });
    const hereTagEl = h('span', {
      className: 'wm-session-tag is-here',
      hidden: true,
      text: t('multi.hereTag'),
    });
    const metricsEl = h('span', {
      className: 'wm-task-metrics text-mono',
      hidden: true,
      text: '',
    });
    const subToggleBtn = h('button', {
      type: 'button',
      className: 'live-sub-toggle',
      hidden: true,
      text: t('live.subToggleIdle', { total: 0, arrow: '▸' }),
    });
    const elapsedEl = h('span', {
      className: 'live-activity-elapsed text-mono',
      text: '0s',
    });

    const headerEl = h('div', { className: 'live-task-header' }, [
      h('div', { className: 'live-task-title-wrap' }, [dotWrap, titleEl, hereTagEl]),
      h('div', { className: 'live-task-header-right' }, [metricsEl, subToggleBtn, elapsedEl]),
    ]);

    const mainBadge = h('span', {
      className: 'agent-badge badge-main',
      hidden: true,
      text: t('fmt.mainBadge'),
    });
    const mainPhase = h('strong', { className: 'live-activity-phase', text: t('live.thinking') });
    const mainProgress = h('span', {
      className: 'live-activity-progress text-mono',
      hidden: true,
      text: '',
    });
    const mainSep = h('span', { className: 'live-activity-sep', hidden: true, text: '·' });
    const mainDetail = h('span', {
      className: 'live-activity-detail',
      hidden: true,
      text: '',
    });

    const mainRowEl = h('div', { className: 'live-task-main-row' }, [
      mainBadge,
      mainPhase,
      mainProgress,
      mainSep,
      mainDetail,
    ]);

    const subListEl = h('div', { className: 'live-sub-list', hidden: true });
    const cardEl = h('div', { className: 'live-task-card' }, [headerEl, mainRowEl, subListEl]);

    return {
      el: cardEl,
      refs: {
        cardEl,
        dotIcon,
        titleEl,
        hereTagEl,
        metricsEl,
        subToggleBtn,
        elapsedEl,
        mainBadge,
        mainPhase,
        mainProgress,
        mainSep,
        mainDetail,
        subListEl,
      },
    };
  }

  const multiPinBadge = h('span', {
    className: 'wm-pin-badge',
    hidden: true,
    text: t('multi.pinned'),
  });
  const multiRunningMetaEl = h('span', {
    className: 'panel-meta text-mono',
    text: t('multi.loading'),
  });
  const multiEmptyTextEl = h('span', { text: t('multi.empty') });
  const multiEmptyEl = h('div', { className: 'wm-multi-empty' }, [
    h('span', { className: 'wm-multi-empty-left' }, [
      h('span', { className: 'wm-idle-dot' }),
      multiEmptyTextEl,
    ]),
  ]);
  const multiRunningListEl = h('div', {
    className: 'live-activity-list',
    hidden: true,
    'aria-live': 'polite',
  });

  const multiTitleTextEl = h('span', { text: t('multi.title') });
  const multiHeaderEl = h('div', { className: 'panel-header wm-multi-header' }, [
    h('span', { className: 'panel-title' }, [
      createSvgIcon('pulse', { size: 13 }),
      multiTitleTextEl,
      multiPinBadge,
    ]),
    multiRunningMetaEl,
  ]);

  const multiPanelEl = h(
    'div',
    {
      className: 'wm-multi-panel',
      role: 'dialog',
      'aria-label': t('multi.ariaDialog'),
      hidden: true,
      onMouseenter: (e) => {
        recordPointerCoords(e);
        if (multiLeaveTimer) {
          clearTimeout(multiLeaveTimer);
          multiLeaveTimer = null;
        }
      },
      onMouseleave: (e) => {
        recordPointerCoords(e);
        if (!multiPinned) {
          scheduleMultiHoverClose();
        }
      },
    },
    [multiHeaderEl, multiEmptyEl, multiRunningListEl]
  );

  
  uiStore.setState({ monitorVisible: false });
  const appInstance = App();
  const popoverEl = h(
    'div',
    {
      className: 'wm-popover-panel',
      role: 'dialog',
      'aria-label': t('capsule.ariaMonitor'),
      hidden: true,
    },
    [appInstance.el]
  );

  portalShadow.appendChild(multiPanelEl);
  portalShadow.appendChild(hoverTipEl);
  portalShadow.appendChild(popoverEl);
  (document.body || document.documentElement).appendChild(portalHost);

  // --- 3. IDE ---
  let patchedActionToolbar = null;
  let patchedActionToolbarPrevMargin = '';
  let observedWorkbench = null;
  let themeObserver = null;
  const mirroredThemeVars = new Map();
  let mirroredHostFont = '';
  let mirroredHostMonoFont = '';

  function restorePatchedActionToolbar() {
    if (!patchedActionToolbar) return;
    try {
      if (patchedActionToolbar.style) {
        patchedActionToolbar.style.marginLeft = patchedActionToolbarPrevMargin;
      }
    } catch {
      
    }
    patchedActionToolbar = null;
    patchedActionToolbarPrevMargin = '';
  }

  function syncWorkbenchThemeVars() {
    if (disposed) return null;
    try {
      if (
        typeof document === 'undefined' ||
        typeof document.querySelector !== 'function' ||
        typeof window.getComputedStyle !== 'function'
      ) {
        return null;
      }
      const workbenchEl = document.querySelector('.monaco-workbench');
      const rootCs = document.documentElement
        ? window.getComputedStyle(document.documentElement)
        : null;
      const bodyCs = document.body ? window.getComputedStyle(document.body) : null;
      const workbenchCs = workbenchEl ? window.getComputedStyle(workbenchEl) : null;
      const hostFont = String(
        bodyCs?.fontFamily ||
          workbenchCs?.fontFamily ||
          rootCs?.fontFamily ||
          rootCs?.getPropertyValue?.('--vscode-font-family') ||
          ''
      ).trim();
      if (hostFont && hostFont !== mirroredHostFont) {
        portalHost.style.setProperty?.('--ag-host-font-family', hostFont);
        for (const s of getAllCapsuleSurfaces()) {
          s.capsuleHost.style.setProperty?.('--ag-host-font-family', hostFont);
        }
        mirroredHostFont = hostFont;
      }
      const hostMonoFont = String(
        rootCs?.getPropertyValue?.('--vscode-editor-font-family') ||
          workbenchCs?.getPropertyValue?.('--vscode-editor-font-family') ||
          bodyCs?.getPropertyValue?.('--font-mono') ||
          ''
      ).trim();
      if (hostMonoFont && hostMonoFont !== mirroredHostMonoFont) {
        portalHost.style.setProperty?.('--ag-host-font-mono', hostMonoFont);
        for (const s of getAllCapsuleSurfaces()) {
          s.capsuleHost.style.setProperty?.('--ag-host-font-mono', hostMonoFont);
        }
        mirroredHostMonoFont = hostMonoFont;
      }
      const nativeRootBg = String(
        rootCs?.getPropertyValue?.('--background') ||
          bodyCs?.getPropertyValue?.('--background') ||
          ''
      ).trim();
      if (nativeRootBg) {
        if (mirroredThemeVars.size > 0) {
          for (const k of mirroredThemeVars.keys()) {
            portalHost.style.removeProperty?.(k);
            for (const s of getAllCapsuleSurfaces()) {
              s.capsuleHost.style.removeProperty?.(k);
            }
          }
          mirroredThemeVars.clear();
        }
        return workbenchEl || document.documentElement || null;
      }

      const themeSourceEl = workbenchEl || document.documentElement || document.body;
      if (!themeSourceEl) return null;
      const wbCs = window.getComputedStyle(themeSourceEl);
      const pick = (...names) => {
        for (const name of names) {
          const val = String(wbCs?.getPropertyValue?.(name) || '').trim();
          if (val) return val;
        }
        return '';
      };

      const nextVars = [
        [
          '--background',
          pick('--vscode-sideBar-background', '--vscode-editor-background', '--vscode-panel-background'),
        ],
        [
          '--card',
          pick(
            '--vscode-editorWidget-background',
            '--vscode-sideBar-background',
            '--vscode-editor-background'
          ),
        ],
        ['--foreground', pick('--vscode-foreground', '--vscode-editor-foreground')],
        [
          '--muted-foreground',
          pick('--vscode-descriptionForeground', '--vscode-sideBarTitle-foreground'),
        ],
        [
          '--border',
          pick(
            '--vscode-widget-border',
            '--vscode-panel-border',
            '--vscode-commandCenter-border',
            '--vscode-contrastBorder'
          ),
        ],
        [
          '--primary',
          pick('--vscode-textLink-foreground', '--vscode-button-background', '--vscode-focusBorder'),
        ],
        ['--destructive', pick('--vscode-errorForeground', '--vscode-editorError-foreground')],
      ];

      for (const [cssVar, val] of nextVars) {
        const prevVal = mirroredThemeVars.get(cssVar) || '';
        if (val) {
          if (prevVal !== val || splitCapsulesMap.size > 0) {
            portalHost.style.setProperty?.(cssVar, val);
            for (const s of getAllCapsuleSurfaces()) {
              s.capsuleHost.style.setProperty?.(cssVar, val);
            }
            mirroredThemeVars.set(cssVar, val);
          }
        } else if (prevVal) {
          if (typeof portalHost.style.removeProperty === 'function') {
            portalHost.style.removeProperty(cssVar);
          } else {
            portalHost.style.setProperty?.(cssVar, '');
          }
          for (const s of getAllCapsuleSurfaces()) {
            if (typeof s.capsuleHost.style.removeProperty === 'function') {
              s.capsuleHost.style.removeProperty(cssVar);
            } else {
              s.capsuleHost.style.setProperty?.(cssVar, '');
            }
          }
          mirroredThemeVars.delete(cssVar);
        }
      }
      return themeSourceEl;
    } catch {
      return null;
    }
  }

  function ensureWorkbenchThemeObserved() {
    const wb = syncWorkbenchThemeVars();
    if (wb && wb !== observedWorkbench && themeObserver) {
      observedWorkbench = wb;
      try {
        themeObserver.observe(wb, { attributes: true, attributeFilter: ['class', 'style'] });
      } catch {
        
      }
    }
  }

  function resolveRuntimeDockTarget() {
    return resolveActiveDockTarget({
      capsuleNode: capsuleHost,
      portalNode: portalHost,
      patchedNode: patchedActionToolbar,
    });
  }

  function isDockPlacementSynced(dock) {
    const curDockAttr = capsuleHost.getAttribute('data-dock');
    if (!capsuleHost.isConnected || !portalHost.isConnected) return false;
    if (!dock) {
      if (isIdeExtensionChatFrame()) {
        return curDockAttr === 'pending-composer' && capsuleHost.style.display === 'none';
      }
      return curDockAttr === 'fixed';
    }
    if (capsuleHost.style.display === 'none') return false;
    if (!dock.targetContainer?.contains?.(capsuleHost) || curDockAttr !== dock.kind) return false;
    if ((primarySurface.cascadeId || '') !== (dock.cascadeId || '')) return false;
    const curTel = telemetryStore.getState().telemetry;
    const wantPermLeft = Boolean(curTel?.settings?.moveComposerPermissionLeft);
    if (dock.kind === 'composer') {
      if (dock.anchorNode) {
        if (!isImmediatelyBeforeNode(capsuleHost, dock.anchorNode)) return false;
      } else {
        const lastEl =
          dock.targetContainer.lastElementChild !== undefined
            ? dock.targetContainer.lastElementChild
            : dock.targetContainer.children?.[dock.targetContainer.children.length - 1] ||
              dock.targetContainer.lastChild;
        if (lastEl !== capsuleHost) return false;
      }
      const expectPermAttr = wantPermLeft && Boolean(dock.permLayout) ? '1' : null;
      if ((capsuleHost.getAttribute?.('data-composer-perm-left') || null) !== expectPermAttr) {
        return false;
      }
      if (expectPermAttr === '1' && dock.permLayout?.permEl?.getAttribute?.('data-wm-composer-perm') !== '1') {
        return false;
      }
    }
    const rawMountMode =
      curTel?.settings?.windowMountMode ??
      (typeof window !== 'undefined' ? window.__AGUsageMonitorBridge?.mountMode : undefined);
    const curMountMode = normalizeClientWindowMountMode(
      rawMountMode,
      curTel?.settings?.enableWindowOverlay
    );
    const secTargets = findSecondarySplitDockTargets(dock, curMountMode, portalHost);
    if (secTargets.length !== splitCapsulesMap.size) return false;
    for (const target of secTargets) {
      const surf = splitCapsulesMap.get(target.keyNode);
      if (!surf || !surf.capsuleHost?.isConnected) return false;
      if (!target.targetContainer?.contains?.(surf.capsuleHost)) return false;
      if ((surf.cascadeId || '') !== (target.cascadeId || '')) return false;
      if (target.kind === 'composer') {
        const secExpectPerm = wantPermLeft && Boolean(target.permLayout) ? '1' : null;
        if ((surf.capsuleHost.getAttribute?.('data-composer-perm-left') || null) !== secExpectPerm) {
          return false;
        }
      }
    }
    return true;
  }

  function updateFixedFallbackPosition() {
    const dockMode = capsuleHost.getAttribute('data-dock');
    if (dockMode === 'flow' || dockMode === 'composer') {
      capsuleHost.style.top = '';
      capsuleHost.style.right = '';
      return;
    }
    try {
      const vw = Number(window.innerWidth || 1280);
      let rightOffset = 144;
      const anchor = findNativeTopRightAnchor();
      if (anchor?.getBoundingClientRect) {
        const r = anchor.getBoundingClientRect();
        if (r.width > 0 && r.left > 0 && r.left < vw) {
          rightOffset = Math.max(144, Math.ceil(vw - r.left + 6));
        }
      }
      capsuleHost.style.top = '7px';
      capsuleHost.style.right = `${rightOffset}px`;
    } catch {
      
    }
  }

  function measureAvailableTitlebarWidth(dockTarget, hostNode = capsuleHost) {
    try {
      const titlebar = dockTarget?.titlebar || null;
      if (dockTarget?.kind === 'composer' && titlebar?.getBoundingClientRect) {
        const movePermLeft = Boolean(telemetryStore.getState().telemetry?.settings?.moveComposerPermissionLeft);
        if (movePermLeft && dockTarget.permLayout?.rowEl?.getBoundingClientRect) {
          const pl = dockTarget.permLayout;
          const rowRect = pl.rowEl.getBoundingClientRect();
          if (rowRect.width > 0) {
            let leftUsed = 0;
            for (const ln of pl.leftNodes || []) {
              const lr = ln?.getBoundingClientRect?.();
              if (!lr) continue;
              // flex-1 wrapper spans unused empty space before CSS reorder applies; sum its visible children instead
              if (ln.children?.length > 0 && pl.kind === 'nested-right') {
                let childSum = 0;
                for (const ch of ln.children) {
                  const cr = ch?.getBoundingClientRect?.();
                  if (cr && cr.width > 0) childSum += cr.width;
                }
                leftUsed += childSum > 0 ? childSum : lr.width;
              } else {
                leftUsed += Math.max(0, lr.width);
              }
            }
            const permW = Math.max(0, pl.permEl?.getBoundingClientRect?.()?.width || 0);
            let actionsW = 0;
            for (const act of pl.actionEls || []) {
              actionsW += Math.max(0, act?.getBoundingClientRect?.()?.width || 0);
            }
            return rowRect.width - leftUsed - permW - actionsW - 24;
          }
        }
        const cRect = titlebar.getBoundingClientRect();
        const aRect = dockTarget.anchorNode?.getBoundingClientRect?.();
        if (cRect.width > 0) {
          const leftEdge =
            Number.isFinite(dockTarget.leftClusterRightEdge) &&
            dockTarget.leftClusterRightEdge > cRect.left + 12
              ? dockTarget.leftClusterRightEdge
              : cRect.left + 12;
          const leftOccupied = Math.max(12, leftEdge - cRect.left);
          if (aRect && aRect.width > 0) {
            const rightOccupied = Math.max(aRect.width + 8, cRect.right - aRect.left);
            return cRect.width - leftOccupied - rightOccupied - 16;
          }
          if (!dockTarget.anchorNode) {
            return cRect.width - leftOccupied - 28;
          }
        }
      }

      if (dockTarget?.kind === 'ide-titlebar' && titlebar?.getBoundingClientRect) {
        const tbRect = titlebar.getBoundingClientRect();
        if (tbRect.width > 0) {
          let leftContentWidth = 12;
          const leftGroup =
            titlebar.querySelector?.(':scope > .titlebar-left') ||
            titlebar.querySelector?.('.titlebar-left');
          if (leftGroup) {
            let leftSum = 0;
            if (typeof window.getComputedStyle === 'function') {
              leftSum += parseFloat(window.getComputedStyle(leftGroup).paddingLeft) || 0;
            }
            if (leftGroup.children) {
              for (const child of leftGroup.children) {
                if (child?.getBoundingClientRect) {
                  leftSum += Math.max(0, child.getBoundingClientRect().width);
                }
              }
            }
            leftContentWidth = Math.min(Math.round(tbRect.width * 0.45), Math.max(12, leftSum));
          }

          let minCenterWidth = 0;
          const centerGroup =
            titlebar.querySelector?.(':scope > .titlebar-center') ||
            titlebar.querySelector?.('.titlebar-center');
          if (centerGroup?.getBoundingClientRect) {
            const cr = centerGroup.getBoundingClientRect();
            if (cr.width > 0 && cr.height > 0) {
              minCenterWidth = Math.min(220, Math.ceil(cr.width));
            }
          }

          let rightSiblingsWidth = 0;
          let hasVisibleWindowControls = false;
          const rightGroup = dockTarget.targetContainer;
          if (rightGroup?.children) {
            for (const child of rightGroup.children) {
              if (child === hostNode || isAnyOverlayHostNode(child) || !child?.getBoundingClientRect) continue;
              const cw = Math.max(0, child.getBoundingClientRect().width);
              rightSiblingsWidth += cw;
              if (cw > 0 && child.classList?.contains?.('window-controls-container')) {
                hasVisibleWindowControls = true;
              }
            }
          }
          if (!hasVisibleWindowControls && navigator?.windowControlsOverlay?.visible) {
            const wcoRect = navigator.windowControlsOverlay.getTitlebarAreaRect?.();
            if (wcoRect && wcoRect.width > 0 && tbRect.right > wcoRect.right + 4) {
              rightSiblingsWidth += tbRect.right - wcoRect.right;
            }
          }

          return tbRect.width - leftContentWidth - minCenterWidth - rightSiblingsWidth - 28;
        }
      }

      if (titlebar?.getBoundingClientRect) {
        const tbRect = titlebar.getBoundingClientRect();
        if (tbRect.width > 0) {
          const titleEl = titlebar.firstElementChild;
          const titleInner = titleEl?.firstElementChild;
          const contentStart = titleInner?.getBoundingClientRect
            ? Math.max(8, titleInner.getBoundingClientRect().left - tbRect.left)
            : tbRect.left < 168
              ? 168 - tbRect.left
              : 12;
          const minTitleWidth = 180;
          let siblingButtonsWidth = 64;
          let rightPad = 8;
          const rightGroup = hostNode.parentElement;
          if (rightGroup && rightGroup !== titlebar) {
            const auxOpen =
              typeof document.querySelector === 'function' &&
              Boolean(document.querySelector('[data-testid="aux-pane-sash"]'));
            const root =
              typeof document.querySelector === 'function'
                ? document.querySelector('div.h-screen.w-screen')
                : null;
            const rightClusterVar =
              root?.style?.getPropertyValue?.('--right-cluster-width')?.trim() || '';
            if (auxOpen) {
              rightPad = 8;
            } else if (rightClusterVar) {
              rightPad = Math.max(8, (parseFloat(rightClusterVar) || 44) - 4);
            } else if (typeof window.getComputedStyle === 'function') {
              rightPad = parseFloat(window.getComputedStyle(rightGroup).paddingRight) || 0;
            }
            if (rightGroup.children) {
              let sum = 0;
              for (const child of rightGroup.children) {
                if (child !== hostNode && !isAnyOverlayHostNode(child) && child.getBoundingClientRect) {
                  sum += child.getBoundingClientRect().width;
                }
              }
              if (sum > 0) siblingButtonsWidth = sum + 8;
            }
          }
          return tbRect.width - contentStart - minTitleWidth - rightPad - siblingButtonsWidth;
        }
      }
      if (window.innerWidth) {
        return window.innerWidth - 360;
      }
    } catch {
      
    }
    return 320;
  }

  function positionFloatingElements() {
    const surf = getActiveAnchorSurface();
    const anchorBtn = surf?.capsuleBtn || capsuleBtn;
    const anchorMulti = surf?.multiBtn || multiBtn;
    const anchorHost = surf?.capsuleHost || capsuleHost;
    const anchorUpd = surf?.topbarUpdateBtn || topbarUpdateBtn;
    if (disposed || !anchorBtn.getBoundingClientRect) return;
    try {
      const bRect = anchorBtn.getBoundingClientRect();
      if (bRect.width === 0 && bRect.height === 0) return;
      const vw = Number(window.innerWidth || 1280);
      const vh = Number(window.innerHeight || 800);
      const navRight = getLeftSidebarRightEdge(vw);
      const minLeft = navRight > 0 ? Math.max(12, navRight + 12) : 12;
      const defaultCardW = Math.min(FLOATING_CARD_WIDTH, Math.max(280, vw - 24));
      const defaultMultiW = Math.min(MULTI_PANEL_WIDTH, Math.max(280, vw - 24));
      const isDockComposer = anchorHost.getAttribute('data-dock') === 'composer';

      if (multiOpen) {
        const mRect = anchorMulti.getBoundingClientRect?.() || bRect;
        const anchorRect = mRect.width > 0 || mRect.height > 0 ? mRect : bRect;
        const rawW =
          Number(multiPanelEl.offsetWidth) ||
          Number(multiPanelEl.getBoundingClientRect?.().width) ||
          defaultMultiW;
        const panelW = Math.min(rawW, Math.max(280, vw - minLeft - 12));
        const panelH =
          Number(multiPanelEl.offsetHeight) ||
          Number(multiPanelEl.getBoundingClientRect?.().height) ||
          320;
        const spaceBelowMulti = vh - anchorRect.bottom - 12;
        const spaceAboveMulti = anchorRect.top - 16;
        const openMultiAbove =
          (isDockComposer && spaceAboveMulti > spaceBelowMulti) ||
          (anchorRect.bottom + 6 + panelH > vh - 8 && spaceAboveMulti > spaceBelowMulti);

        let top;
        let maxMultiH;
        if (openMultiAbove) {
          maxMultiH = Math.max(180, Math.floor(anchorRect.top - 20));
          multiPanelEl.style.maxHeight = `${maxMultiH}px`;
          const effMultiH = Math.min(Number(multiPanelEl.offsetHeight) || panelH, maxMultiH);
          top = Math.max(12, Math.round(anchorRect.top - effMultiH - 8));
        } else {
          top = Math.max(38, Math.round(anchorRect.bottom + 6));
          maxMultiH = Math.max(240, vh - top - 12);
          multiPanelEl.style.maxHeight = `${maxMultiH}px`;
        }
        patchClasses(multiPanelEl, { 'is-above': openMultiAbove });
        let left = Math.round(anchorRect.left);
        left = Math.min(left, vw - panelW - 12);
        left = Math.max(minLeft, left);
        multiPanelEl.style.top = `${top}px`;
        multiPanelEl.style.left = `${left}px`;
      }

      const rightAnchorEdge =
        !anchorUpd.hasAttribute('hidden') && anchorUpd.getBoundingClientRect
          ? Math.max(bRect.right, anchorUpd.getBoundingClientRect().right || 0)
          : bRect.right;

      if (popoverOpen) {
        const maxPopCardW = Math.max(280, vw - minLeft - 12);
        const curSettings = telemetryStore.getState().telemetry?.settings;
        const popWidthMode = normalizeClientPopoverWidthMode(curSettings?.popoverWidthMode);
        let desiredPopW = Math.min(POPOVER_BASE_WIDTH, maxPopCardW);
        if (popWidthMode === 'custom') {
          desiredPopW = Math.min(
            normalizeClientPopoverWidth(curSettings?.popoverWidth),
            maxPopCardW
          );
        } else if (typeof popoverEl.querySelectorAll === 'function') {
          const panes = popoverEl.querySelectorAll('.table-viewport.is-step-table');
          for (const pane of panes) {
            let anc = pane;
            let inHiddenTree = false;
            while (anc && anc !== popoverEl) {
              if (anc.hasAttribute?.('hidden')) {
                inHiddenTree = true;
                break;
              }
              anc = anc.parentElement || anc.parentNode;
            }
            if (inHiddenTree) continue;
            const tableEl = pane.querySelector?.('.steps-data-table') || pane.firstElementChild;
            if (!tableEl) continue;
            const paneClientW = Number(pane.clientWidth || 0);
            const curPopW = Number(
              popoverEl.offsetWidth ||
                popoverEl.getBoundingClientRect?.().width ||
                POPOVER_BASE_WIDTH
            );
            let naturalTableW = 0;
            if (tableEl.style) {
              const prevW = tableEl.style.width || '';
              tableEl.style.width = 'max-content';
              naturalTableW = Math.ceil(
                Number(
                  tableEl.getBoundingClientRect?.().width ||
                    tableEl.scrollWidth ||
                    tableEl.offsetWidth ||
                    0
                )
              );
              tableEl.style.width = prevW;
            } else {
              naturalTableW = Math.ceil(Number(tableEl.scrollWidth || tableEl.offsetWidth || 0));
            }
            if (naturalTableW > 0) {
              const chromeW =
                paneClientW > 0 && curPopW >= paneClientW
                  ? Math.max(24, curPopW - paneClientW)
                  : 34;
              desiredPopW = Math.max(
                desiredPopW,
                Math.min(POPOVER_MAX_AUTO_WIDTH, maxPopCardW, naturalTableW + chromeW + 4)
              );
            }
          }
        }
        popoverEl.style.setProperty?.('--wm-popover-w', `${desiredPopW}px`);
        popoverEl.style.width = `${desiredPopW}px`;

        const rawW =
          Number(popoverEl.offsetWidth) ||
          Number(popoverEl.getBoundingClientRect?.().width) ||
          desiredPopW;
        const panelW = Math.min(rawW, maxPopCardW);
        const spaceBelowPop = vh - bRect.bottom - 12;
        const spaceAbovePop = bRect.top - 16;
        const openPopAbove =
          (isDockComposer && spaceAbovePop > spaceBelowPop) ||
          (spaceBelowPop < 360 && spaceAbovePop > spaceBelowPop);

        let top;
        if (openPopAbove) {
          const maxPopH = Math.max(240, Math.floor(bRect.top - 20));
          const targetPopH = Math.min(588, maxPopH);
          popoverEl.style.height = `${targetPopH}px`;
          popoverEl.style.maxHeight = `${maxPopH}px`;
          const actualPopH = Math.min(Number(popoverEl.offsetHeight) || targetPopH, maxPopH);
          top = Math.max(12, Math.round(bRect.top - actualPopH - 8));
        } else {
          popoverEl.style.height = '';
          top = Math.max(38, Math.min(vh - 140, Math.round(bRect.bottom + 6)));
          popoverEl.style.maxHeight = `${Math.max(240, vh - top - 12)}px`;
        }
        patchClasses(popoverEl, { 'is-above': openPopAbove });
        let left = Math.round(rightAnchorEdge - panelW);
        left = Math.min(left, vw - panelW - 12);
        left = Math.max(minLeft, left);
        popoverEl.style.top = `${top}px`;
        popoverEl.style.left = `${left}px`;
      }

      if (tooltipOpen && !popoverOpen && !multiOpen) {
        const rawW =
          Number(hoverTipEl.offsetWidth) ||
          Number(hoverTipEl.getBoundingClientRect?.().width) ||
          defaultCardW;
        const tipW = Math.min(rawW, Math.max(280, vw - minLeft - 12));
        const tipH =
          Number(hoverTipEl.offsetHeight) ||
          Number(hoverTipEl.getBoundingClientRect?.().height) ||
          480;
        const spaceBelowTip = vh - bRect.bottom - 12;
        const spaceAboveTip = bRect.top - 16;
        const openTipAbove =
          (isDockComposer && spaceAboveTip > spaceBelowTip) ||
          (bRect.bottom + 6 + tipH > vh - 8 && spaceAboveTip > spaceBelowTip);

        let top;
        if (openTipAbove) {
          const maxTipH = Math.max(220, Math.floor(bRect.top - 20));
          hoverTipEl.style.maxHeight = `${maxTipH}px`;
          const effTipH = Math.min(Number(hoverTipEl.offsetHeight) || tipH, maxTipH);
          top = Math.max(12, Math.round(bRect.top - effTipH - 8));
        } else {
          top = Math.max(38, Math.round(bRect.bottom + 6));
          hoverTipEl.style.maxHeight = `${Math.max(240, vh - top - 12)}px`;
        }
        patchClasses(hoverTipEl, { 'is-above': openTipAbove });
        let left = Math.round(rightAnchorEdge - tipW);
        left = Math.min(left, vw - tipW - 12);
        left = Math.max(minLeft, left);
        hoverTipEl.style.top = `${top}px`;
        hoverTipEl.style.left = `${left}px`;
      }
    } catch {
      
    }
  }

  function updateSurfaceResponsiveLayout(surface, dockTargetOverride = undefined) {
    if (disposed || !surface) return;
    const dockTarget =
      dockTargetOverride !== undefined
        ? dockTargetOverride
        : surface.isPrimary
          ? resolveRuntimeDockTarget()
          : surface.dockTarget;
    const avail = measureAvailableTitlebarWidth(dockTarget, surface.capsuleHost);
    const curTel = telemetryStore.getState().telemetry;
    const showMulti = curTel?.settings?.showTopbarMultiSession !== false;
    const curUpdateMode = normalizeClientUpdateMode(
      curTel?.settings?.pluginUpdateMode,
      curTel?.settings?.autoUpdatePlugin
    );
    const hasUpdate = Boolean(curTel?.cloudStatus?.updateAvailable) && curUpdateMode !== 'off';
    const slotCount = normalizeClientTopbarSlots(curTel?.settings?.topbarCapsuleSlots).length;
    const nextMode = computeCapsuleLayoutMode(avail, surface.layoutMode || 'wide', {
      showMulti,
      hasUpdate,
      slotCount,
    });
    if (nextMode !== surface.layoutMode) {
      surface.layoutMode = nextMode;
      surface.capsuleHost.setAttribute('data-layout', nextMode);
      if (surface.isPrimary) {
        layoutMode = nextMode;
      }
    }
  }

  function updateResponsiveLayout(dockOverride = undefined) {
    if (disposed) return;
    updateSurfaceResponsiveLayout(primarySurface, dockOverride);
    for (const splitSurf of splitCapsulesMap.values()) {
      updateSurfaceResponsiveLayout(splitSurf, splitSurf.dockTarget);
    }
    if (capsuleHost.getAttribute('data-dock') === 'fixed') {
      updateFixedFallbackPosition();
    }
    if (popoverOpen || tooltipOpen || multiOpen) {
      positionFloatingElements();
    }
  }

  let resizeObserver = null;

  function restoreSurfaceActionToolbar(surface) {
    if (!surface?.patchedActionToolbar) return;
    try {
      if (surface.patchedActionToolbar.style) {
        surface.patchedActionToolbar.style.marginLeft = surface.patchedActionToolbarPrevMargin || '';
      }
    } catch {
      
    }
    surface.patchedActionToolbar = null;
    surface.patchedActionToolbarPrevMargin = '';
  }

  function clearSurfaceComposerPermLayout(surface) {
    const prev = surface?.appliedComposerPermLayout;
    if (!prev) return;
    const others = getAllCapsuleSurfaces().filter((s) => s && s !== surface && s.appliedComposerPermLayout);
    const isOwnedByOther = (key, node) =>
      Boolean(
        node &&
          others.some((s) => {
            const p = s.appliedComposerPermLayout;
            if (!p) return false;
            if (Array.isArray(p[key])) return p[key].includes(node);
            return p[key] === node;
          })
      );
    try {
      if (!isOwnedByOther('rowEl', prev.rowEl)) {
        prev.rowEl?.removeAttribute?.('data-wm-composer-row');
      }
      for (const ln of prev.leftNodes || []) {
        if (!isOwnedByOther('leftNodes', ln)) {
          ln?.removeAttribute?.('data-wm-composer-left');
        }
      }
      if (!isOwnedByOther('rightEl', prev.rightEl)) {
        prev.rightEl?.removeAttribute?.('data-wm-composer-right');
      }
      if (!isOwnedByOther('permEl', prev.permEl)) {
        prev.permEl?.removeAttribute?.('data-wm-composer-perm');
      }
      for (const act of prev.actionEls || []) {
        if (!isOwnedByOther('actionEls', act)) {
          act?.removeAttribute?.('data-wm-composer-actions');
        }
      }
    } catch {
      // ignore attribute cleanup error
    }
    surface.appliedComposerPermLayout = null;
  }

  function syncSurfaceComposerPermLayout(surface, permLayout, enabled) {
    if (!enabled || !permLayout) {
      clearSurfaceComposerPermLayout(surface);
      patchAttr(surface.capsuleHost, 'data-composer-perm-left', null);
      return false;
    }
    const prev = surface.appliedComposerPermLayout;
    const sameNodes =
      prev &&
      prev.rowEl === permLayout.rowEl &&
      prev.rightEl === permLayout.rightEl &&
      prev.permEl === permLayout.permEl;
    if (!sameNodes) {
      clearSurfaceComposerPermLayout(surface);
    }
    syncComposerLayoutStyleElement(true);
    try {
      permLayout.rowEl?.setAttribute?.('data-wm-composer-row', '1');
      for (const ln of permLayout.leftNodes || []) {
        ln?.setAttribute?.('data-wm-composer-left', '1');
      }
      permLayout.rightEl?.setAttribute?.('data-wm-composer-right', '1');
      permLayout.permEl?.setAttribute?.('data-wm-composer-perm', '1');
      for (const act of permLayout.actionEls || []) {
        act?.setAttribute?.('data-wm-composer-actions', '1');
      }
      surface.appliedComposerPermLayout = permLayout;
      patchAttr(surface.capsuleHost, 'data-composer-perm-left', '1');
      return true;
    } catch {
      clearSurfaceComposerPermLayout(surface);
      patchAttr(surface.capsuleHost, 'data-composer-perm-left', null);
      return false;
    }
  }

  function refreshComposerLayoutStyleGlobalState() {
    const anyActive = getAllCapsuleSurfaces().some((s) => Boolean(s?.appliedComposerPermLayout));
    syncComposerLayoutStyleElement(anyActive);
  }

  function disposeSecondarySplitSurface(keyNode, surface) {
    cancelCapsuleSlotAnimations(surface?.capsuleSlots);
    restoreSurfaceActionToolbar(surface);
    clearSurfaceComposerPermLayout(surface);
    if (activeAnchorSurface === surface) {
      activeAnchorSurface = primarySurface;
      if (tooltipOpen) {
        setTooltipOpen(false);
      } else if (popoverOpen) {
        positionFloatingElements();
      }
    }
    try {
      surface.capsuleHost?.remove?.();
    } catch {
      // ignore remove error
    }
    if (keyNode !== undefined) {
      splitCapsulesMap.delete(keyNode);
    }
    refreshComposerLayoutStyleGlobalState();
  }

  function dockCapsuleSurfaceIntoTarget(surface, dockTarget) {
    const hostEl = surface.capsuleHost;
    if (hostEl.style.display === 'none') {
      hostEl.style.display = '';
    }
    surface.dockTarget = dockTarget;
    surface.cascadeId = String(dockTarget.cascadeId || '');
    const { kind, titlebar, targetContainer, actionToolbar } = dockTarget;
    const wantPermLeft = Boolean(
      telemetryStore.getState().telemetry?.settings?.moveComposerPermissionLeft
    );
    if (kind === 'composer') {
      if (surface.patchedActionToolbar !== actionToolbar) {
        restoreSurfaceActionToolbar(surface);
        if (actionToolbar?.style) {
          surface.patchedActionToolbar = actionToolbar;
          surface.patchedActionToolbarPrevMargin = actionToolbar.style.marginLeft || '';
          actionToolbar.style.marginLeft = '0px';
        }
      }
      if (dockTarget.anchorNode) {
        if (
          (hostEl.parentElement || hostEl.parentNode) !== targetContainer ||
          !isImmediatelyBeforeNode(hostEl, dockTarget.anchorNode)
        ) {
          targetContainer.insertBefore(hostEl, dockTarget.anchorNode);
        }
      } else {
        const lastEl =
          targetContainer.lastElementChild !== undefined
            ? targetContainer.lastElementChild
            : targetContainer.children?.[targetContainer.children.length - 1] ||
              targetContainer.lastChild;
        if (
          (hostEl.parentElement || hostEl.parentNode) !== targetContainer ||
          lastEl !== hostEl
        ) {
          targetContainer.appendChild(hostEl);
        }
      }
      patchAttr(hostEl, 'data-dock', 'composer');
      patchAttr(
        hostEl,
        'data-composer-push',
        dockTarget.needsAutoMarginTransfer ? '1' : null
      );
      syncSurfaceComposerPermLayout(surface, dockTarget.permLayout, wantPermLeft);
    } else {
      clearSurfaceComposerPermLayout(surface);
      patchAttr(hostEl, 'data-composer-perm-left', null);
      restoreSurfaceActionToolbar(surface);
      if (hostEl.parentElement !== targetContainer) {
        if (targetContainer.firstChild && targetContainer !== titlebar) {
          targetContainer.insertBefore(hostEl, targetContainer.firstChild);
        } else {
          targetContainer.appendChild(hostEl);
        }
      }
      patchAttr(hostEl, 'data-dock', 'flow');
      patchAttr(hostEl, 'data-composer-push', null);
    }
    if (hostEl.style.top) hostEl.style.top = '';
    if (hostEl.style.right) hostEl.style.right = '';
  }

  function syncSecondarySplitCapsules(primaryDock) {
    const curSettings = telemetryStore.getState().telemetry?.settings;
    const rawMountMode =
      curSettings?.windowMountMode ??
      (typeof window !== 'undefined' ? window.__AGUsageMonitorBridge?.mountMode : undefined);
    const curMountMode = normalizeClientWindowMountMode(
      rawMountMode,
      curSettings?.enableWindowOverlay
    );
    const secondaryTargets = findSecondarySplitDockTargets(primaryDock, curMountMode, portalHost);
    const nextKeys = new Set(secondaryTargets.map((t) => t.keyNode));

    for (const [keyNode, surf] of [...splitCapsulesMap.entries()]) {
      if (!nextKeys.has(keyNode) || !keyNode?.isConnected) {
        disposeSecondarySplitSurface(keyNode, surf);
      }
    }

    let splitNeedsRender = false;
    for (const target of secondaryTargets) {
      let surf = splitCapsulesMap.get(target.keyNode);
      if (!surf) {
        splitNeedsRender = true;
        surf = createCapsuleSurfaceInstance({ isPrimary: false });
        if (mirroredHostFont) {
          surf.capsuleHost.style.setProperty?.('--ag-host-font-family', mirroredHostFont);
        }
        if (mirroredHostMonoFont) {
          surf.capsuleHost.style.setProperty?.('--ag-host-font-mono', mirroredHostMonoFont);
        }
        for (const [cssVar, val] of mirroredThemeVars.entries()) {
          surf.capsuleHost.style.setProperty?.(cssVar, val);
        }
        splitCapsulesMap.set(target.keyNode, surf);
      } else if ((surf.cascadeId || '') !== String(target.cascadeId || '')) {
        splitNeedsRender = true;
      }
      dockCapsuleSurfaceIntoTarget(surf, target);
      if (resizeObserver && target.titlebar) {
        try {
          resizeObserver.observe(target.titlebar);
        } catch {
          // ignore resize observe errors
        }
      }
    }
    if (splitNeedsRender && telemetryStore.getState().telemetry) {
      renderCapsuleTelemetry();
    }
  }

  function ensureCapsuleDocked() {
    if (disposed) return false;
    const bodyOrDoc = document.body || document.documentElement;
    if (bodyOrDoc && !portalHost.isConnected) {
      bodyOrDoc.appendChild(portalHost);
    }
    ensureWorkbenchThemeObserved();

    const dockTarget = resolveRuntimeDockTarget();
    if (dockTarget) {
      dockCapsuleSurfaceIntoTarget(primarySurface, dockTarget);
      patchedActionToolbar = primarySurface.patchedActionToolbar;
      patchedActionToolbarPrevMargin = primarySurface.patchedActionToolbarPrevMargin;

      if (observedTitlebar !== dockTarget.titlebar) {
        observedTitlebar = dockTarget.titlebar;
        try {
          if (resizeObserver) {
            resizeObserver.disconnect();
            if (dockTarget.titlebar) resizeObserver.observe(dockTarget.titlebar);
            if (document.body) resizeObserver.observe(document.body);
          }
        } catch {
          
        }
      }
      syncSecondarySplitCapsules(dockTarget);
      refreshComposerLayoutStyleGlobalState();
    } else if (isIdeExtensionChatFrame()) {
      for (const [keyNode, surf] of [...splitCapsulesMap.entries()]) {
        disposeSecondarySplitSurface(keyNode, surf);
      }
      restorePatchedActionToolbar();
      clearSurfaceComposerPermLayout(primarySurface);
      patchAttr(capsuleHost, 'data-composer-perm-left', null);
      refreshComposerLayoutStyleGlobalState();
      primarySurface.patchedActionToolbar = null;
      primarySurface.patchedActionToolbarPrevMargin = '';
      if (popoverOpen) setPopoverOpen(false);
      if (multiOpen) setMultiOpen(false);
      if (tooltipOpen) setTooltipOpen(false);
      if (bodyOrDoc && (capsuleHost.parentElement || capsuleHost.parentNode) !== bodyOrDoc) {
        bodyOrDoc.appendChild(capsuleHost);
      }
      capsuleHost.style.display = 'none';
      patchAttr(capsuleHost, 'data-dock', 'pending-composer');
      patchAttr(capsuleHost, 'data-composer-push', null);
    } else if (bodyOrDoc) {
      for (const [keyNode, surf] of [...splitCapsulesMap.entries()]) {
        disposeSecondarySplitSurface(keyNode, surf);
      }
      if (capsuleHost.style.display === 'none') {
        capsuleHost.style.display = '';
      }
      restorePatchedActionToolbar();
      clearSurfaceComposerPermLayout(primarySurface);
      patchAttr(capsuleHost, 'data-composer-perm-left', null);
      refreshComposerLayoutStyleGlobalState();
      primarySurface.patchedActionToolbar = null;
      primarySurface.patchedActionToolbarPrevMargin = '';
      if (capsuleHost.parentElement !== bodyOrDoc) {
        bodyOrDoc.appendChild(capsuleHost);
      }
      patchAttr(capsuleHost, 'data-dock', 'fixed');
      patchAttr(capsuleHost, 'data-composer-push', null);
      updateFixedFallbackPosition();
    }

    updateResponsiveLayout(dockTarget);
    return Boolean(capsuleHost.isConnected && portalHost.isConnected);
  }

  function scheduleDockSync() {
    if (disposed) return;
    if (typeof requestAnimationFrame === 'function') {
      if (dockRafId) return;
      dockRafId = requestAnimationFrame(() => {
        dockRafId = 0;
        ensureCapsuleDocked();
      });
    } else {
      ensureCapsuleDocked();
    }
  }

  function refreshActiveViewScrollbars() {
    const activeView = uiStore.getState().activeView;
    const refs = appInstance.refs;
    if (activeView === 'overview') {
      refs?.overviewView?.refs?.viewScrollbar?.refresh();
    } else if (activeView === 'consumption') {
      refs?.consumptionView?.refs?.viewScrollbar?.refresh();
    } else if (activeView === 'steps') {
      refs?.stepsView?.refs?.stepsScroll?.refresh();
      refs?.stepsView?.refs?.modelsScroll?.refresh();
    } else if (activeView === 'settings') {
      refs?.settingsView?.refs?.viewScrollbar?.refresh();
    }
  }

  function setMultiOpen(nextOpen, { pinned = false, instant = false } = {}) {
    const targetOpen = Boolean(nextOpen);
    if (targetOpen && multiLeaveTimer) {
      clearTimeout(multiLeaveTimer);
      multiLeaveTimer = null;
    }
    if (targetOpen) {
      setTooltipOpen(false);
      if (pinned && popoverOpen) {
        setPopoverOpen(false);
      }
    }
    const nextPinned = targetOpen ? Boolean(pinned) : false;
    const stateChanged = multiOpen !== targetOpen || multiPinned !== nextPinned;
    multiOpen = targetOpen;
    multiPinned = nextPinned;
    patchClasses(multiBtn, { 'is-open': multiOpen && multiPinned });
    patchAttr(multiBtn, 'aria-expanded', multiOpen ? 'true' : 'false');
    patchAttr(multiPinBadge, 'hidden', !multiPinned);
    if (!stateChanged) return;
    patchClasses(multiPanelEl, { 'is-instant': Boolean(instant && multiOpen) });
    patchAttr(multiPanelEl, 'hidden', !multiOpen);
    if (multiOpen) {
      renderCapsuleTelemetry();
      positionFloatingElements();
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => positionFloatingElements());
      }
    } else {
      pauseMultiLiveTicker();
    }
  }

  function canOpenHoverTooltip() {
    const curTel = telemetryStore.getState().telemetry;
    const hoverMods = normalizeClientHoverModules(curTel?.settings?.hoverModules);
    const curUpdateMode = normalizeClientUpdateMode(
      curTel?.settings?.pluginUpdateMode,
      curTel?.settings?.autoUpdatePlugin
    );
    const hasUpd = Boolean(curTel?.cloudStatus?.updateAvailable) && curUpdateMode !== 'off';
    return hoverMods.length > 0 || hasUpd;
  }

  function setTooltipOpen(nextOpen, { instant = false } = {}) {
    const targetOpen = Boolean(
      nextOpen && !popoverOpen && !(multiOpen && multiPinned) && canOpenHoverTooltip()
    );
    if (targetOpen && hoverLeaveTimer) {
      clearTimeout(hoverLeaveTimer);
      hoverLeaveTimer = null;
    }
    if (targetOpen && multiOpen && !multiPinned) {
      setMultiOpen(false);
    }
    if (tooltipOpen === targetOpen) return;
    tooltipOpen = targetOpen;
    patchClasses(hoverTipEl, { 'is-instant': Boolean(instant && targetOpen) });
    patchAttr(hoverTipEl, 'hidden', !tooltipOpen);
    if (tooltipOpen) {
      renderHoverWidgets();
      hoverWidgetHost.resumeTickers();
      positionFloatingElements();
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => positionFloatingElements());
      }
    } else {
      hoverWidgetHost.pauseTickers();
    }
  }

  function setPopoverOpen(nextOpen, { instant = false } = {}) {
    const targetOpen = Boolean(nextOpen);
    if (targetOpen) {
      setTooltipOpen(false);
      if (multiOpen) {
        setMultiOpen(false);
      }
    }
    if (popoverOpen === targetOpen) return;
    popoverOpen = targetOpen;
    patchClasses(capsuleBtn, { 'is-open': popoverOpen });
    patchClasses(popoverEl, { 'is-instant': Boolean(instant && popoverOpen) });
    patchAttr(capsuleBtn, 'aria-expanded', popoverOpen ? 'true' : 'false');
    patchAttr(popoverEl, 'hidden', !popoverOpen);
    uiStore.setState({ monitorVisible: popoverOpen && !document.hidden }, { sync: true });
    if (popoverOpen) {
      positionFloatingElements();
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => {
          positionFloatingElements();
          refreshActiveViewScrollbars();
        });
      } else {
        refreshActiveViewScrollbars();
      }
    }
  }

  function applyCapsuleSlots(slotKeys, slotCtx) {
    syncCapsuleSlotNodes(capsuleSlots, capsuleSeps, slotKeys, slotCtx);
  }

  function renderMultiRunningPanel(rawRunningList, runningCount, runningSubCount, hostRouteConversationId) {
    if (manualSubExpandMap.size > 0) {
      const runningIds = new Set(rawRunningList.map((item) => item.cascadeId));
      for (const id of manualSubExpandMap.keys()) {
        if (!runningIds.has(id)) manualSubExpandMap.delete(id);
      }
    }
    if (!multiOpen || document.hidden) return;
    const localeKey = getEffectiveLocale();
    const hostRouteLower = String(
      hostRouteConversationId || extractHostRouteCascadeId() || ''
    ).toLowerCase();

    patchText(
      multiRunningMetaEl,
      runningCount > 0
        ? runningSubCount > 0
          ? t('multi.metaWithSubs', { main: runningCount, subs: runningSubCount })
          : t('multi.metaMainOnly', { main: runningCount })
        : t('multi.allIdle')
    );
    patchAttr(multiEmptyEl, 'hidden', runningCount > 0);
    patchAttr(multiRunningListEl, 'hidden', runningCount === 0);

    if (runningCount === 0) {
      stopMultiLiveTicker();
      patchKeyedList(multiRunningListEl, [], {});
    } else {
      const activeTimerKeys = new Set();
      for (const item of rawRunningList) {
        activeTimerKeys.add(`main:${item.cascadeId}`);
        const subCount = Number(item.subagentCount || item.subagents?.length || 0);
        const runSubs = Number(item.runningSubagentCount || 0);
        const isExp = manualSubExpandMap.has(item.cascadeId)
          ? manualSubExpandMap.get(item.cascadeId)
          : runSubs > 0;
        if (subCount > 0 && isExp) {
          for (const sub of item.subagents || []) {
            if (sub?.isRunning) {
              activeTimerKeys.add(`sub:${sub.cascadeId}`);
            }
          }
        }
      }

      patchKeyedList(multiRunningListEl, rawRunningList, {
        keyFn: (item) => item.cascadeId,
        sigFn: (item) => {
          const runSubs = Number(item.runningSubagentCount || 0);
          const isExp = manualSubExpandMap.has(item.cascadeId)
            ? manualSubExpandMap.get(item.cascadeId)
            : runSubs > 0;
          const isHere =
            Boolean(hostRouteLower) &&
            String(item.cascadeId || '').toLowerCase() === hostRouteLower;
          const subSig = (item.subagents || [])
            .map(
              (s) =>
                `${s.cascadeId}:${s.isRunning}:${s.stepCount}:${s.liveActivity?.signature || ''}:${s.liveActivity?.startedAtMs || 0}`
            )
            .join('|');
          return `${localeKey}:${item.cascadeId}:${item.title}:${isHere}:${item.isMainRunning}:${item.subagentCount}:${runSubs}:${isExp}:${item.latestTokPerSec ?? ''}:${item.contextUsedPct ?? ''}:${item.mainActivity?.signature || ''}:${item.mainActivity?.startedAtMs || 0}:${subSig}`;
        },
        createRow: createMultiLiveTaskCard,
        updateRow: (refs, item) => {
          const act = item.mainActivity || {
            phase: 'thinking',
            label: t('live.thinking'),
            detail: '',
            stepProgress: '',
            startedAtMs: item.lastModifiedMs || 0,
            signature: `fallback:${item.lastModifiedMs || 0}`,
          };
          const isWaiting = act.phase === 'waiting';
          const isCompacting = act.phase === 'compacting';
          patchClasses(refs.cardEl, {
            'is-waiting': isWaiting,
            'is-compacting': isCompacting,
          });
          patchClasses(refs.dotIcon, { 'is-pulsing': true });

          const convTitle =
            item.title || item.cascadeId?.slice(0, 8) || t('live.currentSession');
          patchText(refs.titleEl, convTitle);
          patchAttr(refs.titleEl, 'title', t('multi.inspectSessionTitle', { title: convTitle }));
          refs.titleEl.onclick = (e) => {
            e.stopPropagation();
            inspectSessionInMonitor(item.cascadeId);
          };

          const isHere =
            Boolean(hostRouteLower) &&
            String(item.cascadeId || '').toLowerCase() === hostRouteLower;
          patchText(refs.hereTagEl, t('multi.hereTag'));
          patchAttr(refs.hereTagEl, 'hidden', !isHere);

          const metricParts = [];
          if (Number.isFinite(item.latestTokPerSec) && item.latestTokPerSec > 0) {
            metricParts.push(
              `${item.latestTokPerSec >= 100 ? Math.round(item.latestTokPerSec) : item.latestTokPerSec.toFixed(1)} t/s`
            );
          }
          if (item.contextUsedPct != null && Number.isFinite(Number(item.contextUsedPct))) {
            metricParts.push(`${Math.round(Number(item.contextUsedPct))}%`);
          }
          const metricsStr = metricParts.join(' · ');
          patchAttr(refs.metricsEl, 'hidden', !metricsStr);
          if (metricsStr) {
            patchText(refs.metricsEl, metricsStr);
          }

          const subCount = Number(item.subagentCount || item.subagents?.length || 0);
          const runSubCount = Number(item.runningSubagentCount || 0);
          const isExpanded = manualSubExpandMap.has(item.cascadeId)
            ? manualSubExpandMap.get(item.cascadeId)
            : runSubCount > 0;
          patchText(refs.mainBadge, t('fmt.mainBadge'));
          patchAttr(refs.mainBadge, 'hidden', subCount === 0);
          patchAttr(refs.subToggleBtn, 'hidden', subCount === 0);
          if (subCount > 0) {
            const arrow = isExpanded ? '▾' : '▸';
            const toggleText =
              runSubCount > 0
                ? t('live.subToggleRunning', { run: runSubCount, total: subCount, arrow })
                : t('live.subToggleIdle', { total: subCount, arrow });
            patchText(refs.subToggleBtn, toggleText);
            patchClasses(refs.subToggleBtn, { 'is-expanded': isExpanded });
            refs.subToggleBtn.onclick = (e) => {
              e.stopPropagation();
              manualSubExpandMap.set(item.cascadeId, !isExpanded);
              renderCapsuleTelemetry();
              if (multiOpen) {
                positionFloatingElements();
              }
            };
          }

          const mainTimerKey = `main:${item.cascadeId}`;
          activeTimerKeys.add(mainTimerKey);
          bindMultiElapsedTimer(
            mainTimerKey,
            `${item.cascadeId}:${act.signature || act.label}`,
            act.startedAtMs,
            refs.elapsedEl
          );

          patchText(refs.mainPhase, translateLiveActivityText(act.label) || t('live.thinking'));
          const progText = act.stepProgress ? `[${act.stepProgress}]` : '';
          patchAttr(refs.mainProgress, 'hidden', !progText);
          if (progText) {
            patchText(refs.mainProgress, progText);
          }

          const detailStr = translateLiveActivityText(act.detail || '');
          patchAttr(refs.mainSep, 'hidden', !detailStr);
          patchAttr(refs.mainDetail, 'hidden', !detailStr);
          patchText(refs.mainDetail, detailStr);

          const showSubs = subCount > 0 && isExpanded;
          patchAttr(refs.subListEl, 'hidden', !showSubs);
          if (showSubs) {
            const subItems = item.subagents || [];
            patchKeyedList(refs.subListEl, subItems, {
              keyFn: (sub) => sub.cascadeId,
              sigFn: (sub) =>
                `${localeKey}:${sub.cascadeId}:${sub.role}:${sub.isRunning}:${sub.stepCount}:${sub.liveActivity?.signature || ''}:${sub.isRunning ? multiTimersMap.has(`sub:${sub.cascadeId}`) : true}`,
              createRow: createMultiLiveSubRow,
              updateRow: (subRefs, sub) => {
                const subAct = sub.liveActivity || {
                  phase: sub.isRunning ? 'thinking' : 'done',
                  label: sub.isRunning ? t('live.thinking') : t('live.done'),
                  detail: '',
                  stepProgress: '',
                  startedAtMs: sub.lastModifiedMs || 0,
                };
                patchClasses(subRefs.rowEl, { 'is-done': !sub.isRunning });
                const subBadgeCls = getAgentBadgeClass(sub.index || 1, false);
                patchAttr(subRefs.subBadge, 'class', `agent-badge ${subBadgeCls}`);
                patchText(subRefs.subBadge, formatAgentBadgeText(sub));
                patchText(subRefs.subRole, sub.role || sub.shortLabel || t('fmt.subAgent'));

                const subProg = subAct.stepProgress ? ` [${subAct.stepProgress}]` : '';
                const translatedSubLabel = translateLiveActivityText(subAct.label) || t('live.running');
                const translatedSubDetail = translateLiveActivityText(subAct.detail || '');
                const summaryText = sub.isRunning
                  ? `${translatedSubLabel}${subProg}${translatedSubDetail ? ` · ${translatedSubDetail}` : ''}`
                  : t('live.doneWithSteps', { steps: sub.stepCount || 0 });
                patchText(subRefs.subSummary, summaryText);

                const subTimerKey = `sub:${sub.cascadeId}`;
                if (sub.isRunning) {
                  activeTimerKeys.add(subTimerKey);
                  bindMultiElapsedTimer(
                    subTimerKey,
                    `${sub.cascadeId}:${subAct.signature || subAct.label}`,
                    subAct.startedAtMs || sub.lastModifiedMs,
                    subRefs.subElapsed
                  );
                } else {
                  multiTimersMap.delete(subTimerKey);
                  patchText(
                    subRefs.subElapsed,
                    t('header.convMetaSteps', { count: sub.stepCount || 0 })
                  );
                }
              },
            });
          }
        },
      });

      for (const k of [...multiTimersMap.keys()]) {
        if (!activeTimerKeys.has(k)) {
          multiTimersMap.delete(k);
        }
      }
      ensureMultiLiveTicker();
      tickMultiElapsedDisplay();
    }
  }

  function findConversationSummary(telemetry, targetCid) {
    const cidLower = String(targetCid || '').trim().toLowerCase();
    if (!cidLower || !telemetry) return null;
    const convs = Array.isArray(telemetry.conversations) ? telemetry.conversations : [];
    const found = convs.find((c) => String(c?.cascadeId || '').toLowerCase() === cidLower);
    if (found) return found;
    const running = Array.isArray(telemetry.runningConversations) ? telemetry.runningConversations : [];
    return running.find((c) => String(c?.cascadeId || '').toLowerCase() === cidLower) || null;
  }

  let quotaCyclePhase = '5h';
  let quotaCycleInterval = null;
  let quotaCycleFadeTimer = null;
  let selectedModelSyncTimer = null;

  function detectSelectedModelForSurface(surface, telemetry) {
    if (!telemetry || !Array.isArray(telemetry.contextWindowModels) || !telemetry.contextWindowModels.length) {
      return null;
    }
    const hostEl = surface?.capsuleHost;
    const scopeRoot =
      surface?.paneEl ||
      hostEl?.closest?.('[data-cascade-id], form, [class*="composer"]') ||
      hostEl?.parentElement?.parentElement ||
      document.body;
    if (!scopeRoot || typeof scopeRoot.querySelectorAll !== 'function') return null;

    const btns = scopeRoot.querySelectorAll('button, [role="button"]');
    for (let i = 0; i < btns.length; i += 1) {
      const btn = btns[i];
      if (!btn || isAnyOverlayHostNode(btn)) continue;
      if (btn.getAttribute?.('data-testid') === 'permissions-selector-trigger') continue;
      const text = cleanComposerButtonText(btn);
      if (!text || text.length < 3 || text.length > 80) continue;
      const resolved = resolveSelectedModelContextLimit(text, telemetry);
      if (resolved) return resolved;
    }
    return null;
  }

  function applySelectedModelLimitToSlotCtx(slotCtx, selectedModel, totalTokens) {
    if (!selectedModel || !(selectedModel.limitTokens > 0)) return slotCtx;
    const limitTokens = selectedModel.limitTokens;
    const usedTokens = Math.max(0, Number(totalTokens || 0));
    const usedPct = Math.min(100, +((usedTokens / limitTokens) * 100).toFixed(2));
    const dashOffset = +(RING_CIRCUMFERENCE * (1 - usedPct / 100)).toFixed(2);
    const nextCtx = slotCtx.context
      ? { ...slotCtx.context, totalTokens: usedTokens, limitTokens, compactionLimitTokens: limitTokens, usedPct }
      : { totalTokens: usedTokens, limitTokens, compactionLimitTokens: limitTokens, usedPct };
    return {
      ...slotCtx,
      context: nextCtx,
      usedPct,
      dashOffset,
    };
  }

  function buildSlotContextForSurface(telemetry, surface, activeSlotCtx) {
    if (!telemetry) return { hasTelemetry: false };
    const selectedModel = detectSelectedModelForSurface(surface, telemetry);
    const targetCid = String(surface?.cascadeId || '').trim();
    const activeCid = String(telemetry.activeConversation?.cascadeId || '').trim();
    if (!targetCid || (targetCid !== '__new__' && activeCid && targetCid.toLowerCase() === activeCid.toLowerCase())) {
      const baseTotal = Number(activeSlotCtx.context?.totalTokens || 0);
      return applySelectedModelLimitToSlotCtx(
        { ...activeSlotCtx, quotaCyclePhase },
        selectedModel,
        baseTotal
      );
    }
    const conv = targetCid === '__new__' ? null : findConversationSummary(telemetry, targetCid);
    const quotaDisplayMode = normalizeClientQuotaDisplayMode(telemetry.settings?.quotaDisplayMode);
    if (!conv) {
      const emptyLimit = selectedModel?.limitTokens || 256000;
      return {
        hasTelemetry: true,
        context: {
          totalTokens: 0,
          limitTokens: emptyLimit,
          compactionLimitTokens: emptyLimit,
          usedPct: 0,
        },
        usedPct: 0,
        dashOffset: RING_CIRCUMFERENCE,
        isRunning: false,
        tps: null,
        avgTps: null,
        ttft: null,
        stepCost: null,
        sessionCost: null,
        cacheHitPct: null,
        latestPromptTokens: null,
        sessionTokens: null,
        quotas: telemetry.quotas,
        quotaDisplayMode,
        quotaCyclePhase,
      };
    }
    const baseLimit = Number(conv.contextLimitTokens || 256000);
    const basePct = Number.isFinite(Number(conv.contextUsedPct))
      ? Math.max(0, Math.min(100, Number(conv.contextUsedPct)))
      : 0;
    const baseTotal = Number(conv.contextTotalTokens ?? Math.round((basePct / 100) * baseLimit));
    const dashOffset = +(RING_CIRCUMFERENCE * (1 - basePct / 100)).toFixed(2);
    const baseSlotCtx = {
      hasTelemetry: true,
      context: conv.contextBreakdown || conv.context || null,
      usedPct: basePct,
      dashOffset,
      isRunning: Boolean(conv.isRunning),
      tps: conv.latestTokPerSec ?? null,
      avgTps: conv.avgTokPerSec ?? null,
      ttft: conv.latestTtftSec ?? null,
      stepCost: conv.latestStepCostUsd ?? null,
      sessionCost: conv.sessionCostUsd ?? null,
      cacheHitPct:
        Number(conv.stepCount || 0) > 0 ? conv.latestCacheHitPct ?? null : null,
      latestPromptTokens: conv.latestPromptTokens ?? null,
      sessionTokens: conv.totalTokens ?? null,
      quotas: telemetry.quotas,
      quotaDisplayMode,
      quotaCyclePhase,
    };
    return applySelectedModelLimitToSlotCtx(baseSlotCtx, selectedModel, baseTotal);
  }

  function renderHoverWidgets() {
    const { telemetry, minuteTick } = telemetryStore.getState();
    let hoverData = telemetry;
    const anchorSurface = getActiveAnchorSurface();
    const anchorCid = String(anchorSurface?.cascadeId || '').trim();
    const activeCid = String(telemetry?.activeConversation?.cascadeId || '').trim();
    const selectedModel = detectSelectedModelForSurface(anchorSurface, telemetry);
    if (telemetry && anchorCid === '__new__') {
      const emptyLimit = selectedModel?.limitTokens || 256000;
      hoverData = {
        ...telemetry,
        activeConversation: {
          cascadeId: '__new__',
          title: t('live.currentSession'),
          isRunning: false,
          stepCount: 0,
          hasSubagents: false,
          agents: [],
          latestTokPerSec: null,
          latestTtftSec: null,
          avgTokPerSec: null,
          latestStepCostUsd: null,
          sessionCostUsd: 0,
          latestCacheHitPct: null,
          latestPromptTokens: 0,
          totalTokens: 0,
          activeModelShort: selectedModel?.label || '',
          activeModelUpstream: selectedModel?.label || '',
          activeModelStatus: {
            isRunning: false,
            isEmpty: true,
            isOrchestrated: false,
            baseModel: '',
            effort: '',
            effortLabel: '',
            displayName: '',
            phase: 'direct',
            callsInPhase: 0,
            handoffFrom: null,
            currentActivity: '',
            startedAtMs: 0,
            updatedAtMs: 0,
            source: 'none',
            runningSubagents: [],
          },
          context: {
            totalTokens: 0,
            limitTokens: emptyLimit,
            compactionLimitTokens: emptyLimit,
            usedPct: 0,
          },
        },
      };
    } else if (
      telemetry &&
      anchorCid &&
      (!activeCid || anchorCid.toLowerCase() !== activeCid.toLowerCase())
    ) {
      const conv = findConversationSummary(telemetry, anchorCid);
      if (conv) {
        const baseLimit = Number(conv.contextLimitTokens || 256000);
        const basePct = Number(conv.contextUsedPct || 0);
        const ctxTotal = Number(conv.contextTotalTokens ?? Math.round((basePct / 100) * baseLimit));
        const ctxLimit = selectedModel?.limitTokens || baseLimit;
        const ctxPct =
          ctxLimit > 0 ? Math.min(100, +((ctxTotal / ctxLimit) * 100).toFixed(2)) : 0;
        hoverData = {
          ...telemetry,
          activeConversation: {
            cascadeId: conv.cascadeId,
            title: conv.title || anchorCid.slice(0, 8),
            isRunning: Boolean(conv.isRunning),
            stepCount: Number(conv.stepCount || 0),
            hasSubagents: false,
            agents: [],
            latestTokPerSec: conv.latestTokPerSec ?? null,
            latestTtftSec: conv.latestTtftSec ?? null,
            avgTokPerSec: conv.avgTokPerSec ?? null,
            latestStepCostUsd: conv.latestStepCostUsd ?? null,
            sessionCostUsd: conv.sessionCostUsd ?? null,
            latestCacheHitPct: conv.latestCacheHitPct ?? null,
            latestPromptTokens: conv.latestPromptTokens ?? 0,
            totalTokens: conv.totalTokens ?? 0,
            activeModelShort: selectedModel?.label || conv.modelShort || '',
            activeModelUpstream: selectedModel?.label || conv.modelUpstream || conv.modelShort || '',
            activeModelStatus: conv.activeModelStatus || null,
            context: {
              ...(conv.contextBreakdown || conv.context || {}),
              totalTokens: ctxTotal,
              limitTokens: ctxLimit,
              compactionLimitTokens: ctxLimit,
              usedPct: ctxPct,
            },
          },
        };
      }
    } else if (telemetry && selectedModel && selectedModel.limitTokens > 0 && telemetry.activeConversation) {
      const ac = telemetry.activeConversation;
      const acCtx = ac.context || {};
      const ctxTotal = Math.max(0, Number(acCtx.totalTokens || 0));
      const ctxLimit = selectedModel.limitTokens;
      const ctxPct = Math.min(100, +((ctxTotal / ctxLimit) * 100).toFixed(2));
      hoverData = {
        ...telemetry,
        activeConversation: {
          ...ac,
          activeModelShort: ac.activeModelShort || selectedModel.label,
          context: {
            ...acCtx,
            totalTokens: ctxTotal,
            limitTokens: ctxLimit,
            compactionLimitTokens: ctxLimit,
            usedPct: ctxPct,
          },
        },
      };
    }
    hoverWidgetHost.update({
      moduleKeys: normalizeClientHoverModules(telemetry?.settings?.hoverModules),
      data: hoverData,
      minuteTick: Number(minuteTick || Math.floor(Date.now() / 30000)),
    });
  }

  // --- 4. / ---
  function renderCapsuleTelemetry() {
    if (disposed) return;
    const telSt = telemetryStore.getState();
    const uiSt = uiStore.getState();
    const telemetry = telSt.telemetry;

    setI18nLanguage(telemetry?.settings?.language);
    for (const s of getAllCapsuleSurfaces()) {
      applyAppearanceToRoot(s.capsuleHost, telemetry?.settings, { includeFontScale: false });
    }
    applyAppearanceToRoot(portalHost, telemetry?.settings, { includeFontScale: true });

    const showMulti = telemetry?.settings?.showTopbarMultiSession !== false;
    for (const s of getAllCapsuleSurfaces()) {
      patchAttr(s.multiBtn, 'hidden', !showMulti);
      patchAttr(s.capsuleHost, 'data-multi', showMulti ? 'on' : 'off');
    }
    if (!showMulti && multiOpen) {
      setMultiOpen(false);
    }

    const slotKeys = normalizeClientTopbarSlots(telemetry?.settings?.topbarCapsuleSlots);
    const layoutInputsChanged =
      showMulti !== lastShowMulti || slotKeys.length !== lastSlotCount;
    if (layoutInputsChanged) {
      lastShowMulti = showMulti;
      lastSlotCount = slotKeys.length;
      updateResponsiveLayout();
    }

    if (!telemetry) {
      for (const s of getAllCapsuleSurfaces()) {
        patchClasses(s.multiBtn, { 'is-running': false, 'is-waiting': false });
        patchText(s.multiLabel, t('capsule.multiZero'));
        syncCapsuleSlotNodes(s.capsuleSlots, s.capsuleSeps, slotKeys, { hasTelemetry: false });
      }
      patchText(multiRunningMetaEl, t('multi.loading'));
      stopMultiLiveTicker();
      return;
    }

    const { agents, scopedConv: overviewScopedConv, ctxAgent, aggregated } =
      resolveScopedConversation(telemetry, 'all', uiSt.ctxInspectorAgentId);
    const { scopedConv: capsuleScopedConv } = resolveScopedConversation(
      telemetry,
      uiSt.selectedAgentScope,
      uiSt.ctxInspectorAgentId
    );
    const activeConv = telemetry.activeConversation || {};
    const overviewActive = overviewScopedConv || activeConv;
    const ctx = ctxAgent?.context || overviewActive.context || activeConv.context || {};
    const limitTokens = Number(ctx.compactionLimitTokens || ctx.limitTokens || 256000);
    const totalTokens = Number(ctx.totalTokens || 0);
    const usedPct =
      limitTokens > 0 ? Math.min(100, +((totalTokens / limitTokens) * 100).toFixed(2)) : 0;
    const dashOffset = +(
      RING_CIRCUMFERENCE *
      (1 - Math.max(0, Math.min(100, usedPct)) / 100)
    ).toFixed(2);
    // --- 4a. ---
    const rawRunningList =
      Array.isArray(telemetry.runningConversations) && telemetry.runningConversations.length > 0
        ? telemetry.runningConversations
        : activeConv.isRunning || aggregated?.isRunning
          ? [
              {
                cascadeId: activeConv.cascadeId || 'current',
                title: activeConv.title || t('live.currentSession'),
                isCurrentSelected: true,
                isMainRunning: Boolean(activeConv.isRunning),
                isRunning: true,
                mainActivity: activeConv.liveActivity || aggregated?.liveActivity || null,
                subagentCount: Math.max(0, (agents?.length || 1) - 1),
                runningSubagentCount: (agents || []).filter((a) => !a.isMain && a.isRunning).length,
                latestTokPerSec: overviewActive.latestTokPerSec ?? null,
                contextUsedPct: usedPct,
                subagents: (agents || [])
                  .filter((a) => !a.isMain)
                  .map((s, idx) => ({
                    cascadeId: s.cascadeId || s.agentId,
                    index: s.index || idx + 1,
                    badgeText: s.badgeText || t('fmt.subBadge', { index: idx + 1 }),
                    shortLabel: s.shortLabel || `${t('fmt.subAgent')} #${idx + 1}`,
                    role: s.role || `${t('fmt.subAgent')} #${idx + 1}`,
                    isRunning: Boolean(s.isRunning),
                    stepCount: Number(s.stepCount || 0),
                    lastModifiedMs: s.lastModifiedMs || 0,
                    liveActivity: s.liveActivity || {
                      phase: s.isRunning ? 'thinking' : 'done',
                      label: s.isRunning ? t('live.thinking') : t('live.done'),
                      detail: '',
                      stepProgress: '',
                      startedAtMs: s.lastModifiedMs || 0,
                      signature: `${s.agentId}:${s.stepCount || 0}`,
                    },
                  })),
              },
            ]
          : [];

    const runningCount = rawRunningList.length;
    const runningSubCount = rawRunningList.reduce(
      (acc, item) => acc + Number(item.runningSubagentCount || 0),
      0
    );
    const hasWaiting = rawRunningList.some((item) => item.mainActivity?.phase === 'waiting');

    const multiBtnText =
      runningCount > 0
        ? runningSubCount > 0
          ? t('capsule.multiRunningWithSubs', { count: runningCount, subs: runningSubCount })
          : t('capsule.multiRunning', { count: runningCount })
        : t('capsule.multiZero');
    for (const s of getAllCapsuleSurfaces()) {
      patchClasses(s.multiBtn, {
        'is-running': runningCount > 0 && !hasWaiting,
        'is-waiting': runningCount > 0 && hasWaiting,
      });
      patchText(s.multiLabel, multiBtnText);
    }

    renderMultiRunningPanel(rawRunningList, runningCount, runningSubCount, telSt.hostRouteConversationId);

    // --- 4b. 1..5 ---
    const isRunning = Boolean(aggregated?.isRunning || activeConv.isRunning);
    const capActive = capsuleScopedConv || aggregated || activeConv || {};
    const tps =
      capsuleScopedConv?.latestTokPerSec ??
      aggregated?.latestTokPerSec ??
      activeConv.latestTokPerSec ??
      null;
    const avgTps =
      capsuleScopedConv?.avgTokPerSec ??
      aggregated?.avgTokPerSec ??
      activeConv.avgTokPerSec ??
      null;
    const ttft =
      capsuleScopedConv?.latestTtftSec ??
      aggregated?.latestTtftSec ??
      activeConv.latestTtftSec ??
      null;
    const capsuleStepCost =
      capsuleScopedConv?.latestStepCostUsd ??
      aggregated?.latestStepCostUsd ??
      activeConv.latestStepCostUsd ??
      null;
    const sessionCost =
      capsuleScopedConv?.sessionCostUsd ??
      aggregated?.sessionCostUsd ??
      activeConv.sessionCostUsd ??
      null;
    const cacheHitPct =
      Number(capActive.stepCount || 0) > 0
        ? capActive.latestCacheHitPct ?? capActive.sessionCacheHitPct ?? null
        : null;
    const latestPromptTokens = capActive.latestPromptTokens ?? null;
    const capInTok = Math.max(0, Number(capActive.inputTokens || 0));
    const capCacheTok = Math.max(0, Number(capActive.cacheReadTokens || 0));
    const capOutTok = Math.max(0, Number(capActive.outputTokens || 0));
    const sessionTokens =
      Number(capActive.stepCount || 0) > 0 ||
      capActive.totalTokens != null ||
      capInTok + capCacheTok + capOutTok > 0
        ? Math.max(0, Number(capActive.totalTokens ?? capInTok + capCacheTok + capOutTok))
        : null;

    const activeSlotCtx = {
      hasTelemetry: true,
      context: ctx,
      usedPct,
      dashOffset,
      isRunning,
      tps,
      avgTps,
      ttft,
      stepCost: capsuleStepCost,
      sessionCost,
      cacheHitPct,
      latestPromptTokens,
      sessionTokens,
      quotas: telemetry.quotas,
      quotaDisplayMode: normalizeClientQuotaDisplayMode(telemetry.settings?.quotaDisplayMode),
      quotaCyclePhase,
    };
    for (const s of getAllCapsuleSurfaces()) {
      const sCtx = buildSlotContextForSurface(telemetry, s, activeSlotCtx);
      patchClasses(s.capsuleBtn, { 'is-running': Boolean(sCtx.isRunning) });
      syncCapsuleSlotNodes(s.capsuleSlots, s.capsuleSeps, slotKeys, sCtx);
    }

    const updateMode = normalizeClientUpdateMode(
      telemetry.settings?.pluginUpdateMode,
      telemetry.settings?.autoUpdatePlugin
    );
    const showUpdatePrompt =
      Boolean(telemetry.cloudStatus?.updateAvailable) && updateMode !== 'off';
    const latestVer = telemetry.cloudStatus?.latestPluginVersion || '';
    for (const s of getAllCapsuleSurfaces()) {
      patchAttr(s.updateDot, 'hidden', !showUpdatePrompt);
      patchAttr(s.topbarUpdateBtn, 'hidden', !showUpdatePrompt);
      if (showUpdatePrompt) {
        if (!isTopbarUpdating) {
          patchText(s.topbarUpdateLabel, latestVer ? `v${latestVer}` : t('capsule.newVersion'));
        }
        patchAttr(s.topbarUpdateBtn, 'title', t('capsule.ariaUpdateTitle'));
      }
    }
    patchAttr(hoverUpdateBar, 'hidden', !showUpdatePrompt);
    if (showUpdatePrompt) {
      patchText(
        hoverUpdateVerText,
        latestVer
          ? t('capsule.hoverNewVer', { ver: latestVer })
          : t('capsule.hoverNewVerGeneric')
      );
      const isComposerDock = getActiveAnchorSurface().capsuleHost.getAttribute('data-dock') === 'composer';
      patchText(
        hoverUpdateHintText,
        latestVer
          ? isComposerDock
            ? t('capsule.hoverUpdateHintComposer', { ver: latestVer })
            : t('capsule.hoverUpdateHintTopbar', { ver: latestVer })
          : isComposerDock
            ? t('capsule.hoverUpdateHintComposerGeneric')
            : t('capsule.hoverUpdateHintTopbarGeneric')
      );
    }
    if (showUpdatePrompt !== lastShowUpdate) {
      lastShowUpdate = showUpdatePrompt;
      updateResponsiveLayout();
    }

    // --- 0 ---
    const hoverModuleKeys = normalizeClientHoverModules(telemetry.settings?.hoverModules);
    patchAttr(hoverWidgetsContainer, 'hidden', hoverModuleKeys.length === 0);
    if (hoverModuleKeys.length === 0 && !showUpdatePrompt && tooltipOpen) {
      setTooltipOpen(false);
    }
    if (tooltipOpen) {
      renderHoverWidgets();
      positionFloatingElements();
    }
  }

  let lastAppliedMountMode = normalizeClientWindowMountMode(
    telemetryStore.getState().telemetry?.settings?.windowMountMode,
    telemetryStore.getState().telemetry?.settings?.enableWindowOverlay
  );
  let lastAppliedPermLeft = Boolean(
    telemetryStore.getState().telemetry?.settings?.moveComposerPermissionLeft
  );

  const unsubStore = telemetryStore.subscribe(
    (st) => ({
      syncState: st.syncState,
      telemetry: st.telemetry,
      minuteTick: st.minuteTick,
      selectedConversationId: st.selectedConversationId,
    }),
    (slice) => {
      const nextMountMode = normalizeClientWindowMountMode(
        slice.telemetry?.settings?.windowMountMode,
        slice.telemetry?.settings?.enableWindowOverlay
      );
      const nextPermLeft = Boolean(slice.telemetry?.settings?.moveComposerPermissionLeft);
      if (slice.telemetry?.settings?.enableWindowOverlay === false || nextMountMode === 'sidebar') {
        if (popoverOpen) setPopoverOpen(false);
        if (multiOpen) setMultiOpen(false);
      } else if (nextMountMode !== lastAppliedMountMode || nextPermLeft !== lastAppliedPermLeft) {
        lastAppliedMountMode = nextMountMode;
        lastAppliedPermLeft = nextPermLeft;
        ensureCapsuleDocked();
      }
      lastAppliedMountMode = nextMountMode;
      lastAppliedPermLeft = nextPermLeft;
      renderCapsuleTelemetry();
      if (popoverOpen) {
        positionFloatingElements();
      }
    }
  );

  const unsubUiScope = uiStore.subscribe(
    (st) => ({
      selectedAgentScope: st.selectedAgentScope,
      ctxInspectorAgentId: st.ctxInspectorAgentId,
      activeView: st.activeView,
      stepsSubTab: st.stepsSubTab,
      settingsSubTab: st.settingsSubTab,
      settingsStructureTab: st.settingsStructureTab,
    }),
    () => {
      renderCapsuleTelemetry();
      if (popoverOpen) {
        positionFloatingElements();
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            if (!disposed && popoverOpen) {
              positionFloatingElements();
              refreshActiveViewScrollbars();
            }
          });
        }
      }
    }
  );

  const unsubI18n = i18nStore.subscribe(
    (st) => st.locale,
    () => {
      for (const s of getAllCapsuleSurfaces()) {
        patchAttr(s.multiBtn, 'aria-label', t('capsule.ariaMulti'));
        patchAttr(s.capsuleBtn, 'aria-label', t('capsule.ariaMonitor'));
        patchAttr(s.topbarUpdateBtn, 'aria-label', t('capsule.ariaUpdateTitle'));
        patchAttr(s.topbarUpdateBtn, 'title', t('capsule.ariaUpdateTitle'));
      }
      patchAttr(multiPanelEl, 'aria-label', t('multi.ariaDialog'));
      patchAttr(popoverEl, 'aria-label', t('capsule.ariaMonitor'));
      patchText(multiPinBadge, t('multi.pinned'));
      patchText(multiEmptyTextEl, t('multi.empty'));
      patchText(multiTitleTextEl, t('multi.title'));
      renderCapsuleTelemetry();
    }
  );

  // --- 5. ---
  function syncHostRouteIfChanged() {
    if (disposed) return;
    const currentRouteId = extractHostRouteCascadeId();
    if (currentRouteId === lastObservedRouteId) return;
    lastObservedRouteId = currentRouteId;
    const st = telemetryStore.getState();
    const patch = { hostRouteConversationId: currentRouteId };
    if (currentRouteId && st.selectedConversationId && st.selectedConversationId !== currentRouteId) {
      patch.selectedConversationId = '';
    }
    uiStore.setState({ selectedAgentScope: 'all', ctxInspectorAgentId: 'auto' });
    telemetryStore.setState(patch);
    void fetchTelemetry({ force: false });
  }

  const onDocMouseDown = (e) => {
    const insideAnyCapsule = getAllCapsuleSurfaces().some((s) => isEventInside(e, s.capsuleHost));
    if (popoverOpen && !isEventInside(e, popoverEl) && !insideAnyCapsule) {
      setPopoverOpen(false);
    }
    if (multiOpen && !isEventInside(e, multiPanelEl) && !insideAnyCapsule) {
      setMultiOpen(false);
    }
  };

  const onDocKeyDown = (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented) {
      if (popoverOpen) {
        setPopoverOpen(false);
      }
      if (multiOpen) {
        setMultiOpen(false);
      }
    }
  };

  const onWindowPointerMove = (e) => recordPointerCoords(e);
  const onWindowBlur = () => {
    hasPointerCoords = false;
    if (tooltipOpen) {
      setTooltipOpen(false);
    }
    if (multiOpen && !multiPinned) {
      setMultiOpen(false);
    }
  };
  const onWindowResize = () => updateResponsiveLayout();
  const onPopState = () => syncHostRouteIfChanged();
  const onDocFocusIn = () => syncHostRouteIfChanged();
  const onVisibilityChange = () => {
    if (document.hidden) {
      uiStore.setState({ monitorVisible: false });
      pauseMultiLiveTicker();
      hasPointerCoords = false;
      if (tooltipOpen) {
        setTooltipOpen(false);
      }
      if (multiOpen && !multiPinned) {
        setMultiOpen(false);
      }
      return;
    }
    if (!document.hidden && !disposed) {
      uiStore.setState({ monitorVisible: popoverOpen });
      if (multiOpen) renderCapsuleTelemetry();
      syncHostRouteIfChanged();
      void fetchTelemetry({ force: false });
    }
  };

  let hostDomObserver = null;
  try {
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateResponsiveLayout());
      if (document.body) resizeObserver.observe(document.body);
    }
    if (typeof MutationObserver !== 'undefined') {
      themeObserver = new MutationObserver(() => {
        syncWorkbenchThemeVars();
      });
      if (document.head) {
        themeObserver.observe(document.head, {
          childList: true,
          characterData: true,
          subtree: true,
        });
      }
      if (document.body) {
        hostDomObserver = new MutationObserver((records) => {
          if (
            Array.isArray(records) &&
            records.length > 0 &&
            records.every((r) => isAnyOverlayHostNode(r?.target))
          ) {
            return;
          }
          syncHostRouteIfChanged();
          if (!observedWorkbench) {
            ensureWorkbenchThemeObserved();
          }
          const dock = resolveRuntimeDockTarget();
          if (!isDockPlacementSynced(dock)) {
            scheduleDockSync();
          }
          scheduleSelectedModelSync();
        });
        hostDomObserver.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-cascade-id', 'data-selected'],
        });
      }
    }
  } catch {
    
  }

  document.addEventListener?.('mousedown', onDocMouseDown, true);
  document.addEventListener?.('keydown', onDocKeyDown);
  document.addEventListener?.('focusin', onDocFocusIn);
  document.addEventListener?.('visibilitychange', onVisibilityChange);
  window.addEventListener?.('pointermove', onWindowPointerMove, { passive: true });
  window.addEventListener?.('blur', onWindowBlur);
  window.addEventListener?.('resize', onWindowResize);
  window.addEventListener?.('popstate', onPopState);
  navigator?.windowControlsOverlay?.addEventListener?.('geometrychange', onWindowResize);

  function scheduleSelectedModelSync() {
    if (disposed) return;
    if (selectedModelSyncTimer) clearTimeout(selectedModelSyncTimer);
    selectedModelSyncTimer = setTimeout(() => {
      selectedModelSyncTimer = null;
      if (disposed) return;
      const telemetry = telemetryStore.getState().telemetry;
      if (!telemetry) return;
      let changed = false;
      for (const s of getAllCapsuleSurfaces()) {
        const m = detectSelectedModelForSurface(s, telemetry);
        const sig = m ? `${m.groupId}:${m.limitTokens}` : '';
        if (s._lastDetectedModelSig !== sig) {
          s._lastDetectedModelSig = sig;
          changed = true;
        }
      }
      if (changed) {
        renderCapsuleTelemetry();
      }
    }, 120);
  }

  function startQuotaCycleTicker() {
    if (quotaCycleInterval) return;
    const CYCLE_HOLD_MS = 6000;
    quotaCycleInterval = setInterval(() => {
      if (disposed || tooltipOpen || popoverOpen) return;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      if (reducedMotion) return;

      const surfaces = getAllCapsuleSurfaces();
      let hasCyclable = false;
      for (const s of surfaces) {
        for (const slot of s.capsuleSlots || []) {
          if (slot && slot.canCycle && !slot.el?.hasAttribute?.('hidden')) {
            hasCyclable = true;
            break;
          }
        }
        if (hasCyclable) break;
      }
      if (!hasCyclable) return;

      quotaCyclePhase = quotaCyclePhase === '5h' ? 'weekly' : '5h';
      renderCapsuleTelemetry();
    }, CYCLE_HOLD_MS);
  }

  startQuotaCycleTicker();

  const watchdogTimer = setInterval(() => {
    if (disposed) return;
    syncHostRouteIfChanged();
    ensureWorkbenchThemeObserved();
    scheduleSelectedModelSync();
    const dock = resolveRuntimeDockTarget();
    if (!isDockPlacementSynced(dock)) {
      ensureCapsuleDocked();
    }
  }, 1200);

  ensureCapsuleDocked();
  renderCapsuleTelemetry();
  const allowMultiCarryOver =
    telemetryStore.getState().telemetry?.settings?.showTopbarMultiSession !== false;
  if (carryOverPopoverOpen) {
    setPopoverOpen(true, { instant: true });
  } else if (carryOverMultiPinnedOpen && allowMultiCarryOver) {
    setMultiOpen(true, { pinned: true, instant: true });
  } else if (carryOverMultiHoverOpen && allowMultiCarryOver) {
    setMultiOpen(true, { pinned: false, instant: true });
  } else if (carryOverTooltipOpen) {
    setTooltipOpen(true, { instant: true });
  }
  const stopPolling = startAsyncTelemetryLoop(2000);

  const handle = {
    bundleVersion,
    ensureAlive() {
      if (disposed) return false;
      return ensureCapsuleDocked();
    },
    syncHostRoute() {
      if (disposed) return false;
      syncHostRouteIfChanged();
      return true;
    },
    updateBridge(nextBridge) {
      if (disposed || !nextBridge || typeof nextBridge !== 'object') return false;
      const port = Number(nextBridge.port || 0);
      const token = String(nextBridge.token || '');
      if (!Number.isInteger(port) || port <= 0 || !token) return false;
      const cur = window.__AGUsageMonitorBridge || {};
      const portChanged = Number(cur.port || 0) !== port || String(cur.token || '') !== token;
      cur.port = port;
      cur.token = token;
      if (portChanged) {
        cur.transportMode = 'http';
      }
      window.__AGUsageMonitorBridge = cur;
      void fetchTelemetry({ force: false });
      return true;
    },
    getTelemetrySnapshot() {
      return telemetryStore.getState().telemetry;
    },
    getLastPointer() {
      return hasPointerCoords ? { x: lastPointerX, y: lastPointerY } : null;
    },
    deliverRpc(responses) {
      if (disposed) return 0;
      return deliverCdpBridgeResponses(responses);
    },
    open() {
      setPopoverOpen(true);
    },
    close() {
      setPopoverOpen(false);
    },
    toggle() {
      setPopoverOpen(!popoverOpen);
    },
    openMulti(pinned = true) {
      setMultiOpen(true, { pinned: Boolean(pinned) });
    },
    closeMulti() {
      setMultiOpen(false);
    },
    isOpen: () => popoverOpen,
    isHoverOpen: () => tooltipOpen,
    isMultiOpen: () => multiOpen,
    isMultiHoverOpen: () => Boolean(multiOpen && !multiPinned),
    isMultiPinnedOpen: () => Boolean(multiOpen && multiPinned),
    getLayoutMode: () => layoutMode,
    getDockKind: () => String(capsuleHost.getAttribute('data-dock') || ''),
    getMountMode: () => lastAppliedMountMode,
    applyMountMode(nextMode) {
      if (disposed) return false;
      const normalized = normalizeClientWindowMountMode(nextMode, nextMode !== 'sidebar');
      if (typeof window !== 'undefined' && window.__AGUsageMonitorBridge) {
        window.__AGUsageMonitorBridge.mountMode = normalized;
      }
      const curTel = telemetryStore.getState().telemetry;
      if (curTel?.settings) {
        telemetryStore.setState({
          telemetry: {
            ...curTel,
            settings: {
              ...curTel.settings,
              windowMountMode: normalized,
              enableWindowOverlay: normalized !== 'sidebar',
            },
          },
        });
      }
      lastAppliedMountMode = normalized;
      return ensureCapsuleDocked();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      clearInterval(watchdogTimer);
      if (quotaCycleInterval) {
        clearInterval(quotaCycleInterval);
        quotaCycleInterval = null;
      }
      if (quotaCycleFadeTimer) {
        clearTimeout(quotaCycleFadeTimer);
        quotaCycleFadeTimer = null;
      }
      if (selectedModelSyncTimer) {
        clearTimeout(selectedModelSyncTimer);
        selectedModelSyncTimer = null;
      }
      if (hoverLeaveTimer) {
        clearTimeout(hoverLeaveTimer);
        hoverLeaveTimer = null;
      }
      if (multiLeaveTimer) {
        clearTimeout(multiLeaveTimer);
        multiLeaveTimer = null;
      }
      stopMultiLiveTicker();
      if (dockRafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(dockRafId);
        dockRafId = 0;
      }
      stopPolling();
      stopAsyncTelemetryLoop();
      unsubStore();
      unsubUiScope();
      unsubI18n();
      try {
        resizeObserver?.disconnect();
      } catch {}
      try {
        hostDomObserver?.disconnect();
      } catch {}
      try {
        themeObserver?.disconnect();
      } catch {}
      document.removeEventListener?.('mousedown', onDocMouseDown, true);
      document.removeEventListener?.('keydown', onDocKeyDown);
      document.removeEventListener?.('focusin', onDocFocusIn);
      document.removeEventListener?.('visibilitychange', onVisibilityChange);
      window.removeEventListener?.('pointermove', onWindowPointerMove);
      window.removeEventListener?.('blur', onWindowBlur);
      window.removeEventListener?.('resize', onWindowResize);
      window.removeEventListener?.('popstate', onPopState);
      navigator?.windowControlsOverlay?.removeEventListener?.('geometrychange', onWindowResize);
      restorePatchedActionToolbar();
      cancelCapsuleSlotAnimations(primarySurface.capsuleSlots);
      clearSurfaceComposerPermLayout(primarySurface);
      for (const [keyNode, surf] of [...splitCapsulesMap.entries()]) {
        disposeSecondarySplitSurface(keyNode, surf);
      }
      syncComposerLayoutStyleElement(false);
      try {
        hoverWidgetHost.destroy();
      } catch {}
      try {
        appInstance.destroy();
      } catch {}
      try {
        capsuleHost.remove();
      } catch {}
      try {
        portalHost.remove();
      } catch {}
      if (window.__AGUsageMonitorOverlay === handle) {
        delete window.__AGUsageMonitorOverlay;
      }
    },
  };

  window.__AGUsageMonitorOverlay = handle;
  return handle;
}

// --- src/main.js ---
/**
 * @fileoverview Async entry point for Antigravity Usage & Speed Monitor.
 * Automatically branches between Auxiliary Sidebar Webview mode (`#app-root`)
 * and Main Window Dual-Mount Overlay mode (`window.__AGUsageMonitorBridge`).
 */


async function bootstrapApp(mountTarget = document.getElementById('app-root')) {
  if (!mountTarget) return null;
  const appInstance = App();
  mountTarget.appendChild(appInstance.el);

  const unsubAppearance = telemetryStore.subscribe(
    (st) => st.telemetry?.settings,
    (settings) => {
      setI18nLanguage(settings?.language);
      if (typeof document !== 'undefined' && document.documentElement) {
        applyAppearanceToRoot(document.documentElement, settings, { includeFontScale: true });
      }
    }
  );

  const stopPolling = startAsyncTelemetryLoop(2000);
  return {
    appInstance,
    stopPolling: () => {
      unsubAppearance();
      stopPolling();
    },
  };
}

function startEntry() {
  if (isWindowOverlayMode()) {
    mountWindowOverlay();
    return;
  }
  if (
    typeof window !== 'undefined' &&
    !window.sidecar?.fetch &&
    typeof document !== 'undefined' &&
    document.documentElement
  ) {
    document.documentElement.setAttribute('data-standalone', 'true');
  }
  bootstrapApp();
}

function init() {
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
    document.addEventListener('DOMContentLoaded', () => {
      startEntry();
    });
  } else {
    startEntry();
  }
}

init();
})();
