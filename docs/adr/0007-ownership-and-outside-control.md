# 7. Ownership and outside control

- Status: Accepted
- Date: 2026-12-10

## Context

People and other automations change the same devices that Occupied drives.

## Decision

Occupied owns a target only while its observed state matches what Occupied asked for, or is moving toward it. An outside change releases the target until a new scheduled intent takes it again.

The details, by the code they apply to:

### `custom_components/occupied/actions.py`

- `observe`: Observe attributes relevant to ownership, rather than volatile telemetry.
- `light_observation`: HA includes null attributes when a light is off or its active color mode does not supply them. Preserve unknown values rather than converting None.

### `custom_components/occupied/device_motion.py`

- Module: Bounded recognition of device reports progressing toward a dispatched target.
- `motion_for`: Unknown brightness cannot establish a safe direction of travel.
- `progresses`: Also reject off for persisted motions created before turn_on excluded it.
- `progresses`: HA derives color attributes from each other; compare the requested mode.
- `progresses`: Keep the furthest progress, so repeated rounding jitter cannot accumulate into a reversal that masks outside control.

### `custom_components/occupied/engine_daily.py`

- `DailyEngine.async_prepare`: Devices can still be loading; missing state is not manual control.
- `DailyEngine._forget_owned`: Internal cancellation only: never hold a fade or stop a device.
- `DailyEngine._state_changed`: Availability changes do not establish an outside actor's intent. Drop ownership without holding a transition or suppressing future steps.
- `DailyEngine._execute_custom_group`: A new scheduled intent takes control again; retries and handover keep respecting outside changes made after that intent began.
- `DailyEngine._cancel_native_fades`: Hold only the controller's still-owned transition at its observed level.

### `custom_components/occupied/light_tolerances.py`

- Module: Device reporting tolerances shared by target matching and native motion.

## Consequences

Observation compares only attributes that can show ownership, with the tolerances devices report in.
