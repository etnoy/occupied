# 3. Planning is pure and deterministic

- Status: Accepted
- Date: 2026-12-10

## Context

The planner runs in Home Assistant, in the editor preview and in the offline CLI, and all three have to give the same plan.

## Decision

Planning reads no Home Assistant state and calls no devices. Anything it needs from Home Assistant is copied into a snapshot first. A date means a local calendar date, so days can be 23 or 25 hours long and solar events follow the local date.

The details, by the code they apply to:

### `custom_components/occupied/planner.py`

- Module: Pure deterministic step planning; no HA reads or device calls.
- `apply_step_limits`: Clamp one sample, then filter it, before publishing any anchor or action.
- `preview_calendar_dates`: Assemble actual local days from all bounded contributing source dates.

### `custom_components/occupied/time_sources.py`

- Module: Copy Home Assistant's known times for the pure planner and editor.
- `time_source_snapshot`: Read on HA's event loop, never from the planner's executor thread.
- `time_source_snapshot`: HA datetime helpers store local time without a timezone.
- `time_source_options`: Discover entities; solar semantics stay date-aware rather than next-only.

### `custom_components/occupied/time_utils.py`

- Module: Timezone, solar, and known HA times for a local calendar date.
- `resolve_local`: First occurrence of a repeated time; first valid instant following a gap.
- `resolve_local`: Minute-sized search also covers historical timezone jumps of a whole day; refine to the exact second where civil time resumes.
- `SimulationDay.sun_bounds`: Astral's calculation date follows longitude rather than civil zone offsets. Date-line zones can be a full day ahead of solar longitude.
- `SimulationDay.entity_bounds`: Calendar attributes can be local datetimes; timestamp sensors must include a timezone, as required by Home Assistant.

### `custom_components/occupied/anchor_latches.py`

- Module: Keep reached HA time anchors while their source dates remain in the runtime window.
- `AnchorLatches`: Remember candidates before their instant; only reached values become latches.
- `AnchorLatches.apply`: Promote retained candidates even when the first refresh after their instant is on a later date (including after a restart).

### `custom_components/occupied/runtime_planning.py`

- Module: Bound live planning for overnight and relative steps.
- `runtime_dates`: A recurring end may roll to the next local date for an overnight window.

### `custom_components/occupied/engine_daily.py`

- `DailyEngine._projection_plan`: Enforcement carries explicit intent over midnight, using local calendar boundaries so the preceding day can be 23 or 25 hours long.
- `DailyEngine.preview_inputs`: Capture without changing latches, cached plans, timers, or the journal.

### `custom_components/occupied/preview.py`

- Module: Canonical backend draft operations shared with the offline CLI/model.
- `PreviewInputs`: A read-only snapshot, captured under the controller lock before planning.
- `planning_identity`: Only sources used by this draft participate in planning freshness checks.

## Consequences

New planner inputs go into the snapshot, not into a lookup from inside the planner.
