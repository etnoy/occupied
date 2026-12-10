# 5. Permission, run condition and the controller lifecycle

- Status: Accepted
- Date: 2026-12-10

## Context

A controller acts only when it is enabled, started, not paused and its run condition holds.

## Decision

Permission is stored apart from the run condition. Work is serialized under the controller lock and invalidated as soon as a gate closes, without waiting for the lock. Nothing is dispatched before Home Assistant has started.

The details, by the code they apply to:

### `custom_components/occupied/activation.py`

- Module: Native HA state predicates, with unresolved dependencies failing closed.
- `validate_conditions`: Limit native condition syntax to state predicates and Boolean composition.
- `ActivationGate`: Compile HA predicates once and check dependencies before Boolean evaluation.
- `ActivationGate.async_prepare`: Build the checks through HA's own condition implementation.
- `ActivationGate.evaluate`: Missing dependencies also block a negated condition.

### `custom_components/occupied/engine.py`

- Module: HA-owned timers for milestone one's deterministic activation-session proof.
- `OccupiedEngine`: Keep permission separate from the gate and serialize all device dispatch.
- `OccupiedEngine.async_prepare`: Restore permission; do not execute anything before HA finishes startup.
- `OccupiedEngine.async_start`: Subscribe independently of any browser or panel connection.
- `OccupiedEngine._shutdown`: HA removes a one-time listener before calling it. Clear its handle synchronously, before shutdown or an entry unload can close us.
- `OccupiedEngine._async_shutdown`: Device services may already be unavailable at shutdown, so shutdown closes without cleanup. Entry unload does explicit cleanup.
- `ScheduledEvent`: Absolute UTC event; insertion order breaks same-time ties.
- `OccupiedEngine._invalidate`: Invalidate queued/running generations immediately, before awaiting the lock.
- `OccupiedEngine._end_remote`: Explicit owned cleanup is allowed after the activation gate closes.
- `OccupiedEngine.snapshot`: Compact authenticated panel status; the panel is never the caller.

### `custom_components/occupied/config_flow.py`

- `OccupiedConfigFlow.async_step_proof`: Keep the original caller-proof configuration available for development.

### `custom_components/occupied/engine_daily.py`

- Module: Durable UTC daily dispatch, projected handover, and explicit owned lifecycles.
- `DailyEngine`: Serialize scheduling and journal writes; invalidate work when the gate closes.
- `DailyEngine.async_prepare`: Removing simulation must never turn an enabled rehearsal into a live run.
- `DailyEngine._shutdown`: The one-time listener has already been removed by HA.
- `DailyEngine._async_time_sources_changed`: An enabled controller may be recovering from a planning error, or waiting on startup, pause or its run condition. Reevaluate those gates before compiling and rebuild the queue on recovery.
- `DailyEngine._async_time_sources_changed`: A failed rebuild can leave only part of the cache populated. Returning a source to its previous good value must still trigger recovery, rather than matching that obsolete context.
- `DailyEngine._state_changed`: Daily and live-preview run conditions are state predicates. GPS and other attribute updates cannot change their result.
- `DailyEngine._schedule_planning_retry`: Reevaluate failed planning at the next local date while permission remains open.

### `custom_components/occupied/__init__.py`

- `resolve_engine`: Reject ambiguous, missing, unloaded, and foreign integration entries.
- `async_setup`: Register services once; they resolve the currently loaded entry at call time.
- `async_setup_entry`: Initialize entities, a bundled panel, then HA state listeners and timers.
- `async_setup_entry`: Keep an invalid initial entry loadable, with an error status and Repairs.
- `async_unload_entry`: Invalidate pending work first, then end an owned activity and remove resources.
- `async_remove_entry`: Remove this entry's private stores after HA unloads it; retain managed YAML.

### `custom_components/occupied/switch.py`

- Module: Persistent controller controls, independent of whether the activation gate passes.

## Consequences

Every new path that can dispatch has to check the gates again after it awaits.
