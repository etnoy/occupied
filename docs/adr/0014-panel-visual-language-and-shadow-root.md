# 14. The panel's visual language and the shadow root

- Status: Accepted
- Date: 2026-12-10

## Context

The panel renders inside Home Assistant's shadow root and has to follow whatever theme the user picked.

## Decision

Kumo's colour roles are mapped onto Home Assistant's theme variables. Anything that would escape the shadow root, or only works at document level, is replaced or registered by the panel.

The details, by the code they apply to:

### `custom_components/occupied/frontend/src/app.css`

- `.occ-root`: Kumo roles sit on Home Assistant's theme variables. HA switches these for light, dark and custom themes, so the panel follows the user's theme. Kumo's own neutrals fill the roles HA has no variable for; `data-mode` on `.occ-root` selects their light or dark values.
- `button:not([data-kumo-part])`: /* Native buttons that are not Kumo components get Kumo's secondary look. */
- `.step-list`: The activity ledger shows every step and random event as one row in a day plan. The time column and lamp make the day scannable; a lit lamp turns something on, a dark one turns it off.
- `.step-editor`: /* A new step has no row above it, so its editor stands alone as a card. */
- `.step-actions-menu`: Editor menus and dialogs are native popovers, which keeps them in the shadow root.

### `custom_components/occupied/frontend/src/lib/components/kumo/Tooltip.svelte`

- Module: Kumo's tooltip portals to `document.body`, outside the panel's shadow root, where none of the panel's styles apply. The build swaps it, and its provider, for passthroughs that render only the trigger.

### `custom_components/occupied/frontend/src/lib/components/shared/EntityRow.svelte`

- `rgbColor selector`: /* HA’s RGB selector adds this spacing as an inner input margin. */

### `custom_components/occupied/frontend/src/lib/components/shared/TimeMark.svelte`

- `step-time`: The time column is hidden from assistive technology because the row's text states the same timing in full.

### `custom_components/occupied/frontend/src/lib/utils/time-mark.ts`

- `timeMark`: /** Summarises a timing as a short label for the list's time column. The full sentence stays in the row for screen readers; this column is decorative. */

### `custom_components/occupied/frontend/src/occupied-panel.ts`

- `registerStyleProperties`: Browsers ignore @property inside shadow roots, and Tailwind's shadow, ring and transform utilities depend on those registrations. Register them once for the document; they only define custom property defaults.

## Consequences

A new Kumo component has to be checked for portals and for styles that assume `:root`.
