# 15. Testing against Home Assistant

- Status: Accepted
- Date: 2026-12-10

## Context

Tests run against real Home Assistant on every supported release, and the browser tests against the built release.

## Decision

Only physical device integrations are mocked. Workarounds for older releases stay narrow, so a real failure still reaches the assertion.

The details, by the code they apply to:

### `tests/browser/serve.py`

- Module: Serve the release ZIP in an isolated Home Assistant instance for browser tests.
- Module: Prefer the extracted release over the editable checkout's namespace package.
- Module: Skip HA's location/analytics/integration recommendations, which otherwise add unrelated internet services. The test creates its owner through HA onboarding.
- Module: Use HA's complete runtime: its frontend imports optional integrations that the unit-test lock intentionally does not install. Pin the multi-architecture image.
- Module: Seed/read recovery storage through this disposable container, not host permissions.
- `stop`: Let Playwright's shutdown signal run the container cleanup below.

### `tests/core/test_deployment_http_warning.py`

- `test_reload_warns_for_public_http_without_exposing_tokens`: Classify literal addresses and localhost without resolving user-supplied names.

### `tests/core/test_ha_matrix.py`

- `matrix_repo`: Fixed synthetic history keeps drift/rollover cases independent of live pins.
- `test_browser_matrix_samples_six_month_intervals_and_both_boundaries`: Selection must follow release order rather than YAML ordering.

### `tests/core/test_random.py`

- `test_count_sampling_is_independent_of_metadata_and_other_events`: Count sampling must not move the existing occurrences' time/duration streams.
- `test_duration_limits_take_priority_over_event_count`: The count cannot be accommodated sequentially. Events overlap instead of compressing their durations below the configured minimum.

### `tests/core/test_random_window_overlap.py`

- `test_overnight_rollover_uses_wholly_earlier_unsampled_bounds`: Under the selected rule, winter sunset is an overnight end when its entire range precedes the 20–21 start window, just like fixed 22–02.

### `tests/core/test_solar_date_line.py`

- `test_solar_anchors_stay_on_the_local_schedule_date`: Astral defines solar midnight as the occurrence nearest 00:00, which can be shortly before the start of the civil date.

### `tests/frontend/src/ha-shell-errors.ts`

- `expectedHaShellError`: Historical HA shells can reject their own setup toast and navigation animations, and HA 2025.5 can apply a theme update before a reloaded page has its config. Keep these exceptions narrow so panel failures always reach the smoke assertion.

### `tests/frontend/src/instances.test.ts`

- `StubNode`: Svelte initializes its DOM helpers from these prototypes when the bundle is imported.
- `stale submit`: A callback retained by the old view must also stay inert.

### `tests/frontend/src/lint.test.ts`

- `oxlint run`: Oxlint exits non-zero when it reports errors; the report is on stdout.

### `tests/browser/occupied.spec.ts`

- `settings confirmation`: Newer HA frontends ask for confirmation before opening settings.
- `marker tooltip`: Older HA charts mount their tooltip under document.body.
- `recovery seed`: Seed recovery from another HA page; open-panel reload is covered by B1.
- `service help`: Supply deterministic service descriptions; this exercises help without dispatch.
- `editor smoke test`: Disposable state only: this editor smoke test never dispatches a device call.
- `relative random window`: Older programs can have relative boundaries at both ends of a random window.

### `tests/ha/conftest.py`

- Module: Run caller-proof tests inside real Home Assistant, with virtual device services.
- `controller_entity_id`: Resolve controls by stable identity independently of device names.
- `devices`: Only the physical device integrations are mocked, via HA's service registry.
- `no_occupied_api_deprecations`: Catch HA report_usage notices throughout each integration test.

### `tests/ha/runtime_soak.py`

- Module: Opt-in real-timer soak: pytest tests/ha/runtime_soak.py (floor and newest).
- `test_sixty_days_of_late_timer_dispatch`: Drive internal refresh timers as well as the user-visible actions.

### `tests/ha/test_config_flow.py`

- `finish_flow_setup_before_shutdown`: Older HA can return a flow result before HTTP dependency setup finishes.
- `finish_flow_setup_before_shutdown`: HTTP startup schedules a storage write. Let it finish and register its shutdown listeners before the hass fixture starts stopping HA.

### `tests/ha/test_daily_requeue.py`

