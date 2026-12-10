# Occupied

<img src="https://raw.githubusercontent.com/etnoy/occupied/main/media/occupied.svg" alt="Logo, a smiling occupied toilet sign" height="200">

Burglars look for living spaces that look like nobody's home: make sure yours looks occupied!

Occupied is an occupancy simulator for Home Assistant that lets you create schedules for lights, covers, and other entities. But remember the scene in *Home Alone* where Harry knows exactly when the house lights will come on?

![Harry and Marv predicting the automated timers](https://raw.githubusercontent.com/etnoy/occupied/main/media/homealone.webp)

Your timers shouldn't be that predictable. Therefore, Occupied has built in support for randomness to make your home look lived in and avoid the water bandits. Occupied also has an easy-to-use GUI, which makes it much easier to set up than traditional automations.

Occupied is the spiritual successor of [Occusim](https://github.com/acockburn/occusim) which is no longer maintained.

Installation, setup and everything else are on the [documentation site](https://occupied-docs.jogenfors.workers.dev/).

# Use cases

* Make your home look occupied while you are away by turning lights on and off at varied times, activating scenes, or opening and closing covers.
* Schedule everyday lighting around sunrise, sunset, or bedtime, with randomized windows instead of the same exact times each day.
* Run a schedule only when your alarm is armed. You can also save power by having Occupied turn off extra lights or switches, such as those in a windowless bathroom.

# Features

## Steps at a different time every day

A step runs an action at a time of day, or relative to sunrise, sunset or another step. Give it a window, say 17:30 to 18:00 or 20 to 40 minutes after sunset, and Occupied picks a new time in that window each day. Limits like "90 minutes before sunset, but no later than 18:00" keep sun-controlled lights sensible all year.

<img src="https://raw.githubusercontent.com/etnoy/occupied/main/media/screenshots/create-step.png" alt="Step editor with a randomized dinner time and two kitchen lights" width="765">

*Dinner lights come on at a different time each evening, within a 30-minute window.*

## Random events

A random event turns a light on and off a few times in an active period, such as two to four short kitchen visits between 20:00 and 22:30. Set the minimum count to zero and some evenings have no visits at all.

<img src="https://raw.githubusercontent.com/etnoy/occupied/main/media/screenshots/random-event.png" alt="Random event editor with two to four kitchen visits between 20:00 and 22:30, each lasting 5–15 minutes" width="765">

## See the schedule before it runs

The preview draws each day's plan on a timeline, so you can step back and forth through the days and see how the randomness plays out. A live preview runs the schedule on your real devices, one event at a time.

<img src="https://raw.githubusercontent.com/etnoy/occupied/main/media/screenshots/timeline.png" alt="Daily timeline showing scheduled lighting and random activity across household lights and switches" width="896">

## Only when nobody is home

A run condition lets Occupied run only when, for example, the alarm is armed or an away mode helper is on. When you leave, Occupied can put the house into the state the schedule expects after a short delay, and turn off the lights you forgot.

<img src="https://raw.githubusercontent.com/etnoy/occupied/main/media/screenshots/run-condition.png" alt="Away mode run condition with state enforcement, a 30-second delay, and extra devices to turn off" width="896">

## Factorio-style lights

In Factorio, a group of lights don't turn on at once when the sun sets, but they have a tiny delay each, creating a beautiful staggered look. Enable **Staggered action** and Occupied changes the lights one at a time, in a different order each day.

## YAML when you want it

Everything in the panel is also a YAML program. Edit it in the panel, keep it in a managed file under version control, or check it with the standalone `occupied` CLI. See the [YAML reference](https://occupied-docs.jogenfors.workers.dev/yaml) and the [example programs](examples/house.yaml).

# Requirements

Occupied supports the last 18 monthly Home Assistant releases, currently 2025.5 to 2026.10. See [Requirements](https://occupied-docs.jogenfors.workers.dev/install/requirements).

# Installation

Install Occupied through HACS as a custom repository (`https://github.com/etnoy/occupied`, category **Integration**), or by hand from the [releases](https://github.com/etnoy/occupied/releases). The [installation guide](https://occupied-docs.jogenfors.workers.dev/install/installation) has the steps.

# Development

Pull request titles must follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). The [development guide](https://occupied-docs.jogenfors.workers.dev/development) shows how to set up the environment and run the tests.
