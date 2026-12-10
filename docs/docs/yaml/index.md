---
title: YAML programs
description: The format of an Occupied program in YAML, how to import and export it, and the rules that apply to all fields.
---

# YAML programs

An Occupied program contains the steps, the random events and the run condition of one controller. The panel saves the program in Home Assistant. You can also write the program in YAML.

YAML is useful when you want to:

- Copy a program to a different controller or a different home.
- Keep the program in a file with version control. Read [Managed files](managed-files.md).
- Let an AI agent edit the program. The YAML editor is the best interface for agents.

## Import and export YAML

1. Open the **Settings** tab of the controller.
2. Edit the YAML, or load a file.
3. Select **Save changes**. Occupied validates the program before it saves it.

## The program fields

A program file contains the program mapping at the top level:

```yaml
schema_version: 1
name: House
steps: {}
random: {}
```

| Field | Necessary | Value |
| --- | --- | --- |
| `schema_version` | Yes | The integer `1`. Occupied does not accept a string, a boolean or a different version. |
| `name` | Yes | The name of the controller, as a string. |
| `steps` | No | A mapping of IDs to [steps](steps.md). The default is an empty mapping. |
| `random` | No | A mapping of IDs to [random events](random-events.md). The default is an empty mapping. |
| `run_condition` | No | The [run condition](run-condition.md). If you do not set it, the controller runs when it is enabled. |

A program without `steps` and `random` makes an empty controller. A program can contain a maximum of 5000 steps and random events together.

Occupied does not accept unknown fields. The service `data` of an action is an exception: Occupied validates it against the service.

The [JSON Schema](https://github.com/etnoy/occupied/blob/main/schema/occupied.schema.json) describes the model. The loader and the validator also apply the rules in this reference. Older versions of Occupied can possibly reject newer version 1 fields. Examples are custom actions, stagger, timing limits and run conditions.

## IDs

Each step and random event has an ID. The ID is the key in the `steps` or `random` mapping.

- An ID must match `[a-z][a-z0-9_-]*`.
- Each ID must be unique in its mapping.
- The ID is not the display name. If you change the `name`, the ID does not change, and the random times do not change.

A step reference uses an ID from `steps`. A random reference uses an ID from `random`.

To change an ID, use the CLI command `occupied rename-id` or the `occupied/rename_id` API. These change the key and all typed references to it. Use the kind `step` or `random`. Occupied does not change IDs in opaque service data. A new ID gets new random values. A new display name does not.

## Put quotes around some values

YAML reads some words as booleans. Put quotes around these values:

- State strings, for example `"on"` and `"off"`.
- The phase keys `"on"` and `"off"` of a random event.
- Clock times, for example `'18:00'`.

## What the YAML loader accepts

The editor and managed files use the same strict YAML loader. The loader rejects:

- Duplicate keys.
- Mapping keys that are not strings.
- Unsafe tags.
- Recursive aliases.
- Merge keys (`<<`).
- Unknown fields, also in disabled steps and random events.
- Input that is larger than 1 MiB, in UTF-8 bytes.
- Input that expands to more than 100000 nodes, aliases included.

An error message gives the field path and the line number. An example of a field path is `steps.evening.timing.absolute_time.start`.

The loader accepts usual aliases that are not recursive. Export does not keep the anchors.

## When a saved program is not valid

If a saved program is not valid, Occupied keeps the original YAML and disables the editor in the panel. To correct it, do one of these:

- Open **Settings**, correct the YAML and save it.
- Select **Discard preserved program** and confirm. The controller then starts with an empty program.

A usual save from the panel or the API cannot replace the preserved YAML. You must discard it first.

## Export

Export keeps the behavior, the sequence of actions, Unicode text, the sequence of the items and opaque service data. Export also makes these changes:

- It sorts the entities.
- It removes default values: a selection of all days, `enabled: true`, zero offsets, ends that are equal to the start, and empty data.
- It removes zero seconds from clock times.

Export does not keep comments, anchors or formatting. If you import and export a program two times, the second export is equal to the first.

## What the YAML format does not support

An action is not a Home Assistant script. The YAML does not support templates, conditions, delays, waits, loops, `choose` or `if` branches, parallel blocks, nested action lists, action variables or timing fields in an action.

Use these items in their place:

- Related steps, for actions at different times.
- Random events, for an on action and an off action as a pair.
- A Home Assistant script that you start with an entity service, for complex behavior.

The format has no routine containers, inherited defaults, probability fields, weighted targets or settings for the random distribution. Permission, pause, time zone, location, seeds and handover settings are not fields in the program.

## Examples

- [A house schedule](https://github.com/etnoy/occupied/blob/main/examples/house.yaml)
- [Random events](https://github.com/etnoy/occupied/blob/main/examples/random.yaml)
- [Custom actions](https://github.com/etnoy/occupied/blob/main/examples/custom.yaml)
- [A staggered action](https://github.com/etnoy/occupied/blob/main/examples/stagger.yaml)
- [A run condition on an alarm](https://github.com/etnoy/occupied/blob/main/examples/alarm.yaml)
- [Solar timing limits](https://github.com/etnoy/occupied/blob/main/examples/solar-limits.yaml)