- `test_source_requeue_keeps_an_undispatched_due_event`: The source callback owns the engine lock before the delayed timer dispatch.
- `test_source_requeue_keeps_an_undispatched_due_event`: Advance the used timestamp to the next occurrence. Calendar on/off alone no longer changes planning identity; the reached anchor remains latched.

### `tests/ha/test_daily_runtime.py`

- `mock_recorder_before_hass`: Prepare recorder's database before the shared autouse HA fixture runs.
- `test_device_activity_includes_successful_actions_and_survives_reload`: Independent services may finish together; HA's listener delivery order need not match dispatch order. Preserve exact target/context attribution.
- `test_timing_limit_edits_and_obsolete_cache_do_not_replay_completed_steps`: Emulate a pre-feature journal together with a now-obsolete plan cache.
- `test_rescheduled_state_step_runs_after_enforcement`: Keep reload focused on queue persistence rather than automatic light handover.
- `test_custom_block_order_and_stop_on_failure`: Entry construction copied the original program; deploy the changed candidate.
- `register_stagger_switch.handle`: HA's switch platform setup replaces the fixture's service; restore the virtual device.
- `test_custom_stagger_waits_for_an_earlier_deferred_action`: A continuation deferred behind its predecessor remains queued, not spun at the same time.
- `test_enforce_now_respects_new_manual_changes_during_reconciliation`: Keep the second target undispatched until the first handler reports manual control. Bounded parallel reconciliation has its own concurrency tests.
- `test_run_condition_cancels_delay_and_stops_without_any_entity_commands`: Explicitly exercise the old cleanup path that would hold a native fade.
- `test_run_condition_loss_during_dispatch_prevents_remaining_calls.handle`: Own-context condition changes must still close the gate synchronously.
- `test_extra_off_entities_follow_enforcement_delay_gate_and_manual_control.handle_switch`: Restore virtual switches after HA's switch platform installs its services.

### `tests/ha/test_editor_api.py`

- `editor_clock`: Native descriptions for the installed virtual domains, without importing unrelated optional integration requirements into the minimal HA harness.
- `test_solar_choices_use_native_times_for_today`: The native entity's next sunrise has already rolled over to tomorrow.

### `tests/ha/test_engine_lifecycle.py`

- `test_entry_reload_after_home_assistant_startup`: Older HA starts HTTP on the startup event; avoid a shared fixed port.

### `tests/ha/test_handover_recovery.py`

- `saved_handover`: A native transition's in-flight observation can already match its target. Persist that real runtime shape, with a deadline crossed during downtime.

### `tests/ha/test_imports.py`

- Module: Exercise cold imports without pytest collection warming Pydantic's plugin cache.

### `tests/ha/test_instances.py`

- `setup_pair`: Register the component before entries exist; first component setup also schedules existing entries and can race the explicit concurrent setup below.

### `tests/ha/test_live_preview.py`

- `test_live_preview_activity_describes_each_target_and_keeps_user_context`: The cover and scene share a timestamp; HA may deliver their events in either order. Each target must still receive its own accurate message.

### `tests/ha/test_runtime_context_snapshot.py`

- `test_shutdown_does_not_label_old_plans_with_new_source_context`: Stop the listener to reproduce shutdown occurring after HA updated the state but before its queued Occupied replan callback can acquire the lock.

### `tests/ha/test_saved_schedule_preview.py`

- `test_saved_preview_matches_midnight_dispatch_and_survives_reload`: The old UI seed puts this very same occurrence on Tuesday.
- `test_saved_preview_reuses_compiled_context_for_cached_dates`: A retained per-date plan can have older context than the snapshot used to compile new dates. Change only Preview's input, without triggering a separate runtime replan through an HA state-change listener.

### `tests/ha/test_storage_compat.py`

- `test_durable_save_surfaces_write_failure`: Restore before HA's storage fixture tears down its own patch.

### `tests/ha/test_stored_program_recovery.py`

- `test_invalid_gui_program_can_be_repaired_without_losing_source`: A stale recovery editor must conflict even when the valid save matches the placeholder.

### `tests/ha/test_time_source_recovery.py`

- `test_fixed_source_recovers_an_enabled_controller.compile_source`: Isolate the recovery path from the particular planner error. Invalid sampled windows and executor failures use this same exception path.

## Consequences

A workaround for an old release can go when the floor passes it.
