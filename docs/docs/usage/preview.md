---
title: Preview
description: See the planned actions for each day on a timeline, and walk through the schedule on real devices.
---

# Preview

Open the **Preview** tab to see what Occupied will do on a day. Go to the previous day or the next day to see how the random times change.

## The timeline

The timeline shows a bar for each entity:

- A bar shows when a light, a switch, a remote or a different device is on. This includes `homeassistant.turn_on` and `homeassistant.turn_off`.
- For a cover, the bar shows the planned position and tilt.
- A diamond shows an action that does not have a clear on or off result. For example, a scene, a script, or a service call without an entity. Put the pointer on a diamond to see the services, the targets and the data.

![A timeline for one day, with the planned lights and random activity for each device](../../../media/screenshots/timeline.png)

_Yellow shows when each device is on. The pattern is different each day._

The preview uses the same random values as the controller. What you see in the preview is what the controller will do, unless you change the program or a time source changes.

## Live preview

A live preview runs the schedule on your real devices, one event at a time. Use it to make sure that each action does what you expect.

1. In the **Preview** tab, select **Start live preview**.
2. Select **Next event** to run the next action.
3. Look at the devices.
4. Do steps 2 and 3 again for each event that you want to examine.

Devices change only when you select **Next event**. When the live preview starts, Occupied pauses the controller, and the normal schedule does not run. When the live preview stops, the controller goes back to its previous state.

![A live preview that is ready for the next event. It shows an action that ran and the lunch break as the next event](../../../media/screenshots/live-preview.png)

_Go through the schedule one event at a time and see which action runs next._
