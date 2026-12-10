# 4. Random events, staggering and tick order

- Status: Accepted
- Date: 2026-12-10

## Context

Random windows and staggered actions add sampled timing on top of the fixed steps.

## Decision

Samples are drawn from named streams, so editing one thing does not move another. A random item that cannot be placed on a date is skipped for that date. Newer intent cancels older ticks.

The details, by the code they apply to:

### `custom_components/occupied/planner.py`

- `PlanEvent.group_id`: One execution instant; staggered occurrences have one group per tick.
- `PlanEvent.occurrence_id`: The parent authored occurrence/phase, independent of ticks and service batches.
- `DailyPlan`: Preview-only context: never dispatched or included in executable groups.
- `occurrence_groups`: Keep planner member order; equal-time unrelated occurrences stay separate.
- `plan_actions`: One shuffle per authored action, followed by fixed, equally spaced ticks.
- `plan_actions`: Canonical IDs survive permutation changes; only execution order is shuffled.
- `supersede_ticks`: A newer direct intent cancels older ticks, including across source dates.
- `supersede_ticks`: The next action at this block's final tick still runs AFTER that tick. External intents at the boundary cancel the older tick.
- `random_window_issues`: Check unsampled, independent bounds without treating an anchor sample as structural.
- `random_window_issues`: Preserve recoverable sampling skips for movable timestamp/step sources.

### `custom_components/occupied/validation.py`

- `validation_warnings.bounds`: Conservative source-date ranges expose overlap risk before an editor has a dated solar/entity snapshot or a sampled parent step.

## Consequences

Changes to sampling or ordering change what existing programs do on a given date.
