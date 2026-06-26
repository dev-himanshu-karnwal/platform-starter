# ADR 003: Database-Agnostic Persistence

## Status

Accepted

## Context

Different products may need PostgreSQL, MySQL, or MongoDB. Client apps must not change when switching databases.

## Decision

- Repository ports in `@platform/domain`
- ORM-agnostic ports in `@platform/persistence`
- Concrete adapters: `persistence-prisma`, `persistence-typeorm`, `persistence-mongoose`
- Only `apps/api` wires the active adapter via `PERSISTENCE_DRIVER` env

## Consequences

- Slightly more code (mappers, ports)
- Zero client app changes on DB switch
- Each adapter owns its migration strategy
