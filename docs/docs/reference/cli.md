---
title: CLI
description: The occupied command line tool validates, exports and previews programs, and changes IDs.
---

# CLI

The `occupied` command line tool works without Home Assistant. Use it to validate, export and preview a program, and to change the ID of a step or a random event.

```sh
occupied validate examples/house.yaml --date 2026-10-13 --days 7 --timezone Europe/Stockholm --latitude 59.3 --longitude 18.1
occupied preview examples/house.yaml --date 2026-10-13 --seed preview --timezone Europe/Stockholm --latitude 59.3 --longitude 18.1
occupied export examples/house.yaml
occupied rename-id examples/house.yaml step wake_up morning
```

## Commands

| Command | What it does |
| --- | --- |
| `validate FILE` | Validates the program. With `--date`, it also makes sure that the random values fit on those dates. |
| `preview FILE` | Writes the planned events for one or more dates, in UTC and local time, with explanations. |
| `export FILE` | Writes the program in its normalized form. Read [Export](../yaml/index.md#export). |
| `rename-id FILE KIND OLD NEW` | Writes the program with a new ID and all typed references to it. `KIND` is `step` or `random`. |
| `reload` | Tells Home Assistant to reload a managed file through its API. |

The CLI does not call devices. `rename-id` and `export` do not change the file. They write the result to the standard output, or to the file in `--output`.

### validate

| Option   | Value                                                     |
| -------- | --------------------------------------------------------- |
| `--date` | An ISO date, or `today` in the time zone of `--timezone`. |
| `--days` | The number of days to check. The default is 1.            |
| `--seed` | The seed of the random values. The default is `0`.        |
| `--json` | Writes the result as JSON.                                |

### preview

| Option | Value |
| --- | --- |
| `--date` | Necessary. An ISO date, or `today`. |
| `--days` | The number of days. The default is 1. |
| `--seed` | Necessary. The seed of the random values. |
| `--at` | An ISO time with a time zone. The preview also shows the expected light states at this time. |
| `--handover-at` | An ISO time with a time zone. The preview also shows the handover end points. |
| `--output` | Writes the result to this file. |

### reload

| Option | Value |
| --- | --- |
| `--url` | Necessary. The origin of Home Assistant, for example `https://ha.example`. |
| `--entry-id` | Necessary. The config entry ID of the controller. |
| `--token-file` | Necessary. A file that contains a long-lived access token. |

## Context options

A program does not contain the time zone or the location. In Home Assistant, Occupied gets them from Home Assistant. With the CLI, give them as options:

- `--timezone`
- `--latitude`
- `--longitude`
- `--elevation`

A preview with a date needs the time zone. Solar steps also need the location.

The default elevation is 0.

Validation without a date checks the format and the references. Validation with a date also checks that the random values fit. The service schemas and the current values of time sources need Home Assistant.

## Exit status

| Status | Meaning |
| --- | --- |
| `0` | Success. |
| `1` | A usage error, a missing or invalid preview context, a file error, or a transport error. |
| `2` | The program is not valid, or the plan is not possible. For `reload`, a managed file that does not validate also gives `2`. |
