---
title: Run condition
description: Let Occupied run only when an entity matches, for example when the alarm is armed, and set the expected state when it starts.
---

# Run condition

Usually, you want Occupied to run only when nobody is at home. A run condition lets Occupied run only when an entity has a state that you select. For example: "run only when the alarm is armed", or "run only when the away mode helper is on".

## Add a run condition

1. Open the **Settings** tab.
2. Go to **Run condition**.
3. Enable **Run only when an entity matches**.
4. Select the entity.
5. Select the states that let Occupied run. For an alarm, select `armed_away`, or `armed_away` and `armed_night`.
6. Save the changes.

When the entity stops matching, Occupied stops all actions. For example, this occurs when you come home and disarm the alarm. Occupied does not change the devices. The lights stay as they are.

If the entity is `unknown` or `unavailable`, Occupied does not run.

## Set the expected state when the condition starts

Without more settings, Occupied runs only the actions that come after the start. If you leave home at 20:00, the lights that the schedule turned on at 18:00 can stay off until the next action.

Enable **Enforce expected state on start** to correct this. When the run condition starts to match, Occupied sets the devices to the state that the schedule expects at that time.

**Delay before enforcing state** gives you time to leave the house before the devices change. The default is `30s`. You can set a value from `0s` to `1h`.

![A run condition on away mode, with the expected state set after 30 seconds and extra devices to turn off](../../../media/screenshots/run-condition.png)

_When away mode turns on, Occupied sets the expected state after 30 seconds and turns off the bathroom light and the coffee machine._

### What Occupied can set

Occupied sets only the targets that have a known result. These are:

- Lights, switches, covers and remotes. This includes the activity of a Harmony remote, also if the remote is already on.
- Known settings for fans, humidifiers, media players, climate devices, water heaters, locks, valves, vacuum cleaners, lawn mowers, selectors and value helpers.
- `homeassistant.turn_on` and `homeassistant.turn_off`, for devices with a known power state.

Occupied does not change a device that is already in the correct state.

Occupied does not set the result of these actions, because their result is not known:

- Toggles.
- Relative changes, for example "increase the brightness".
- Button presses on a remote.
- Scenes and scripts.
- Other actions with a result that is not known.

If an action with an unknown result targets a device, Occupied forgets the expected state of that device from earlier actions. Occupied does not guess the result, and it does not run old commands again.

### The Enforce expected state button

Each controller has an **Enforce expected state** button in Home Assistant. Press it if you changed some lights by mistake and you want Occupied to correct them. The button uses the same rules as the run condition.

## Turn off extra entities

Use **Extra entities to turn off** for lights and switches that Occupied does not control in a step or random event. For example, the light in a bathroom without windows. You do not want to schedule it, but you want it off when you are away.

Occupied turns off these entities at two times:

- When it sets the expected state at the start, after the delay.
- When you press **Enforce expected state**.

The list accepts only lights and switches. An entity in the list must not also be in a step or a random event. If it is, the panel shows the conflict in orange.

Occupied does not keep these entities off. If you turn one on by hand, it stays on until the next start or the next time you press the button.

For the YAML format, read [Run condition](../yaml/run-condition.md) in the YAML reference.
