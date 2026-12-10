# 8. Known state: enforcement, handover, covers and lighting

- Status: Accepted
- Date: 2026-12-10

## Context

Starting late, restarting or pressing the enforce button means working out what devices should look like now.

## Decision

Only states with a known result are restored. Toggles, scripts, relative calls and cover movement are never replayed, and unknown values stay unknown.

The details, by the code they apply to:

### `custom_components/occupied/device_states.py`

- Module: Restore explicit device states, never replay commands with unknown effects.
- Module: Services whose result is a persistent, directly observable state.
- `state_effects`: Return known postconditions, or None for opaque/relative/one-shot calls.
- `project_devices`: New intent replaces calls touching the same property. An off action ends the previous powered session, including its activity/settings.
- `project_devices`: Preserve independent fields from multi-property setters.

### `custom_components/occupied/reconciliation.py`

- Module: Known desired states at an instant, without replaying historical actions.
- `expected_actions`: Return direct target calls only for explicitly known, supported intent.

### `custom_components/occupied/covers.py`

- Module: Project authored cover targets without inventing travel or stopped positions.
- `cover_target`: Stop invalidates its axis; opaque calls invalidate both explicit axes.
- `project_covers`: Project known axes for preview and explicit startup enforcement.

### `custom_components/occupied/lighting.py`

- Module: Project only known typed light intents; no invented initial state.
- `project_lighting`: Opaque calls can invalidate an earlier known intent on their explicit targets.

### `custom_components/occupied/handover.py`

- Module: Pure bounded fade/step/stagger construction from observed lighting.
- `calls_for_target`: Stable staggering avoids a whole-house simultaneous on/off edge.
- `calls_for_target`: Delegate unspecified brightness to HA/the device instead of inventing it.

### `custom_components/occupied/button.py`

- Module: Explicit reconciliation of the controller's current expected device states.

### `custom_components/occupied/engine_daily.py`

- `DailyEngine.async_enforce_state_now`: Repair drift immediately, reclaiming yielded targets for this activation.
- `DailyEngine.async_enforce_state_now`: Replace delayed activation, handover, and retries with current-time intent.
- `DailyEngine._queue_plans`: Covers use future-only activation, including position/tilt targets. Light handover never reconciles past cover calls.
- `DailyEngine._enforce_expected_state.reconcile`: A preceding service handler can advance time past a newer intent.
- `DailyEngine._rearm_rescheduled_states`: Explicit edits can schedule a new future application of a known state.
- `DailyEngine._rearm_rescheduled_states`: Never replay scripts, toggles, covers, or a state action that belongs to an ordered block containing opaque service calls.

## Consequences

A new action type is opaque until its postcondition is known.
