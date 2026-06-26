# Architecture Overview

## Principles

- **Clean Architecture**: Dependencies point inward; domain has zero framework imports
- **DDD-friendly**: Entities, value objects, repository ports in `@platform/domain`
- **Database-agnostic**: ORM is a swappable adapter; client apps never touch persistence
- **Feature-modular**: Each app feature is a self-contained slice

## Layers

```
Apps (api, web, admin, desktop, mobile)
  → Integration (api-client, hooks, forms)
    → Infrastructure (persistence adapters, storage, logger)
      → Contracts (validation, contracts, events)
        → Domain (entities, ports, rules)
          → Foundation (types, constants, utils)
```

## API Boundary

All client apps communicate via HTTP + `@platform/api-client`. The OpenAPI spec is the contract. Switching databases requires changes only in `apps/api` persistence wiring.

## Package Map

See [dependency-rules.md](./dependency-rules.md) for the full dependency graph.
