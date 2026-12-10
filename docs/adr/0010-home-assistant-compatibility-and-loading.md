# 10. Home Assistant compatibility and loading

- Status: Accepted
- Date: 2026-12-10

## Context

The integration supports a window of Home Assistant releases, and the planner and CLI also run without Home Assistant installed.

## Decision

The package imports Home Assistant only inside functions. Differences between releases are handled by feature detection. An adapter that can go once the floor moves carries a `remove_when_floor:` marker, which `scripts/ha_matrix.py` reads.

The details, by the code they apply to:

### `custom_components/occupied/__init__.py`

- Module: HA lifecycle; HA imports are deferred so the planner/CLI can run without HA.
- Module: Build Pydantic models in HA's import executor: first use scans plugin metadata on disk.
- `_config_schema`: Optional unattended bootstrap; retain pure CLI imports without HA dependencies.

### `custom_components/occupied/compat.py`

- Module: Small, feature-detected adapters for APIs inside the supported HA window.
- `controller_device`: Find this entry's controller without invoking deprecated registry methods.
- `controller_device`: The fallback goes when the floor reaches 2026.8.0. The marker stays in the code because the matrix tooling reads it.

### `custom_components/occupied/sensor.py`

- `OccupiedStatusReasonSensor.native_value`: HA limits state strings to 255 characters; Status retains the full reason attribute.

## Consequences

Moving the floor is the time to delete adapters.
