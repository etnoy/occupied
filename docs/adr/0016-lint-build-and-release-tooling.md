# 16. Lint, build and release tooling

- Status: Accepted
- Date: 2026-12-10

## Context

The repo combines ESLint, oxlint with the anti-slop rules, an esbuild and Tailwind panel build, and a Home Assistant version matrix with pinned requirements.

## Decision

A rule that duplicates or contradicts another linter is configured in one of them to match. Build workarounds follow from the panel living in a shadow root. Matrix pins work around upstream releases that break older Home Assistant versions.

The details, by the code they apply to:

### `oxlint.config.ts`

- `anti-slop rules`: The preset's nkzw `quality` plugin carries most of anti-slop; the vendored plugin keeps the rules it leaves out.
- `unicorn/consistent-function-scoping`: Off because ESLint runs Unicorn's version; this port also reports closures over Svelte component state.
- `unicorn/prefer-number-properties`: Runs with `checkNaN: false`. ESLint's newer Unicorn rule `prefer-global-number-constants` asks for `NaN` rather than `Number.NaN`, and the two linters must agree.
- `unicorn/catch-error-name`: Matches ESLint: error callbacks name their argument `cause`.
- `typescript/no-unsafe-type-assertion`: Off because assertions are allowed when a `SAFETY:` note justifies them, which `anti-slop/require-safety-comment-for-type-assertion` enforces. The remaining ones sit at HA, DOM and JSON boundaries.
- `tests override`: Helpers under `tests/` are test code too, so they get the preset's test relaxations. `prefer-promise-reject-errors` is off there because Home Assistant's `callWS` rejects with plain `{ code, message }` objects, and fixtures reproduce that.
- `scripts override`: Build scripts print what they did.
- `svelte override`: Svelte compiles runes and store subscriptions such as `$updates` away, so they are not imported.

### `scripts/build-frontend.ts`

- `kumoRoot`: pnpm links packages; resolve the real directory so Kumo's own dependencies resolve from its node_modules.
- `tailwindStylesheet`: Compiles the panel stylesheet with Tailwind. The result is injected into the panel's shadow root as text.
- `kumo resolver`: kumo-svelte publishes components that import `../../../../dist/...`, which only resolves inside its own repository. Map them into the package.
- `tooltip resolver`: Kumo's tooltip portals to document.body, outside the panel's shadow root, so it could never be styled there. A passthrough replaces it and keeps bits-ui and floating-ui out of the bundle.
- `.svelte.js loader`: Dependencies such as bits-ui ship runes in `.svelte.js` modules.
- `svelte-check`: Svelte templates participate in the same strict checks as TypeScript modules.
- `check mode`: Ignored test output is generated separately. A clean checkout check compares only the committed runtime assets and never rewrites them.
- `test build`: Tests import the exact committed modules installed by HA.

### `scripts/build_release.py`

- Module: Build the runtime zip for manual installs; it extracts into the domain directory.

### `scripts/check_artifacts.py`

- Module: Check built installable artifacts, including complete runtime assets and source fixtures.

### `scripts/check_core_wheels.py`

- Module: Report next-Python wheel readiness; CI treats this probe as advisory.

### `scripts/eslint-svelte-style.mjs`

- `declarations`: General statement-padding rules do not visit SvelteScriptElement bodies. Enforce the same declaration spacing at the top level of component scripts.
- `endOfLine`: Preserve trailing comments on the previous declaration.

### `scripts/ha_matrix.py`

- `patched_constraints`: Preserve every official pin except explicitly recorded security repairs.
- `compatibility_constraints`: Constrain unbounded transitive APIs that predate their breaking release.
- `compatibility_constraints`: aiodns 3.5 evaluates pycares result types removed in pycares 5.
- `with_dev_python`: Keep the newest dev environment independent of the published CLI floor.
- `compile_lanes`: Historical compiler inputs retain their interpreter floor and apply only the security repairs explicitly recorded in the policy.
- `github_matrix`: Sample from the floor every six months, always including the newest release even when the inclusive window is not a multiple of six.
- `latest_python`: Use stable CPython release tags within the HA-required interpreter family.

### `scripts/sync-kumo-styles.ts`

- Module: Copies kumo-svelte's Tailwind tokens and base styles into the panel so Kumo and the panel's own utilities compile in one Tailwind build. Run after upgrading kumo-svelte: node scripts/sync-kumo-styles.ts
- `tailwindImport`: The panel imports Tailwind once itself.
- `docsStart`: Everything from here on styles Kumo's documentation site, charts, code highlighting and date pickers. The panel uses none of them.
- `lightTokens`: The panel renders inside Home Assistant's shadow root, where `:root` never matches. Light tokens must also apply to the panel host.

## Consequences

Lint and build config changes are reviewed together with this record.
