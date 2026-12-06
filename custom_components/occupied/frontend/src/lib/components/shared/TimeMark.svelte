<script lang="ts">
  import type { TimingForm, Translate } from "../../types.js";
  import type { HomeAssistantLocale } from "../../utils/time-format.js";
  import { timeMark } from "../../utils/time-mark.js";

  let {
    timing,
    end,
    t,
    locale,
  }: {
    timing: TimingForm | undefined;
    end?: TimingForm;
    t: Translate;
    locale?: HomeAssistantLocale;
  } = $props();

  let mark = $derived(timeMark(timing, t, locale));
  let endMark = $derived(end ? timeMark(end, t, locale) : undefined);

  const icons = {
    sun: "mdi:weather-sunset",
    after: "mdi:subdirectory-arrow-right",
    duration: "mdi:timer-outline",
    repeat: "mdi:repeat",
  } as const;

  let secondary = $derived(
    endMark && endMark.kind !== "after"
      ? t("time_range_to").replace("{time}", () => endMark.primary)
      : mark.secondary,
  );
</script>

<!-- The row's text states the same timing in full for assistive technology. -->
<span class="step-time" data-kind={mark.kind} aria-hidden="true">
  <span class="step-time-primary">
    {#if mark.kind !== "clock"}
      <ha-icon
        icon={mark.kind === "sun" && timing?.anchor.endsWith("rise")
          ? "mdi:weather-sunset-up"
          : icons[mark.kind]}
      ></ha-icon>
    {/if}
    {mark.primary}
  </span>
  {#if secondary}
    <span class="step-time-secondary">{secondary}</span>
  {/if}
</span>
