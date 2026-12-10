# 11. APIs, panel registration and delivery

- Status: Accepted
- Date: 2026-12-10

## Context

The panel is a bundled custom panel that talks to the integration over authenticated websocket commands.

## Decision

The panel only edits and observes; it never calls devices on a schedule. Assets are served under a content hash. Diagnostics and output leave out secrets and details nobody asked for.

The details, by the code they apply to:

### `custom_components/occupied/panel.py`

- `_asset_version`: Return a content-based URL namespace for the complete frontend bundle.
- `_async_register_panel`: HA's static-route API has no unregister operation. Keep each configuration-free, content-versioned asset route for panel reloads.
- `_async_register_panel`: A content hash keeps the entry module and relative imports on one bundle, with a new URL whenever any shipped asset changes.
- `async_remove_panel`: Unregistering during a reload makes HA navigate away and destroy drafts. Keep discovery/retry available until the last configured entry is removed.

### `custom_components/occupied/websocket_api.py`

- Module: Authenticated status and pure canonical draft/preview operations.
- `_send_error`: Retain HA translation metadata when adapting exceptions to our API.
- `websocket_editor_validate`: Pure loading runs in the executor; registry/state checks stay on HA's loop.

### `custom_components/occupied/diagnostics.py`

- Module: Diagnostics omit controller details unless explicitly requested by an admin.

### `custom_components/occupied/editor.py`

- Module: Authenticated editor documents, installed-action checks, and actual plan views.
- `_remote_activity_issues`: Advisory check for activity remotes which accept unknown names silently.

### `custom_components/occupied/__init__.py`

- `async_setup_entry`: Remove retired controls from existing entity registries.

### `custom_components/occupied/action_preview.py`

- `async_preview_action`: Use the same validation and resolution as scheduled actions, independently of incomplete timing, frequency, or other actions in the open editor.

## Consequences

The browser can close at any time without changing what the controller does.
