# 12. Panel state, forms and native controls

- Status: Accepted
- Date: 2026-12-10

## Context

The panel is written in Svelte around a mutable controller object and uses Home Assistant's own form controls.

## Decision

Fresh proxy facades make in-place changes visible to Svelte without proxying the Home Assistant object. Native controls are loaded through Home Assistant's own routes. Type assertions sit at the HA, DOM and JSON boundaries, each with a `SAFETY:` note.

The details, by the code they apply to:

### `custom_components/occupied/frontend/src/App.svelte`

- `panel`: A fresh read-through facade makes mutable controller state reactive without proxying Home Assistant's large state object. Bind DOM methods to their host.
- `recovery view`: Initial loads recover automatically, so nothing is offered until a program has loaded; after that, keep the existing view mounted.

### `custom_components/occupied/frontend/src/lib/actions/dom.ts`

- `properties`: Native HA custom elements expose properties beyond HTMLElement's standard API.

### `custom_components/occupied/frontend/src/lib/components/preview/PreviewView.svelte`

- `ha-icon-button`: The `a11y` ignores are safe because HA supplies a keyboard-accessible button inside its shadow root.

### `custom_components/occupied/frontend/src/lib/components/settings/SettingsView.svelte`

- `export`: Export flushes controller updates synchronously. Start it after this render batch, and cancel if the view disappears or becomes busy first.

### `custom_components/occupied/frontend/src/lib/components/shared/EditorField.svelte`

- `time selector change`: Older HA time selectors emit an initial value with zero seconds. Opening an unchanged editor must not turn that formatting into an edit.
- `choice change`: Restore the displayed choice when a guarded conversion was canceled. Fields with choices render as a select.
- `ha-selector`: HA provides keyboard interaction inside its custom elements, such as selectors and pickers. That is why their `a11y_no_noninteractive_tabindex` warnings are ignored.

### `custom_components/occupied/frontend/src/lib/components/shared/TimingBoundaryEditor.svelte`

- `boundary`: The panel mutates forms in place; a fresh facade propagates each context update.

### `custom_components/occupied/frontend/src/lib/controllers/step-editor-controller.ts`

- `editor view`: New facades notify Svelte of in-place form and validation changes.

### `custom_components/occupied/frontend/src/lib/i18n/translations.ts`

- `en`: Keep UI wording here; call sites use stable, descriptive shorthand keys.
- `sv`: Missing translations fall back to English.

### `custom_components/occupied/frontend/src/lib/models/run-condition.ts`

- `actionFormTargets`: Targets remain inspectable while unrelated editor fields are incomplete.

### `custom_components/occupied/frontend/src/lib/services/ha-controls.ts`

- `loadHaControls`: HA loads configuration controls lazily. Use its configuration route loader, as other custom panels do, before assigning properties to native controls.
- `loadHaControls`: Older configuration pages do not import the app bar used by this panel. The history route registers it alongside the chart we also use.
- `historyChartLoad`: Load HA's own chart implementation through its lazy history panel route. The timeline component accepts supplied data and does not fetch recorder history.

### `custom_components/occupied/frontend/src/lib/services/panel-recovery.ts`

- `PanelRecovery`: One background refresh at a time, with a trailing refresh for changes in flight.
- `PanelRecovery`: A failed refresh must remain retryable without an unhandled rejection.

### `custom_components/occupied/frontend/src/lib/services/subscription.ts`

- `PanelSubscription`: Pending subscriptions and their callbacks must not outlive the selected panel.

### `custom_components/occupied/frontend/src/lib/types.ts`

- `rawBrightness`: Keep device precision until the percentage is edited.

### `custom_components/occupied/frontend/src/lib/utils/action-kind.ts`

- `action kind change`: The next YAML conversion must reflect any edits in the GUI.

### `custom_components/occupied/frontend/src/lib/utils/step-issues.ts`

- `warningEntryId`: Keep warnings without a visible card in the panel's general issue list.

### `custom_components/occupied/frontend/src/lib/utils/value-guards.ts`

- Module: Representation checks are confined to reusable guards at HA/DOM boundaries.
- `isJsonObject`: Parsed JSON only ever holds JSON values, so a parsed object's members are `JsonValue`.

### `custom_components/occupied/frontend/src/occupied-panel.ts`

- `version`: Draft edits bump version; validatedVersion records the last valid one.
- `epoch`: Incremented on reload/disconnect so late responses are discarded.
- `startup subscription`: The event may have fired before the subscription was established.
- `document refresh`: Availability updates must not reset a draft, editor, YAML, or preview.
- `startup requests`: Startup requests may fail until HA and the integration finish loading.

## Consequences

Late responses and subscriptions have to be discarded when the selected panel changes.
