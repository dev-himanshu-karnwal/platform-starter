# ADR 002: Clean Architecture

## Status

Accepted

## Context

Need maintainable backend and shared business logic across 5+ apps.

## Decision

Adopt Clean Architecture with domain at the center, use cases in application layer, and framework code in infrastructure/presentation.

## Consequences

- More files but clear boundaries
- Business rules testable without frameworks
- New developers onboard via layer documentation
