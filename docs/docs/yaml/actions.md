---
title: Actions
description: The action types that steps and random events can run, their targets and their data.
---

# Actions

Steps and the two phases of a random event use the same action format. Each phase sets its own targets and its own behavior.

## Action fields

| Field | Necessary | Meaning |
| --- | --- | --- |
| `action` | Yes | `turn_on`, `turn_off`, `set_state`, or a Home Assistant service with its domain, for example `light.turn_on`. |
| `entities` | Yes | For a service action: a list of entity IDs that is not empty. For `set_state`: a mapping of entities to their settings that is not empty. |
| `data` | No | The service parameters, as a YAML mapping. The default is an empty mapping. The permitted fields depend on the action. |
| `stagger` | No | The settings to spread light and switch changes over time. Read [Staggered action](#staggered-action). |

Occupied does not accept unknown action fields. Entity IDs use the Home Assistant format `domain.object_id`.

Occupied removes duplicate entities from lists and sorts them. It sorts `set_state` mappings by entity ID. Thus, the sequence of the entities does not set the sequence of the calls. If the sequence is important, use separate actions in a list.

Put the targets in `entities`. Occupied does not accept the keys `entity_id`, `device_id` and `area_id` in `data`. The action format does not have area, device or label targets.

## Turn lights and switches on or off

`turn_on` and `turn_off` accept lights and switches together:

```yaml
action: turn_off
entities:
  - light.sofa_lamp
  - light.reading_lamp
  - switch.window_lights
```

These actions do not accept service data. Occupied selects the correct light and switch services. To set the brightness, the color or a fade in YAML, use `set_state`, or use `light.turn_on` or `light.turn_off`.

### The light settings in the panel

In the panel, the **⋯** menu next to each light adds these optional settings:

- Brightness, as a percentage, when the light turns on.
- RGB color, when the light turns on.
- Color temperature in kelvin, when the light turns on.
- Transition in seconds, when the light turns on or off.

Each setting has an **×** that removes it. Then Occupied sends no value for that setting. Switches have no light settings. A color replaces a color temperature, and a color temperature replaces a color. Each entity has its own settings.

In a random event, **Use the same entities** uses the same entity IDs for the start and the end. The settings of the start and the end stay independent.

When no settings are set, the panel saves a `turn_on` or `turn_off` list. With settings, the panel saves a `set_state` mapping. It changes the percentage to an integer `brightness` from 1 to 255. When you open a mapping, the panel keeps the saved brightness until you change it.

The panel can edit mappings where all entities are lights and switches with the same on or off state. The settings can be brightness, RGB color, color temperature and transition. Use **Custom YAML** for these:

- Mixed on and off states.
- Hue and saturation (`hs_color`).
- Covers in a `set_state` mapping.
- Ordered action lists.

The panel shows saved settings for entities that are not available or not supported. It keeps them until you reset them. If you change the entity, the panel removes its settings. If you change the action to turn off, the panel removes the brightness and the color, and keeps the transition.

## Individual states with set_state

Use `set_state` to give each entity its own settings in one action:

```yaml
action: set_state
entities:
  light.sofa_lamp:
    state: "on"
    brightness: 128
    rgb_color:
      - 255
      - 80
      - 0
    transition: 3
  light.reading_lamp:
    state: "on"
    brightness: 200
    color_temp_kelvin: 2700
  light.hallway:
    state: "off"
    transition: 2
  switch.window_lights:
    state: "on"
  cover.living_room:
    position: 40
  cover.bedroom:
    state: "closed"
```

`set_state` is an Occupied action. Its entity mapping looks like a scene. It sends usual Home Assistant service calls. It does not make a scene, and it does not write to the Home Assistant state registry directly.

`set_state` supports only lights, switches and covers. Put the settings below each entity. Occupied does not accept a top-level `data` mapping that is not empty.

### Light settings

| Field | Value | Used with |
| --- | --- | --- |
| `state` | Necessary. The quoted string `"on"` or `"off"`. | On and off |
| `brightness` | An integer from 1 to 255. 255 is full brightness. | On |
| `rgb_color` | A list of 3 integers from 0 to 255: red, green and blue. | On |
| `hs_color` | A list of 2 numbers: hue from 0 to 360 and saturation from 0 to 100. | On |
| `color_temp_kelvin` | A number from 1 to 100000, in kelvin. The device can have a smaller range. | On |
| `transition` | A number from 0 to 604800, in seconds. The device can have a smaller range. | On and off |

Use only one of `rgb_color`, `hs_color` and `color_temp_kelvin` for a light. `set_state` does not accept `brightness_pct`. Use `brightness`, or use a light service for percentages. Occupied does not accept a brightness of zero. Use `state: "off"`.

An on entry without a brightness does not request a new brightness. When Occupied sets the expected state of a light, it keeps a known brightness if it has one. If not, Home Assistant or the device selects the brightness.

The capabilities of the device still apply. Before it calls the light service, Occupied removes dimming, color and transition parameters that the device does not support. A valid program cannot add capabilities to a device.

### Switch settings

A switch accepts only `state: "on"` or `state: "off"`. Occupied does not accept brightness, color or transition for a switch.

### Cover settings

Each cover accepts one of these fields:

| Field | Value |
| --- | --- |
| `state` | `"open"` or `"closed"`. |
| `position` | An integer from 0 to 100. 0 is fully closed and 100 is fully open. |

Do not use `state` and `position` together. For tilt, stop and other cover operations, use the [cover services](#cover-services).

## Light and switch services

Use a service action when many entities use the same parameters:

```yaml
action: light.turn_on
entities:
  - light.sofa_lamp
  - light.reading_lamp
data:
  brightness_pct: 65
  hs_color:
    - 30
    - 80
  transition: 5
```

| Action | Targets | Permitted `data` |
| --- | --- | --- |
| `light.turn_on` | Lights only | `brightness`, `brightness_pct`, `rgb_color`, `hs_color`, `color_temp_kelvin`, `transition` |
| `light.turn_off` | Lights only | `transition` only |
| `switch.turn_on` | Switches only | None |
| `switch.turn_off` | Switches only | None |

For these services:

- `brightness` accepts numbers from 1 to 255.
- `brightness_pct` accepts numbers from 0.01 to 100.
- Use only one brightness field.
- RGB values accept numbers from 0 to 255.
- The other ranges and the rule of one color setting are the same as in the [light settings](#light-settings).
- The integer rules of `set_state` for brightness and RGB do not apply.

Occupied validates these 4 services with its own rules. It does not accept other light or switch parameters. For example, `light.turn_on` does not accept `effect` and `flash` in this format. To use other parameters, put them in a Home Assistant scene or script.

This action fades a light to off:

```yaml
action: light.turn_off
entities:
  - light.sofa_lamp
data:
  transition: 10
```

`transition` is the fade duration of the device, in seconds. It does not delay the next action in a list.

## Scenes

`scene.turn_on` needs exactly one scene entity. Occupied sends the optional `data` to the service, and Home Assistant validates it:

```yaml
action: scene.turn_on
entities:
  - scene.evening
data:
  transition: 3
```

To activate more than one scene, use separate actions. Occupied does not know the result of a scene. It cannot find the entities that the scene changes, calculate a reverse action, or restore a previous scene.

## Cover services

Use the native cover services to move a cover, set its position or tilt, or stop it:

| Action                          | Parameters                              |
| ------------------------------- | --------------------------------------- |
| `cover.open_cover`              | No data.                                |
| `cover.close_cover`             | No data.                                |
| `cover.stop_cover`              | No data.                                |
| `cover.set_cover_position`      | `data.position`, for example `60`.      |
| `cover.open_cover_tilt`         | No data.                                |
| `cover.close_cover_tilt`        | No data.                                |
| `cover.stop_cover_tilt`         | No data.                                |
| `cover.set_cover_tilt_position` | `data.tilt_position`, for example `25`. |

Positions go from 0, closed, to 100, open. The cover controls in the panel use whole percentages. Occupied validates the service data against the service schema in Home Assistant.

```yaml
- action: cover.set_cover_position
  entities:
    - cover.living_room
  data:
    position: 60
- action: cover.set_cover_tilt_position
  entities:
    - cover.living_room
  data:
    tilt_position: 25
```

The usual cover commands give position and tilt targets to the preview. A stop removes the target, because the final position is not known. When a service call returns, the cover can still move.

## Other entity services

Other `domain.service` actions can call each installed Home Assistant service. The service must have entity targets and data that is compatible with JSON:

```yaml
action: media_player.volume_set
entities:
  - media_player.living_room
data:
  volume_level: 0.25
```

```yaml
action: script.turn_on
entities:
  - script.evening_routine
data:
  variables:
    room: living_room
    brightness: 80
```

The data can contain strings, numbers, booleans, nulls, lists and nested mappings, if the service accepts them. Occupied does not accept numbers that are not finite, or values that are not JSON.

When you save in the panel, Occupied validates the data against the installed service schema. It does not run the action. The YAML parser alone cannot make sure that a service exists or accepts the data. For `homeassistant.turn_on`, `homeassistant.turn_off` and `homeassistant.toggle`, Occupied also checks the native schema of each target domain.

Data that is not valid stops the save, also for a repair of an existing program. If a target domain does not have the service, Occupied shows a warning, because Home Assistant ignores that target.

Services must use this format with entity targets. Occupied does not accept `event.fire`. It does not accept the automation syntax of Home Assistant, for example `target:`, `service:` or `service_data:`. Use the Occupied fields `action`, `entities` and `data`.

The panel has controls for the activity of `remote.turn_on` and `remote.turn_off`. These controls use the same service format. The suggestions are for all selected remotes, and you can type a different activity. An empty activity uses the default activity or the last activity of the integration.

Occupied does not know the result of a generic service. It does not calculate the change to the device, a reverse action, a cleanup or an expected state.

## Combine actions

A list combines different action types at one time:

```yaml
- action: set_state
  entities:
    light.sofa_lamp:
      state: "on"
      brightness: 20
    cover.living_room:
      position: 40
- action: scene.turn_on
  entities:
    - scene.evening
- action: cover.stop_cover
  entities:
    - cover.bedroom
```

All actions in the list use the same start time and run in the sequence of the list. Occupied waits for each usual service call to return. Devices can continue to move or fade after the service returns. An enabled stagger period delays the next action until the period ends.

- If a call fails, the remaining calls in the block do not run. Occupied does not reverse the completed calls, and it does not try the block again.
- A change of permission stops the remaining calls.
- Targets that are disabled or not available follow the skip rules of the runtime.
- Occupied records the result of each call.

### Calls that take a long time

Occupied waits a maximum of 10 seconds for a native service handler. If the time ends, the result is `uncertain`, and Occupied never tries that call again. The handler continues to run. When it ends, the journal or the live preview changes the result to `dispatched` or `failed`. A late success writes the logbook entry with the original call context.

Closed controllers, replaced programs and replaced live preview sessions ignore late results. Occupied never runs a call again, also after a restart. An ordered block stops after an uncertain call. It stays stopped if that call succeeds later.

### Ownership

Each scheduled call takes control of its explicit targets back from earlier manual changes. A new manual change during the call can still cancel the calls that it affects. Scenes and scripts do not give Occupied control of entities that are not in the targets.

### Limits

A block contains 1 to 100 actions. A block can have a maximum of 1000 entity targets in all its actions, after Occupied removes duplicates from each action. A `set_state` mapping can also have a maximum of 1000 entities. The planner can have other limits on the schedule. Nested action lists are not permitted.

## Staggered action

A staggered action changes one light or switch at each tick. The ticks have equal intervals, and the sequence of the entities is random:

```yaml
action: set_state
stagger:
  enabled: true
  period: 90s
entities:
  light.sofa_lamp:
    state: "on"
    brightness: 128
  light.reading_lamp:
    state: "on"
    brightness: 200
  switch.window_lights:
    state: "off"
```

| Field | Default | Value |
| --- | --- | --- |
| `stagger.enabled` | `false` | The boolean `true` or `false`. |
| `stagger.period` | `2m` | A duration with units from `1s` to `30m`, for example `90s`, `2m` or `1m30s`. |

Occupied does not accept numbers without units, or durations with colons such as `00:02:00`. You can keep a period when the stagger is disabled.

These actions support a stagger:

- `turn_on` and `turn_off`.
- `light.turn_on` and `light.turn_off`.
- `switch.turn_on` and `switch.turn_off`.
- `set_state` with only light and switch on and off entries. The mapping can contain on entries and off entries together.

Scenes, covers and other services do not accept an enabled stagger.

### The tick times

For `N` entities and a period `W`, the ticks are `W / N` apart. The first tick is after one interval. The last tick is at the end of the period. For example, 4 targets over `2m` change at +30, +60, +90 and +120 seconds. One target changes at the end of the period.

Each new transition gets a new random sequence. A plan that already has a sequence keeps it in the preview and after a restart.

During a staggered action, **Status** shows **Staggering**. **Status reason** shows the progress, for example `Staggering: 3/7 events`. The counter includes ticks that Occupied skipped. When the stagger ends or stops, the status goes back to normal.

The `transition` of a light is still its fade duration after its tick. Occupied never sends the stagger options as service data.

### Stagger in a list

Put `stagger` on each action, not on an `actions` wrapper:

```yaml
- action: turn_on
  entities:
    - light.sofa_lamp
    - switch.window_lights
  stagger:
    enabled: true
    period: 2m
- action: light.turn_on
  entities:
    - light.reading_lamp
  data:
    brightness_pct: 30
```

Here, the reading lamp call comes after the last tick, 2 minutes after the start of the block. The enabled stagger periods in a block can have a total of 30 minutes or less.

- If the block fails, the future ticks and the subsequent actions do not run.
- A target that is not available or disabled uses its tick. The times of the other ticks do not change.
- Other scheduled events can run between the ticks.
- A newer direct intent for an entity cancels the older ticks of that entity that did not run.

Timing and references from related steps use the original start time of the step. To start a related step after a stagger, add the period to its offset. Ticks after midnight show on their real calendar date.

In a random event, the enabled periods in the start block must have a total that is less than `min_duration`. The periods in the end block need space in the active period. If the times do not fit, Occupied gives a validation or planning error. It does not make the periods shorter.

The preview shows the time and the target of each tick. In a live preview, **Next event** runs one tick immediately. Usual calls at the same time come after it, in the sequence of the list. The normal schedule uses the planned tick times. The handover has its own timing rules. It can replace typed light calls while it changes the lights to their expected state.

### Edit the stagger in the panel

1. In a light or switch action, open **Advanced settings**.
2. Enable **Staggered action**.
3. Set the **Time window**. The default is `2m`.
4. Apply the dialog. This changes the form.
5. Save the step or the random event.

**Cancel** does not change the form. Random events have separate controls for the start action and the end action. A single valid Custom YAML action can use these controls. A block with more than one action keeps the stagger settings in its YAML.

## Custom YAML action editor

In the panel, you set brightness, RGB color, color temperature and transition in the **⋯** menu of each light.

Select **Custom YAML** in the action editor of a step or a random event to:

- Turn some entities on and other entities off in one action.
- Use hue and saturation (`hs_color`).
- Run an ordered list of actions.

Type one action mapping:

```yaml
action: turn_on
entities:
  - light.living_room
  - switch.window_lights
```

Or type an ordered list of action mappings:

```yaml
- action: light.turn_on
  entities:
    - light.living_room
  data:
    brightness_pct: 50
    transition: 3
- action: scene.turn_on
  entities:
    - scene.evening
```

The editor accepts only the action. Do not add an `actions:` wrapper, `steps:`, timing fields or a full program. You set the timing, the weekdays and the enabled state outside the action editor. When it can, the editor makes YAML from the current simple controls.

### Change between Custom YAML and the simple controls

Custom text that is not valid stays in the editor so that you can correct it. It cannot replace the last valid program. If you edit the name or the timing, the full action block does not change.

If you change to the simple controls, a single action that the controls can show keeps all its settings. This includes light and switch `set_state` mappings with the same state and with brightness, RGB color, color temperature and transition. If you change back to YAML, the YAML includes the edits that you made with the controls.

The simple controls cannot show mixed states, `hs_color` or blocks with more than one action. For these, the panel asks you to confirm the replacement before it changes to the simple controls. The panel keeps the replaced text while the editor is open.

In a managed file, edits make a draft that you export. Occupied does not write to the managed file. Put the exported program in the file and reload it. If you move the program to the storage of the panel, Occupied copies the supported action settings.

## A full program

In a program file, custom blocks go below `actions`. This also applies to a block with one action. A simple step can use the fields `action`, `entities`, `data` and `stagger` in its place. Use one form for each step or phase. Do not use the two forms together.

```yaml
schema_version: 1
name: House
steps:
  sunset_lights:
    timing:
      relative_to:
        sun: sunset
    actions:
      - action: set_state
        entities:
          light.sofa_lamp:
            state: "on"
            brightness: 20
          cover.living_room:
            position: 40
      - action: scene.turn_on
        entities:
          - scene.evening
random:
  evening_activity:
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
      max: 4
    "on":
      actions:
        - action: light.turn_on
          entities:
            - light.reading_lamp
          data:
            brightness_pct: 60
        - action: switch.turn_on
          entities:
            - switch.window_lights
    "off":
      actions:
        - action: turn_off
          entities:
            - light.reading_lamp
            - switch.window_lights
```

For another full program, read [custom.yaml](https://github.com/etnoy/occupied/blob/main/examples/custom.yaml).
