---
title: Random events
description: Turn a light on and off at random times during an active period.
---

# Random events

A random event turns entities on, and then off again, at random times in an active period. For example: "turn the kitchen light on 2 to 4 times between 18:00 and 22:30, for 5 to 15 minutes each time".

A step runs one action. A random event runs two actions for each occurrence: one at the start and one at the end.

## Create a random event

1. In the **Activity** tab, select **Create your first random event**. If the controller already has random events, select **Create random event**.
2. Set the start and the end of the **Active period**, for example 18:00 to 23:00.
3. Set the **Events per active period**. To use a random number, select **Add maximum events** and set a maximum.
4. Set the **Minimum duration** and the **Maximum duration** of each occurrence, for example 5 minutes and 15 minutes.
5. Select the action and the entities for the start of each occurrence.
6. Select the action and the entities for the end of each occurrence. **Use the same entities** copies the entities from the start action.
7. Select **Save random event**.

![The random event editor with 2 to 4 kitchen visits between 20:00 and 22:30, of 5 to 15 minutes each](../../../media/screenshots/random-event.png)

_Short visits to the kitchen add activity between the steps. Each visit turns on the light, and then turns it off again._

## The active period

The start of the active period can be a time of day. It can also be relative to a step, a solar event, a time source in Home Assistant, or the end of a different random event. The end can be a time of day, or a duration after the start.

The start and the end can also be random. For example, the active period can start between 18:00 and 18:30 and continue for 1 to 2 hours.

## The number of occurrences

Set the minimum to 0 if the event must not occur each day. For example, with a minimum of 0 and a maximum of 1, the event occurs on approximately half of the days.

The duration has priority over the number of occurrences. Occupied never makes an occurrence shorter than the minimum duration. If the active period is shorter than the minimum duration, no occurrences run that day, and Occupied shows a warning.

Two occurrences can overlap. When they overlap, the end action of one occurrence can turn off the light while a different occurrence is active.

For the YAML format and all the rules, read [Random events](../yaml/random-events.md) in the YAML reference.
