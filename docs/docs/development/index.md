---
title: Development
description: Set up a development environment for Occupied and run the tests.
---

# Development

The backend of Occupied is Python. The panel is Svelte 5 and TypeScript. `OccupiedPanel` is the custom element in Home Assistant and the controller of the panel.

## Set up the environment

Use [mise](https://mise.jdx.dev/) with the virtual environment and pip that Python includes. uv is optional.

```sh
mise trust
mise install
mise exec -- python -m ensurepip --upgrade
mise exec -- python -m pip install --upgrade pip
mise exec -- python -m pip install -e . --group dev
pnpm install --frozen-lockfile --ignore-scripts
```

## Build and do the checks

```sh
mise test           # the Python tests
pnpm run build      # build the panel
mise lint           # lint Python, TypeScript and Svelte, and check types
mise format         # check the format
```

## Rules for contributions

- Pull request titles must obey [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
- The code has no comments. Write the reason for a decision that is not obvious in an architecture decision record (ADR) in [`docs/adr`](https://github.com/etnoy/occupied/tree/main/docs/adr). Write a shortcut as an issue.

## The documentation site

Read [This site](docs-site.md) to build and deploy this site.
