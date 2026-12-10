# 1. Decisions live in ADRs, not code comments

- Status: Accepted
- Date: 2026-12-10

## Context

Many comments and docstrings restated the code, had gone stale, or excused a shortcut that the next change copied. The ones worth keeping explained a reason the code cannot show, and those were spread across the whole tree.

## Decision

Code carries no comments and no docstrings. A non-obvious reason is written down in an ADR in this folder, grouped by topic. A shortcut gets an issue, not a comment. Comments that tools read stay: `pylint:`, `type:` and `noqa` directives, `remove_when_floor:` markers, `eslint-disable`, `@ts-expect-error`, `svelte-ignore`, `SAFETY:` notes required by the anti-slop lint rule, and headers of generated files. Comments in workflow, example and fixture YAML are outside the ban.

The ban is enforced by a ratchet:

- TypeScript and Svelte: the `occupied/no-comments` ESLint rule in `scripts/eslint-no-comments.mjs`.
- Python, CSS (including `<style>` blocks in components), `oxlint.config.ts` and `eslint.config.mjs`: `tests/core/test_comments.py`.

The only docstrings left are read at runtime (`argparse` uses the module docstrings of `scripts/check_core_wheels.py`, `scripts/ha_matrix.py` and `scripts/release_preflight.py`), are published in `schema/occupied.schema.json` (`RunCondition` and `TimingBoundary`), or are the only body of a class. The test lists each of them.

## Consequences

Names, types and tests have to carry what comments used to say, and the other ADRs hold the reasons.
