// Generated from custom_components/occupied/frontend/src/lib/utils/time-mark.ts by pnpm run build. Do not edit.
import { editableEntityMapping } from "./entity-settings.js";
import { formatClock } from "./time-format.js";
import { durationSeconds } from "./util.js";
function compactOffset(value, signed) {
  const seconds = durationSeconds(String(value ?? ""));
  if (!Number.isFinite(seconds) || seconds === 0) {
    return "";
  }
  let remaining = Math.round(Math.abs(seconds));
  const parts = [];
  for (const [size, unit] of [
    [3600, "h"],
    [60, "m"],
    [1, "s"],
  ]) {
    if (!(remaining >= size)) {
      continue;
    }
    parts.push(`${Math.floor(remaining / size)}${unit}`);
    remaining %= size;
  }
  const sign = seconds < 0 ? "−" : "+";
  return `${signed ? sign : ""}${parts.join(" ")}`;
}
function capitalize(value) {
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}
function until(value, t) {
  return t("time_range_to").replace("{time}", () => value);
}
function offsetRange(time, t) {
  const start = compactOffset(time.startOffset, true);
  const end = compactOffset(time.endOffset, true);
  return end ? `${start || "0"} ${until(end, t)}` : start;
}
/**
Summarises a timing as a short label for the list's time column. The full
sentence stays in the row for screen readers; this column is decorative.
*/
export function timeMark(time, t, locale) {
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
export function lampState(action) {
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
