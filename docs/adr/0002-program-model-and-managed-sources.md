# 2. Program model, validation and managed sources

- Status: Accepted
- Date: 2026-12-10

## Context

A program is authored in the panel or in a YAML file, and both paths feed the same planner.

## Decision

One versioned model validates every program. Managed YAML is read, never written. Input that fails validation is kept for repair and never run.

The details, by the code they apply to:

### `custom_components/occupied/models.py`

- Module: Versioned, serializable behavior model with no Home Assistant API dependency.
- `parse_duration`: Read signed ordered h/m/s units; YAML numbers and colon durations are rejected.
- `TimingBoundary`: A single source-date instant, without ranges, references or modifiers.
- `RandomEvent.validate_count`: Validate the selected shape first so errors point to editable fields, rather than exposing the internal union branch names.
- `RunCondition`: Optional execution policy, independent of schedule sampling.
- `Handover`: Internal runtime defaults, never serialized into user configuration.
- `enforcement_off_entities`: Extra off targets never override entities declared in steps or random events.

### `custom_components/occupied/validation.py`

- Module: Strict step validation, typed references, and stable behavior identity.
- `program_revision`: Presentation order matters to the editor, but never to scheduling.
- `behavior_hash`: Execution policy must not resample plans or change authored event identities.

### `custom_components/occupied/custom_actions.py`

- Module: Strict action-block parsing for the GUI, using the managed-file YAML loader.

### `custom_components/occupied/file_config.py`

- Module: Read-only Occupied YAML loader shared by deployment CLI and backend drafts.
- `managed_path`: Resolve on every read so replaced symlinks cannot escape the config directory.
- `read_managed`: Bounded, read-only source snapshot; the raw hash differs from the program revision.
- `read_program`: No writes to a managed source; HA callers must use the executor.
- `_omit_all_days`: Drop explicit all-week selections, which are the implicit default.

### `custom_components/occupied/managed.py`

- Module: One source controller; managed YAML is read only and changes are serialized.
- `async_path_in_use`: Resolve current file owners off the event loop, including unloaded entries.
- `async_path_in_use.check`: Bootstrap keeps invalid paths loadable for the normal Repairs flow.
- `SourceManager`: Retain the last valid in-memory program on errors; never write a source file.
- `SourceManager.async_reload`: Idempotent normalized reload, including raw changes and error recovery.
- `SourceManager.async_reload`: A file replaced during validation must be seen by the next poll.
- `SourceManager.async_select`: Explicit in-place source change; invalid candidates leave the source intact.
- `SourceManager.async_select`: Daily entry data changes are handled here, without reloading the engine.

### `custom_components/occupied/bootstrap.py`

- Module: Stable managed-instance identities and non-destructive YAML bootstrap.
- `existing_entry`: Preserve the original entry and its stores when assigning a stable YAML ID.

### `custom_components/occupied/stored_recovery.py`

- Module: Preserve invalid GUI input for repair without treating it as a live program.
- `stored_program_recovery`: Run serialization in HA's executor alongside validation.

### `custom_components/occupied/entry_metadata.py`

- `async_sync_program_name`: Preserve entry data and avoid notifying listeners for unchanged names.

### `custom_components/occupied/cli.py`

- Module: Offline Occupied validation, deterministic previews, and typed ID migration.
- `ArgumentParser`: Reserve status 2 for invalid or infeasible programs.

### `custom_components/occupied/deployment.py`

- Module: Optional authenticated reload client; no HA dependency or background process.
- `reload_file`: Tokens, source paths and server response bodies never appear in CLI output.

## Consequences

A change to the model or to a loader has to keep the panel, the CLI and the managed file in agreement.
