/**
 * @fileoverview Standalone decoupled Active Model Widget (`ActiveModelWidget.js`).
 *
 * Displays the real running model, effort level, Model Orchestrator phase
 * (`Plan` / `Execute` / `Review` / `Direct`), handoff/activity context, and
 * a compact running-subagent line when subagents are active.
 */

import { defineComponent } from '../../core/component.js';
import { h, patchAttr, patchClasses, patchText } from '../../core/domPatch.js';
import { formatElapsedSec } from '../../core/formatters.js';
import { getEffectiveLocale, t, translateLiveActivityText } from '../../i18n/index.js';
import { createSvgIcon } from '../../icons/SvgIcon.js';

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

export const ActiveModelWidget = defineComponent({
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
