# Dependency Rules

## Layer Model

| Layer | Packages |
|-------|----------|
| L0 Foundation | types, constants, tsconfig, eslint-config, theme |
| L1 Domain Core | domain, utils, errors |
| L2 Contracts | validation, contracts, events |
| L3 Infrastructure | config, logger, auth, storage, persistence |
| L4a Adapters | persistence-prisma, persistence-typeorm, persistence-mongoose |
| L5 Integration | api-client, hooks, forms, testing, cli-utils |
| L6 UI | ui-web, ui-mobile |
| L7 Apps | api, web, admin, desktop, mobile |

## Hard Rules

1. `domain` imports nothing from infrastructure or apps
2. Client apps never import `persistence-*` packages
3. Only `apps/api` imports a concrete persistence adapter
4. `ui-web` and `ui-mobile` never import each other
5. Apps never import other apps

Enforced via `eslint-plugin-boundaries` in `@platform/eslint-config`.
