<script lang="ts">
  import type { LoadedOccupiedPanel } from "../../../occupied-panel.js";
  import {
    lastGroupResult,
    liveSessionStatus,
  } from "../../utils/live-preview.js";
  import { formatEventTime } from "../../utils/time-format.js";
  import { entityName } from "../../utils/util.js";
  import { Badge } from "kumo-svelte/components/badge";
  import { Button } from "kumo-svelte/components/button";

  let { panel }: { panel: LoadedOccupiedPanel } = $props();

  let t = $derived(panel.t);
  let session = $derived(panel.liveVisible ? panel.liveSession : null);
  let running = $derived(panel.liveRunning);
  let executing = $derived(panel.liveBusy || session?.state === "executing");
  let lastResult = $derived(session ? lastGroupResult(session) : "");

  let canStart = $derived(
    panel.liveReady &&
      !panel.busy &&
      !panel.liveBusy &&
      !running &&
      (session
        ? !session.storage_failed
        : !!panel.preview?.valid && !!panel.preview?.plans[0]?.events.length),
  );

  let currentOutcomes = $derived(
    Object.values(session?.outcomes || {}).filter(
      (outcome) => outcome.group_id === session?.last_group_id,
    ),
  );

  function resultVariant(result: string) {
    if (result === "dispatched_label") {
      return "success";
    }

    return result === "partial_success" ? "warning" : "error";
  }

  let nextTargets = $derived(
    session?.next_group
      ? [
          ...new Set(
            session.next_group.calls.flatMap((call) => call.action.entities),
          ),
        ]
          .map((entity) => entityName(panel.catalog, entity))
          .join(", ")
      : "",
  );

  let tick = $derived(session?.next_group?.calls.find((call) => call.tick));

  let progress = $derived(
    session && session.total > 0
      ? Math.round((session.cursor / session.total) * 100)
      : 0,
  );
</script>

<section
  class="live-strip"
  class:active={!!session}
  aria-label={t("live_preview")}
>
  {#if session}
    <div
      class="live-summary"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div class="live-line">
        <strong>{t(liveSessionStatus(session))}</strong>
        {#if lastResult}
          <Badge appearance="dot" variant={resultVariant(lastResult)}>
            {t(lastResult)}
          </Badge>
        {/if}
      </div>
      <div class="live-line live-meta">
        <span class="live-progress">
          <span class="live-meter" aria-hidden="true">
            <span style={`width:${progress}%`}></span>
          </span>
          {t("live_preview_progress")
            .replace("{done}", () => String(session.cursor))
            .replace("{total}", () => String(session.total))}
        </span>
        {#if session.simulated_time && panel.livePlan}
          <span class="live-clock" title={t("simulated_time")}>
            <ha-icon icon="mdi:clock-outline" aria-hidden="true"></ha-icon>
            <span class="sr-only">{t("simulated_time")}:</span>
            {formatEventTime(session.simulated_time, {
              zone: panel.livePlan.timezone,
              locale: panel._hass.locale,
            })}
          </span>
        {/if}
      </div>
      {#if session.next_group && running}
        <p class="live-next">
          <span class="hint">{t("next_event")}:</span>
          <strong>{session.next_group.title}</strong>
          {#if nextTargets}<span class="hint">· {nextTargets}</span>{/if}
          {#if tick?.tick}
            <span class="hint">
              · {t("tick_progress")
                .replace("{tick}", () => String(tick.tick))
                .replace("{count}", () => String(tick.tick_count))}
            </span>
          {/if}
        </p>
      {/if}
    </div>
  {/if}
  <div class="live-actions" aria-label={t("live_preview_controls")}>
    {#if running}
      <Button
        disabled={panel.liveStopping || session?.state === "stopping"}
        onclick={() => panel.stopLivePreview()}
      >
        {t(panel.liveStopping ? "stopping" : "stop")}
      </Button>
      <Button
        variant="primary"
        disabled={!panel.liveReady ||
          !panel.liveCanAdvance ||
          executing ||
          panel.liveStopping ||
          session?.state !== "ready"}
        onclick={() => panel.nextLiveEvent()}
      >
        {t(executing ? "running" : "next_event")}
      </Button>
    {:else}
      {#if panel.schedulingPaused}
        <Button
          disabled={panel.busy || panel.liveBusy || !panel.liveReady}
          onclick={() => panel.resumeScheduling()}
        >
          {t("resume_scheduling")}
        </Button>
      {/if}
      <Button
        variant="primary"
        disabled={!canStart}
        onclick={() => panel.startLivePreview()}
      >
        {t(session ? "run_again" : "start_live_preview")}
      </Button>
    {/if}
  </div>
  {#if session?.state === "interrupted"}
    <p class="live-note error">{session.detail}</p>
  {/if}
  {#if session?.earlier_revision}
    <p class="live-note hint">{t("live_preview_revision_hint")}</p>
  {/if}
  {#if session && !panel.liveCanAdvance && running}
    <p class="live-note hint">{t("live_preview_owner_hint")}</p>
  {/if}
  {#each currentOutcomes.filter((outcome) => outcome.status !== "dispatched") as outcome (outcome)}
    <p class="live-note error">
      {outcome.action?.action || ""}: {outcome.detail}
    </p>
  {/each}
  {#if !panel.liveReady}
    <p role="status" class="live-note hint">
      {t("recovering_live_preview")}
    </p>
  {/if}
</section>

<style>
  .live-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.5rem 1.5rem;
    padding: 0.875rem 1rem;
  }

  .live-strip:not(.active) .live-actions {
    grid-column: 1 / -1;
    justify-content: flex-end;
  }

  .live-summary {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .live-line {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.75rem;
  }

  .live-meta {
    font-size: 13px;
    color: var(--text-color-kumo-subtle);
    font-variant-numeric: tabular-nums;
  }

  .live-progress,
  .live-clock {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .live-clock {
    gap: 0.25rem;
    --mdc-icon-size: 14px;
  }

  .live-meter {
    position: relative;
    width: 7rem;
    height: 0.25rem;
    overflow: hidden;
    border-radius: 999px;
    background: var(--color-kumo-fill);
  }

  .live-meter > span {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: var(--color-kumo-brand);
    transition: width 200ms;
  }

  .live-next {
    margin: 0.125rem 0 0;
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  .live-next strong {
    font-weight: 500;
  }

  .live-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .live-note {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 13px;
  }

  @media (max-width: 600px) {
    .live-strip {
      grid-template-columns: minmax(0, 1fr);
    }

    .live-actions {
      justify-content: stretch;
    }

    .live-actions > :global(*) {
      flex: 1;
      justify-content: center;
    }
  }
</style>
