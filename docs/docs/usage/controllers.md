---
title: Controllers
description: Enable a controller, read its status, and use more than one controller.
---

# Controllers

A controller is one Occupied program: its steps, its random events and its settings. Each controller is a device in Home Assistant with its own entities.

## Enable the controller

When the schedule is ready, turn on the **Enable** switch of the controller in Home Assistant.

Look at these sensors to make sure that the controller runs:

- **Status** changes to **Active** when Occupied starts to control the devices.
- **Next event** shows the time of the next action.
- **Status reason** tells why the controller does not run. For example, if **Status** shows **Waiting**, the controller possibly waits for its run condition.

**Status** can show these values:

| Value | Meaning |
| --- | --- |
| Active | The controller runs the schedule. |
| Waiting | The controller is enabled, but it cannot run at this time. **Status reason** gives the cause. |
| Paused | The controller is enabled, but it does not run. An `occupied.pause` action or a live preview paused it. |
| Transitioning | The controller changes the lights slowly to their expected state. |
| Staggering | The controller runs a staggered action. **Status reason** shows the progress, for example `Staggering: 3/7 events`. |
| Disabled | The **Enable** switch is off. |
| Error | The controller cannot load its program. |

## Control the controller from automations

Occupied adds these actions to Home Assistant. Each action needs the controller as a field.

| Action | What it does |
| --- | --- |
| `occupied.start` | Lets the controller control its entities when the conditions are correct. |
| `occupied.stop` | Stops the control of the entities. |
| `occupied.pause` | Pauses the control, but keeps the controller enabled. |
| `occupied.resume` | Starts the control again when the conditions are correct. |
| `occupied.reload` | Validates the managed file and loads it again. If the file is not valid, the controller keeps the last valid program. |

## Use more than one controller

You can have more than one controller. Each controller has its own schedule and its own run condition. For example:

- One controller makes the home look occupied when you are away. It has random lights and the run condition "the alarm is armed".
- A second controller runs all the time and controls the daily lights. It turns on the window lights at sunset and turns them off at sunrise.

To add a controller:

1. Go to **Settings → Devices & services → Add integration**.
2. Select **Occupied**.
3. Give the controller a name that is different from the names of the other controllers.

In the Occupied panel, you can select the controller that you want to edit. Each controller has its own **Enable** switch.

If two controllers control the same device, their actions can interfere. The panel shows a warning when controllers share devices.
