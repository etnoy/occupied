# 6. Dispatching service calls

- Status: Accepted
- Date: 2026-12-10

## Context

Device calls go through Home Assistant services, whose handlers can be slow, fail or time out.

## Decision

Occupied waits for a handler for a bounded time and does not cancel it. Permission and ownership are checked at dispatch, not only when work is queued. Retries respect what was already attempted.

The details, by the code they apply to:

### `custom_components/occupied/actions.py`

- Module: Capability-aware HA service preparation and conservative observations.
- `ServiceWaitTimeout`: The caller stopped waiting while the native handler may still be running.
- `dispatch_service`: Await native handlers with a bound; callers own authorization and journaling.
- `dispatch_service.call_native`: Python 3.14's shield logs late exceptions itself. Return the failure so our waiter or completion callback can handle it once.
- `dispatch_service`: Keep native failures, including their own TimeoutError, distinct from the bound on how long Occupied waits for an unfinished handler.

### `custom_components/occupied/engine_daily.py`

- `DailyEngine.next_event`: Report scheduled work, keeping daily plan refreshes internal.
- `DailyEngine.next_event`: Only today's actions are queued. Use the already compiled plans to show upcoming work beyond midnight without changing timer dispatch.
- `DailyEngine._pending_staggers`: Include unfinished actions whose remaining ticks fall after the daily queue boundary.
- `DailyEngine._queue_plans`: Only the daily boundary admits newly visible work from just before now. Source edits always use now; unchanged pending events survive separately below, including deferred handovers and retries.
- `DailyEngine._queue_plans`: Retries belong to calls already attempted, so their failed journal entries must not prevent them from surviving a new daily queue.
- `DailyEngine._queue_plans`: Preserve delayed handover/group ordering, while using the refreshed plan for its other authored members.
- `DailyEngine._call`: Even cleanup calls must never touch devices after the run condition ends.
- `DailyEngine._call`: Storage yields to state listeners; check permission/ownership again at dispatch.
- `DailyEngine._execute_custom_group`: A handover may have deferred an earlier execution group. Keep authored list order even while unrelated work and later ticks remain queued.

### `custom_components/occupied/live_preview.py`

- Module: Explicit, durable manual device dispatch, isolated from ordinary scheduling.
- `LivePreviewManager`: All cursor and journal writes use the controller lock; cancellation does not.
- `LivePreviewManager.async_prepare`: Permission was durably paused before accepting Start. Its separately restored value also records a later explicit Resume; never overwrite it.
- `LivePreviewManager.invalidate`: Synchronous: Stop takes effect before a service handler releases the lock.
- `LivePreviewManager.async_start`: Serialize starts across controllers so overlapping sessions cannot both win.
- `LivePreviewManager.async_next`: Include undispatched members so partial completion cannot look like success.

## Consequences

A new caller owns its own authorization and journaling.
