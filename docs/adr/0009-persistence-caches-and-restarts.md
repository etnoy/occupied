# 9. Persistence, caches and restarts

- Status: Accepted
- Date: 2026-12-10

## Context

Plans, the dispatch journal and active sessions have to survive reloads and restarts.

## Decision

The journal is written before dispatch. Cached plans are stored as the context that produced them and regenerated on load. A cache with an old shape or planner is rebuilt without replaying completed steps.

The details, by the code they apply to:

### `custom_components/occupied/engine_daily.py`

- `DailyEngine.async_prepare`: Accept the previous full cache, then migrate on the next save.
- `DailyEngine._restore_journal_key`: Retain completed source-date steps when replacing obsolete saved plans.
- `DailyEngine.async_close`: Shutdown preserves active-session continuity and lifecycle snapshots.

### `custom_components/occupied/plan_codec.py`

- `PlannerVersionChanged`: A saved cache belongs to a different planner and must be rebuilt.
- `plan_from_data`: The shape check rejects obsolete caches without changing version numbers.

### `custom_components/occupied/plan_persistence.py`

- Module: Compact deterministic plan provenance instead of repeating full event arrays.
- `restore_plan_fingerprints`: Regenerate caches from saved contexts, tolerating fingerprint drift.
- `restore_plan_fingerprints`: The runtime can supersede stagger ticks across adjacent source dates. A snapshot before queue construction still has the original per-date form.

### `custom_components/occupied/storage.py`

- Module: HA stores and strict codecs for saved plans and immutable activity lifecycles.
- `DurableStore`: Surface write failures that HA's base Store otherwise only logs.
- `DurableStore._async_write_data`: Older HA passes (path, data); newer releases pass only (data,).

## Consequences

A change to the stored shape has to say what happens to caches written by the previous release.
