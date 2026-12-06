import type { Action, TimingForm, Translate } from "../types.js";
import { editableEntityMapping } from "./entity-settings.js";
import { formatClock } from "./time-format.js";
import type { HomeAssistantLocale } from "./time-format.js";
import { durationSeconds } from "./util.js";

/**
How an activity row's time column presents its start.
*/
export interface TimeMark {
  kind: "clock" | "sun" | "after" | "duration" | "repeat";
  primary: string;
  secondary: string;
}

/**
Whether an activity turns devices on, off, or does something else.
*/
export type LampState = "on" | "off" | "mixed";

function compactOffset(value: string | number | undefined, signed: boolean) {
  const seconds = durationSeconds(String(value ?? ""));

  if (!Number.isFinite(seconds) || seconds === 0) {
    return "";
  }

  let remaining = Math.round(Math.abs(seconds));
  const parts: Array<string> = [];

  for (const [size, unit] of [
    [3600, "h"],
    [60, "m"],
    [1, "s"],
  ] as const) {
    if (!(remaining >= size)) {
      continue;
    }

    parts.push(`${Math.floor(remaining / size)}${unit}`);
    remaining %= size;
  }

  const sign = seconds < 0 ? "−" : "+";

  return `${signed ? sign : ""}${parts.join(" ")}`;
}

function capitalize(value: string) {
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}

function until(value: string, t: Translate) {
  return t("time_range_to").replace("{time}", () => value);
}

function offsetRange(time: TimingForm, t: Translate) {
  const start = compactOffset(time.startOffset, true);
  const end = compactOffset(time.endOffset, true);

  return end ? `${start || "0"} ${until(end, t)}` : start;
}

/**
Summarises a timing as a short label for the list's time column. The full
sentence stays in the row for screen readers; this column is decorative.
*/
export function timeMark(
  time: TimingForm | undefined,
  t: Translate,
  locale?: HomeAssistantLocale,
): TimeMark {
  if (!time) {
    return { kind: "repeat", primary: "", secondary: "" };
  }

  if (time.mode === "absolute" && time.start) {
    const end = time.end && time.end !== time.start ? time.end : "";

    return {
      kind: "clock",
      primary: formatClock(time.start, locale),
      secondary: end ? until(formatClock(end, locale), t) : "",
    };
  }

  if (time.mode === "duration") {
    return {
      kind: "duration",
      primary: compactOffset(time.minDuration, false),
      secondary:
        time.maxDuration && time.maxDuration !== time.minDuration
          ? until(compactOffset(time.maxDuration, false), t)
          : "",
    };
  }

  if (time.anchor.startsWith("sun:")) {
    return {
      kind: "sun",
      primary: capitalize(t(time.anchor.slice(4))),
      secondary: offsetRange(time, t),
    };
  }

  const end = compactOffset(time.endOffset, true);

  return {
    kind: "after",
    primary: compactOffset(time.startOffset, true) || "+0",
    secondary: end ? until(end, t) : "",
  };
}

/**
Classifies an action so the list can show a lit or dark lamp.
*/
export function lampState(action: Action | undefined): LampState {
  if (!action) {
    return "mixed";
  }

  const mapping = editableEntityMapping(action);
  const name = mapping?.action ?? action.action ?? "";

  if (/(^|\.)turn_on$/.test(name)) {
    return "on";
  }

  return /(^|\.)turn_off$/.test(name) ? "off" : "mixed";
}
