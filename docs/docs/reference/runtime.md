---
title: Runtime behavior
description: How Occupied handles dates, daylight saving time, light handover, covers, restarts and plan caches.
---

# Runtime behavior

This page tells how Occupied runs a program in Home Assistant. You do not need it to make a schedule. Read it if a device does something that you did not expect.

## Dates, context and daylight saving time

The time zone and the location come from Home Assistant, or from the [CLI options](cli.md#context-options). They are not in the program. An offline preview with a date needs the time zone. Solar steps also need the location.

A schedule date starts at local midnight. The weekdays select the source date. For example, a step at 23:50 on Monday with an offset of 30 minutes runs at 00:20 on Tuesday, as the Monday occurrence. Overnight time-of-day windows use the same rule.

Occupied uses UTC times with a time zone inside. A calendar day can have 23 or 25 hours.

- If a clock time occurs two times because of daylight saving time, Occupied uses the first occurrence.
- If a clock time does not exist, Occupied uses the first valid instant after it, and shows a warning.

## Late timers

If the daily timer runs late, new events have 5 minutes of grace. Occupied marks older events as skipped. Thus, if the host was suspended, Occupied does not run all the events of the morning when it starts again.

If a time source moves to the past, Occupied does not run the moved event. Queued work that did not change and retries keep their schedule.

The live plan has limits for the number of dates and events. A chain of references that is too long, or a plan that is too large, fails with an error. Occupied does not remove work silently.

## The preview

The preview shows the program that the controller has loaded. It uses the seed of the controller. It also uses the plans that the controller already calculated, with their original time sources. For dates without a plan, the preview calculates a plan with the same seed and a read-only copy of the time sources that the controller reached.

The preview does not change the cache, the time sources, the timer or the journal of the controller.

A live preview freezes the plan that the panel shows. If the plan changed, the live preview does not start, and the schedule is not paused.

The APIs `occupied/preview` and `occupied/live_preview/start` get the program and the seed from the controller. A client gives only the date. An offline CLI preview can use a program and a seed that you give.

## Light handover

The controlled entities come from:

- The enabled steps.
- The two phases of the enabled random events.
- The `run_condition.off_entities` that apply.

Only direct typed light intents use the handover. At the start of each local date, the expected state of each entity is unknown, until a scheduled action sets it. When the controller starts, it does not change entities with an unknown state. A step at midnight can set a start state.

When Occupied sets the expected state, at the start or with the button, it also uses the known targets from the previous local day. Thus, overnight intents stay correct, and Occupied does not run old actions again. Scenes and services have unknown results, so they do not give a start state.

An on action without a brightness keeps the known brightness, or lets Home Assistant or the device select it. Occupied never adds a default percentage.

The handover uses an internal default of 10 minutes. It uses native transitions where Home Assistant supports them, and a limited number of extra calls where not.

### When a light matches its target

A light matches its target within these tolerances:

| Value             | Tolerance                    |
| ----------------- | ---------------------------- |
| Brightness        | ±1 device unit               |
| Each RGB value    | ±1 device unit               |
| Hue               | ±1°, also across 0° and 360° |
| Saturation        | ±1 percentage point          |
| Color temperature | ±1% of the requested kelvin  |

A color report that is not known does not match. Occupied rounds percentage brightness targets to device integers. Small changes in the reports do not add up to a permitted reversal.

### Manual changes

If a person or a different automation changes an entity, Occupied stops controlling it until its next scheduled action or the next start. When the controller stops, it keeps the states. It holds the native fades that it still controls at the level that it sees.

During a native light transition or cover movement, reports that move toward the requested brightness, color or position keep the control with Occupied. This is true also after Home Assistant removes the call context. Reversals, other changes and reports with a user or automation context are manual changes.

Light tracking ends with its transition. Cover tracking ends at the target or after 5 minutes. Occupied saves the tracking, so that it continues after a restart.

Reports with the context of Occupied also update the tracking. An off report during a fade to on is a manual change, also after a restart. The handover then keeps the light off.

## Covers

The usual cover commands give independent position and tilt targets to the preview. A stop removes its target, because the real position is not known.

By default, covers run only future actions when the controller starts. If you set a run condition with **Enforce expected state on start**, Occupied also sets the known positions and tilts of covers. If not, Occupied skips past cover actions, also if the preview shows a known target.

Covers never use the light handover. If a person changes `current_position` or `current_tilt_position`, Occupied stops controlling the cover until its next scheduled action or the next start. When the controller stops, it does not send a stop or a restore command to the cover.

## Permission and pause

Permission and pause are controls in Home Assistant. Your automations can change the permission with their own conditions. They are not fields in the program. The `run_condition` of the program controls when the controller can run and the expected state on start.

Occupied never runs old generic actions again. It writes each service call to a journal before it sends the call.

## Behavior hash and source revision

The behavior hash identifies the random schedule. It does not include the run condition, the names or the sequence of the items. Explicit defaults give the same hash as missing defaults.

The source revision also includes the metadata and the sequence of the items. A save that changes only metadata keeps the random times and the active handover deadlines. A change to the run condition changes the source revision and the start behavior. It does not change the IDs of the random events.

Random streams use the source date and the stable ID as keys. Other items do not move the existing random values.

### Timing edits

A change to a timing limit changes the behavior hash. A change to a name does not. Programs without limits keep their hashes and their random values.

The journal keeps the identity of each scheduled occurrence across new plans, reloads and restarts. Occupied makes old plan caches again without running completed calls again.

If you save a timing edit that moves a light or switch state change to a different future time, Occupied schedules it again. This is also true if the previous time already ran, or was skipped as history. It applies only if the action did not change and the occurrence contains only known light and switch state commands. Scripts, toggles, covers, mixed blocks and uncertain calls keep their protection against a second run. Automatic time source updates do not run completed steps again. When you set the expected state, Occupied applies the edited schedule immediately and keeps the future state changes.

## Plan caches and restarts

The plan cache stores the seed, the planning context of each date, the source revision and a fingerprint. Occupied makes the plans again in the executor when Home Assistant restarts.

A fingerprint can change, for example after an update of the time zone data or the solar library. Then the new plan keeps the saved context of that date. The controller writes the change to the log at the INFO level. Other saved dates do not change.

Occupied calculates the cached provenance again only when the plans change. Older full-plan caches change to the new format when Occupied saves them. Occupied makes incompatible or corrupt caches again without running completed journal entries again. Occupied saves the write-ahead journal of pending and dispatched calls immediately around each service call.
