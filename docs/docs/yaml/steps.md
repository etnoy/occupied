---
title: Steps
description: The YAML format of a step, its timing, its time sources and its timing limits.
---

# Steps

A step runs one action, or one ordered block of actions, at one time. The time can be fixed or random.

```yaml
schema_version: 1
name: Occupied
steps:
  evening:
    timing:
      absolute_time:
        start: "18:00"
        end: "18:30"
    action: turn_on
    entities:
      - light.living_room
      - switch.table_lamp
  bedtime:
    timing:
      relative_to:
        step: evening
        start_offset: 2h
    action: turn_off
    entities:
      - light.living_room
      - switch.table_lamp
```

## Step fields

| Field | Necessary | Value |
| --- | --- | --- |
| `timing` | Yes | One `absolute_time` or `relative_to` source. You can add [timing limits](#step-timing-limits). |
| `name` | No | The display name. Occupied removes spaces at the start and at the end. An empty name is the same as no name. |
| `enabled` | No | A strict boolean. The default is `true`. |
| `days` | No | A list of weekdays that is not empty. The default is each day. |
| `action` and `entities` | One of the two action forms | One action with targets. `data` is optional and the default is an empty mapping. `stagger` is optional. |
| `actions` | One of the two action forms | An ordered list of actions that is not empty. You cannot use it with `action`, `entities`, `data` or `stagger`. |

Use `action` and `entities` for a simple action. Use `actions` for a block. A block can also contain one custom action. [Actions](actions.md) gives the action types and the target formats.

The weekdays are `mon`, `tue`, `wed`, `thu`, `fri`, `sat` and `sun`. Occupied removes duplicate days and sorts the days from Monday to Sunday.

The name is optional. The panel shows a label for a step without a name, but it does not save that label.

The panel shows the steps in the sequence that you wrote them. This sequence does not change the random values or the sequence of the actions.

## Timing

Use one of the two branches: `timing.absolute_time` or `timing.relative_to`. The panel calls them **Time of day** and **Relative to**.

### Time of day

`absolute_time` needs a `start`. The `end` is optional.

- The start and the end make a window. The action runs one time, at a random time in the window. Each time in the window has the same probability.
- The end is not an off action, and it is not a duration.
- If you do not set an end, or the end is equal to the start, the time is fixed.
- If the end is earlier than the start, the window ends on the next day.

Write clock times as quoted strings in the format `HH:MM` or `HH:MM:SS`. Export removes zero seconds and an end that is equal to the start. Export keeps seconds that are not zero.

### Relative to

`relative_to` uses one source:

```yaml
timing:
  relative_to:
    step: evening
    start_offset: 30m
    end_offset: 1h
```

The other sources are:

```yaml
relative_to:
  sun: sunset
  start_offset: -30m
  end_offset: 10m
```

```yaml
relative_to:
  entity: input_datetime.alarm
```

```yaml
relative_to:
  entity: sensor.phone_next_alarm
  start_offset: -10m
```

```yaml
relative_to:
  entity: calendar.work
  attribute: start_time
```

### Offsets and durations

The default `start_offset` is `0s`. If you do not set an `end_offset`, it is equal to the start offset. The end offset must be equal to or after the start offset.

Write a duration as a signed value with the units `h`, `m` and `s`, in that sequence. Examples: `10s`, `20m`, `2h30m` and `-1.5s`. Each offset must be finite and a maximum of 7 days. Occupied does not accept numbers without units or durations with colons.

### Step sources

A step source uses the time that Occupied selected for the parent step. It does not use the time when the service call of the parent was complete. Occupied uses the elapsed time in UTC for the offset.

- A cycle of references is an error.
- A reference to an ID that does not exist is an error.
- Each step has its own weekdays. A dependent step runs only on dates that both it and its parent select.
- If the parent is disabled, not available or not scheduled, the dependent step does not run on that date. Its weekdays do not change.

### Solar sources

A solar source is `sunrise`, `sunset`, `dawn`, `dusk`, `noon` or `midnight`. Dawn and dusk are civil twilight.

Occupied calculates the solar events for the date and the location of the schedule. If an event does not occur on a date, the step and its dependent steps do not run on that date. Occupied tells why.

Solar times use the local date of the schedule. This is also correct for time zones east of the international date line with a longitude west of 180°. Solar midnight is the occurrence that is nearest to 00:00 on the date, as Astral calculates it. It can be a short time before civil midnight.

### Home Assistant sources

An entity source can be one of these:

- An `input_datetime` helper with a time.
- A `sensor` with the timestamp device class.
- A `calendar`. A calendar source needs `attribute: start_time` or `attribute: end_time`.

Occupied does not accept entities from other domains as time sources.

- A helper with only a time repeats each day.
- A source with a date gives only the occurrence that Home Assistant reports. Occupied does not calculate the source for future dates that it does not know.
- If the value is missing or not available, the step does not run, and Occupied shows a warning.
- An offline preview has no Home Assistant data, so it cannot use these sources.
- When the source changes, Occupied plans the future actions again. It does not run completed steps again for the same date.

When the time of a source arrives, Occupied keeps that time for that source date. It keeps the time while the date is in the planning window, also after a restart. If a calendar then moves to its next event, offsets after midnight stay correct. Changes that Home Assistant reports before the time arrives still change the plan.

## Step timing limits

You can add one or two limits to the timing:

```yaml
timing:
  relative_to:
    sun: sunset
    start_offset: -90m
  latest_at:
    absolute_time:
      start: "18:00"
```

This example runs at 05:30, but only if 05:30 is before sunrise plus 90 minutes on the same date:

```yaml
timing:
  absolute_time:
    start: "05:30"
  only_before:
    relative_to:
      sun: sunrise
      start_offset: 90m
```

- `latest_at` moves a later time back to the limit. In the panel, this is **No later than**.
- `only_before` keeps the time only if it is strictly before the limit. If the time is equal to the limit or later, the step does not run that day. In the panel, this is **Only run before**.

If you use the two limits, Occupied applies `latest_at` first, then `only_before`. Occupied selects a random base time one time. A value after the `latest_at` limit moves to the limit. A value that `only_before` excludes does not run, and Occupied does not select a new value.

The limits apply only to steps. The start and the end of a random event do not accept them.

### The format of a limit

Each limit accepts one of these:

- A quoted clock time in `absolute_time.start`.
- A solar event in `relative_to.sun`, with an optional signed `start_offset`. All 6 solar events are supported.

A limit does not accept ranges, `end`, `end_offset`, durations, references to steps, entities or random events, nested limits, explicit nulls or unknown fields. Clock times and offsets use the usual [timing rules](#timing).

### The date of a limit

A limit belongs to the **local source date** of the schedule and the location in Home Assistant. This is true also if an offset goes past midnight.

- A clock limit that is earlier than the base time does not move to the next day.
- Occupied compares the times as UTC instants.
- For a clock time that occurs two times because of daylight saving time, Occupied uses the first occurrence. For a clock time that does not exist, Occupied uses the first valid instant after it.
- A calendar preview shows the actions on their real local date. The source date and the weekdays do not change.
- Occupied calculates solar limits for the source date. It does not use the next-event attributes of `sun.sun`.
- If a solar base time or a solar limit is not available, the step does not run. Occupied does not use a clock limit in its place.

A `latest_at` limit before the earliest base time gives a warning. A clock time after midnight still belongs to the source date. Thus, the limit can move an evening step to the morning of the same date. The limit is valid, and it keeps this behavior. Occupied gives the warning for clock limits during validation. For solar and helper limits, it gives the warning when it calculates the plan for a date.

### What a limit changes

The preview tells when a limit changed a time, or when `only_before` stopped a step. It shows the field path, the selected time, the limit and the result.

A step that does not run makes no actions, stagger ticks, anchor for dependent steps, light intent, start target or live preview event. Dependent steps use the limited time. If the step does not run, the dependent steps also do not run.

Occupied applies the limits when it makes the plan. If an action runs late, Occupied does not compare it with the current time again. The permission, pause, run condition, missed event and manual control rules still apply.

For a full example, read [solar-limits.yaml](https://github.com/etnoy/occupied/blob/main/examples/solar-limits.yaml).
