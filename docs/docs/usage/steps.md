---
title: Steps
description: Create a step that runs an action at a fixed time, at a random time in a window, or relative to a different event.
---

# Steps

A step runs one action at one time each day. For example: "turn on the kitchen lights at sunset". The time can be fixed, or Occupied can select a random time in a window that you set.

## Create a step

1. Open the Occupied panel with **Configure** on the integration.
2. In the **Activity** tab, select **Create your first step**. If the controller already has steps, select **Create step**.
3. Give the step a name. The name is optional.
4. Set the timing. Read [Set the timing](#set-the-timing).
5. Select an action, for example **Turn on lights/switches**.
6. Select the entities for the action.
7. Select **Save step**.

You can add more steps. Each step can use a time of day, or a time relative to sunrise, sunset or another step.

![The step editor with a random dinner time and two kitchen lights](../../../media/screenshots/create-step.png)

_The dinner lights come on at a different time each evening, in a window of 30 minutes._

## Set the timing

### Time of day

Select **Time of day** to run the step at a clock time, for example 08:00.

To use a random time, add an end of window. For example, a window from 07:30 to 08:30 makes Occupied select one random time between 07:30 and 08:30 each day. The end of the window is not an "off" action. The step runs one time in the window.

If the end is earlier than the start, the window continues into the next day. For example, a window from 23:30 to 00:30 crosses midnight.

### Relative to

Select **Relative to** to run the step at a time that comes from a different event. You can use these events:

- A solar event: sunrise, sunset, dawn, dusk, noon or midnight.
- A different step. The step runs relative to the time that Occupied selected for that step.
- A date and time helper, a timestamp sensor, or a calendar in Home Assistant.

Set a **Start offset** to move the time. For example, `-30m` with sunset runs the step 30 minutes before sunset. To use a random time, also set an **End offset**. With the start offset `20m` and the end offset `40m`, the step runs at a random time between 20 and 40 minutes after the event.

Write offsets with units: `h` for hours, `m` for minutes and `s` for seconds. For example: `1h30m`, `-90m` or `45s`.

If the event does not occur on a day, the step does not run that day. For example, in the far north, the sun does not set on some summer days. Steps that are relative to that step also do not run.

### Select the days

Open **Advanced settings** and select the days on which the step runs. The default is each day.

## Set the action

The action tells Occupied what to do with the entities. The panel gives these actions:

- Turn lights and switches on or off.
- Activate a scene in Home Assistant.
- Move covers, or set their position or tilt.
- Set the activity of a remote, for example a Harmony hub.
- Run a different service in Home Assistant, with **Custom YAML**.

### Light settings

Select the **⋯** menu next to a light to add one of these settings:

- Brightness.
- Color.
- Color temperature.
- Transition, in seconds.

Each light has its own settings. To remove a setting, select its **×**. Occupied then does not change that value when it turns the light on or off.

To turn some lights on and other lights off in one action, use **Custom YAML**. Also use **Custom YAML** for a list of actions that run in sequence. Read [Custom YAML action editor](../yaml/actions.md#custom-yaml-action-editor).

## Limit when a step can run

You can combine a solar event and a clock time in one step. Use these settings:

- **No later than** sets the latest time for the step. For example, turn on the lights 90 minutes before sunset, but no later than 18:00. In the winter, the lights then do not come on in the early afternoon.
- **Only run before** lets the step run only if its time is before a limit. If the time is equal to the limit or later, the step does not run that day. For example, turn on the lights at 05:30 only if 05:30 is before sunrise plus 90 minutes. In the summer, the step does not run when it is already light outside.

If you use the two settings together, Occupied applies **No later than** first. For the YAML format, read [Step timing limits](../yaml/steps.md#step-timing-limits).

## Turn on lights one at a time

With **Staggered action**, Occupied turns the lights on or off one at a time, in a random sequence. A real person also turns on the lights one room at a time.

1. Open **Advanced settings** in a step that turns lights or switches on or off.
2. Enable **Staggered action**.
3. Set the **Time window**. The default is `2m`.

Occupied divides the time window equally between the entities. With 4 entities and a time window of 2 minutes, one entity changes each 30 seconds. The sequence is different each day.

![The advanced step settings with a staggered action over a time window of 2 minutes](../../../media/screenshots/staggered-lights.png)

_The lights come on over 2 minutes, in a different sequence each day._

For more data, read [Staggered action](../yaml/actions.md#staggered-action) in the YAML reference, and the [example with a staggered action](https://github.com/etnoy/occupied/blob/main/examples/stagger.yaml).
