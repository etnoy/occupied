# Anti-slop rules

Vendored from https://github.com/dmmulroy/anti-slop at the commit recorded in
`REVISION`. Production source and third-party notices are retained; upstream test
suites are not copied.

`@cloudflare/oxlint-config` builds on `@nkzw/oxlint-config`, whose `quality`
plugin is adapted from the same upstream revision. It carries 12 of the 18
generic rules, so only the six it leaves out are kept here:
`no-module-mocking`, `no-runtime-typeof`, `no-shape-in-symbol-names`,
`no-unknown-parameters`, `require-readable-spacing` and
`require-safety-comment-for-type-assertion`. The five Effect rules are kept to
retain the complete ruleset, although Occupied currently has no Effect
dependency.

The kept rules run through both ESLint (including Svelte templates) and Oxlint;
the `quality` rules run through Oxlint, which also lints Svelte scripts. Both
lint commands are part of `pnpm lint`; CI already runs that command. `pnpm lint:fix`
runs both fixers before rebuilding the committed frontend assets.

`no-runtime-typeof` uses the documented `allowInTypeGuards: true` option. HA/DOM
representation checks live in type predicates; application logic consumes those
contracts. Error callbacks use the upstream rule's explicit `cause` convention.
No generic rules are disabled for production code or test fixtures.

Local compatibility changes replace Oxlint-specific `start`/`end` offsets with
ESTree `range` offsets in the parameter and assertion helpers.
Both parsers supply ranges; this keeps the rules functional under ESLint's
TypeScript/Svelte parsers. Regression tests in `tests/frontend/src/lint.test.ts`
check Svelte enforcement by both linters and acceptance of documented
assertions and guards.

Keep `oxlint` and `@oxlint/plugins` pinned to identical versions. They stay
on 1.94.0 because 1.95.0 dies with SIGILL on x86-64 CPUs without AVX2. On updates,
review upstream changes, preserve these compatibility edits, run `pnpm lint:fix`,
`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check`, and
`pnpm build:check`. Preserve this directory's MIT license and the separate license
and provenance under `vendor/eslint-stylistic/`.
