---
title: Requirements
description: The Home Assistant versions that Occupied supports.
---

# Requirements

Occupied supports the last 18 monthly releases of Home Assistant. At this time, these are the releases from 2025.5 to 2026.10.

Earlier releases can possibly work, but we do not test them.

## How we test the supported releases

The continuous integration (CI) runs the Python tests on each supported monthly release. It runs the full browser tests on these releases:

- The oldest supported release.
- Each sixth release after the oldest release.
- The newest release.

[Compatibility test environments](../reference/compatibility.md) tells how the CI keeps the test dependencies of old releases safe.
