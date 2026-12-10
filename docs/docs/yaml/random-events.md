---
title: Random events
description: The YAML format of a random event, its active period, its occurrences and its count.
---

# Random events

The `random` mapping defines activity that repeats in an active period. Each occurrence runs an `"on"` action at its start and an `"off"` action at its end. The panel shows random events in the **Activity** tab, together with the steps.

```yaml
random:
  living_room:
    start:
      absolute_time:
        start: "18:00"
    end:
      absolute_time:
        start: "23:00"
    min_duration: 5m
    max_duration: 15m
    count:
      min: 2
      max: 6
    "on":
      action: turn_on
      entities:
        - light.living_room
    "off":
      action: turn_off
      entities:
        - light.living_room
```

## Random event fields

| Field | Necessary | Value |
| --- | --- | --- |
| `start` | Yes | The start of the active period, as a time of day or a relative time. |
| `end` | Yes | The end of the active period: a time of day, a `duration` after the start, or a compatible relative time. |
| `"on"` | Yes | The action, or the `actions` block, at the start of each occurrence. Put quotes around this key. |
| `"off"` | Yes | The action, or the `actions` block, at the end of each occurrence. Put quotes around this key. |
| `min_duration` | No | The shortest duration of one occurrence. The default is `5m`. |
| `max_duration` | No | The longest duration of one occurrence. The default is `15m`. It must be equal to or more than `min_duration`. |
| `count` | No | The number of occurrences: an integer from 0 to 1000, or a mapping with `min` and `max`. The default is `3`. |
| `name`, `enabled`, `days` | No | The same values and defaults as for [steps](steps.md#step-fields). |

Each phase needs its own targets. The `"off"` phase does not reverse the `"on"` phase automatically. Each phase can contain each supported action, also a scene or a native entity service. Each phase accepts one action with `entities` and optional `data`, or an `actions` list. The validation is the same as for steps.

## The start of the active period

`start` accepts these sources:

- A time of day.
- A step, with `relative_to.step`.
- A solar event.
- A Home Assistant time source.
- A different random event, with `relative_to.random`.

A random source uses the **end** of the active period of the other random event, with optional signed offsets. It does not use the end of the last occurrence.

Occupied calculates the references in sequence for each date. A parent can be disabled, not scheduled, not available or not possible, or it can have a count of zero. Then its dependent random events do not run on that date. This also applies to the random events that depend on them.

Only the start of an active period accepts a random reference. A reference to an ID that does not exist is an error. A cycle is an error. If you change a random ID with `occupied rename-id`, Occupied changes these references.

This example starts the hallway period 10 minutes after the living room period ends. The time when the last living room occurrence ends does not change this.

```yaml
random:
  living_room:
    start:
      absolute_time:
        start: "18:00"
    end:
      duration:
        min: 1h
        max: 2h
    "on":
      action: turn_on
      entities:
        - light.living_room
    "off":
      action: turn_off
      entities:
        - light.living_room
  hallway:
    start:
      relative_to:
        random: living_room
        start_offset: 10m
    end:
      duration:
        min: 30m
        max: 1h
    "on":
      action: turn_on
      entities:
        - light.hallway
    "off":
      action: turn_off
      entities:
        - light.hallway
```

## The end of the active period

The start and the end each use one timing branch. They do not accept `latest_at` or `only_before`. Only the end accepts `duration`. The panel lets you select a time of day or a duration for the end.

For a clock time, set `end.absolute_time.start`. To make the end random, also set `end.absolute_time.end`:

```yaml
end:
  absolute_time:
    start: "23:00"
```

For a duration after the selected start, set `end.duration.min`. To make the duration random, also set `end.duration.max`:

```yaml
end:
  duration:
    min: 30m
    max: 1h
```

A duration is a positive value in `h`, `m` and `s`, of a maximum of 7 days. The maximum must be equal to or more than the minimum. If the maximum is not set, or is equal to the minimum, the duration is fixed. This duration is the length of the active period. It is not the duration of one occurrence.

Occupied can still read an existing `relative_to` end, but the panel does not offer it.

### Active periods that go past midnight

An end moves to the next local date only if its full range is before the full range of the start. For example, a period from 22:00 to 02:00 goes past midnight. A sunset in winter that is before a full evening start range uses the same rule. A random value where the end comes before the start does not make an overnight period.

- If the ranges of a time-of-day start and end overlap, the program is not valid.
- A step, solar or Home Assistant time can make the start and the end overlap on a date. Then the random event does not run on that date. Occupied shows a warning. Other items continue to run.
- The editor shows a warning when dynamic times can overlap.

### Active periods that are too short

If the active period cannot contain the minimum duration and the stagger at the end, the random event does not run on that date. Occupied shows a warning. Other items continue to run.

Occupied checks independent clock and duration limits before it selects random values. An active period that can never contain an occurrence is an error, also if the count can be zero. If the count is always zero, Occupied does not check the active period. If some random values fit and others do not fit, Occupied shows a warning about the risk.

Errors that come from time sources are warnings, because the times can change. If the plan fails at run time, an enabled controller tries again at the next local midnight. If you disable or unload the controller, it does not try again.

## The count

`count` is a fixed integer, or a mapping with `min` and `max`. Each value is an integer from 0 to 1000. The maximum must be equal to or more than the minimum.

```yaml
count:
  min: 0
  max: 1
```

With this count, each selected day has the same probability of zero or one occurrence. Set a larger maximum for zero or more occurrences.

- Each integer in the range has the same probability.
- Occupied selects the count for each active period.
- If `min` and `max` are equal, export writes a fixed integer.
- If you do not set `count`, the default is 3.
- The planning limits use the maximum count.
- `count: 0`, or a range where `min` and `max` are both 0, never makes actions.

The count has its own random stream. The same seed and the same date always give the same count. Names, the sequence of the items and other items do not change the count, and they do not move the times of the occurrences.

If the count is zero on a date, Occupied records an information skip before it reads dynamic time sources. A time source that is not available then does not make that date fail. The random event has no end time for that date, so the random events that depend on it do not run.

## The occurrences

Occupied selects the duration and the start time of each occurrence independently.

**The duration limits have priority over the count.** Occupied never makes an occurrence shorter than `min_duration` or longer than `max_duration` to get the count. The two actions of an occurrence stay in the active period. Thus, the longest possible occurrence is the smaller of `max_duration` and the length of the active period.

- If the count is more than zero and `min_duration` is longer than the active period, there are no occurrences on that date. Occupied shows a warning. Other items continue to run.
- An active period that can never contain an occurrence is an error, also if the count can be zero.
- Equal durations are permitted.
- Occurrences can overlap. An overlap does not decrease the count. An end action can run while a different occurrence is active.

For example, an active period of 30 minutes with a count of 5 and durations from 20 to 25 minutes gives occurrences that overlap. An active period of 4 minutes with a minimum duration of 5 minutes is an error. Occupied does not make the occurrences shorter.

The random streams are stable for each ID and each occurrence. Names, the sequence of the items and other items do not move the times. If you change a step ID, Occupied changes the references at the start and at the end. To change a random ID, use the `random` kind with the CLI or the API.
