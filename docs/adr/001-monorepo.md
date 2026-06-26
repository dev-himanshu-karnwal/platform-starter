# ADR 001: Monorepo with Turborepo and pnpm

## Status

Accepted

## Context

Need a scalable monorepo for multiple apps and shared packages.

## Decision

Use Turborepo for task orchestration and pnpm workspaces for dependency management.

## Consequences

- Fast incremental builds with remote caching
- Strict workspace protocol for internal packages
- Single toolchain version across all packages
