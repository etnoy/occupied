---
title: Run condition
description: The YAML format of the run condition, the expected state on start and the extra entities to turn off.
---

# Run condition

If you do not set `run_condition`, the controller runs when it is enabled, and it uses the usual light handover. If you set it, `entity_id` and `state` are necessary. The other fields are optional.

```yaml
run_condition:
  entity_id: alarm_control_panel.alarm
  state:
    - armed_away
    - armed_night
  enforce_state_on_start: true
  start_delay: 30s
  off_entities:
    - light.bathroom
    - switch.utility_room
```

| Field | Necessary | Value |
| --- | --- | --- |
| `entity_id` | Yes | An entity from each domain. |
| `state` | Yes | One string, or a list of strings that is not empty. |
| `enforce_state_on_start` | No | A strict boolean. The default is `false`. |
| `start_delay` | No | A duration from `0s` to `1h`. The default is `30s`. |
| `off_entities` | No | A list of lights and switches. The default is an empty list. |

For a guide to the panel, read [Run condition](../usage/run-condition.md) in the usage section.

## The state

The condition matches if the entity has one of the exact Home Assistant states in `state`. Occupied removes duplicate states. Put quotes around `"on"` and `"off"`.

If the entity is missing, `unknown` or `unavailable`, the controller does not run. You cannot use `unknown` or `unavailable` as a permitted state.

## The expected state on start

`enforce_state_on_start` is the setting **Enforce expected state on start**.

- If it is `false`, the controller runs the future actions when the condition starts to match. It does not correct the state of the devices.
- If it is `true`, all new scheduled device changes wait for `start_delay`. Then Occupied sets the known targets that it supports.

`start_delay` needs units. Occupied does not accept numbers without units. If `enforce_state_on_start` is `false`, Occupied keeps a custom delay but does not use it.

## The extra entities

`off_entities` is the setting **Extra entities to turn off**. It accepts only `light.*` and `switch.*` IDs. Occupied removes duplicate IDs.

Occupied turns off these entities after the delay when it sets the expected state at the start. It also turns them off when you press **Enforce expected state**. It skips entities that are not available or already off.

An entity in `off_entities` must not be in a step or a random event. This also applies to disabled items and to custom actions in the two phases. An overlap is a validation error. The editor shows the conflicting items, the setting and the entity rows in orange until you remove the overlap.

A person can change an extra entity by hand. Then Occupied does not change it again until the next start, or until you set the expected state again. The list does not keep devices off all the time.

## What stays the same

- Permission and pause still apply.
- A change from one permitted state to a different permitted state does not start the controller again.
- When the condition stops matching, Occupied cancels all further work. It sends no device commands. This includes transition holds and cover stops.
- A change to the run condition does not change the random times or the IDs of completed events.
