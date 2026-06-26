# Coding Standards

- Strict TypeScript — no `any`
- Zod for all input validation
- Repository ports in domain; implementations in adapters
- Mappers between ORM models, domain entities, and DTOs
- Use `@platform/*` packages — no `common` catch-all
- Absolute imports within apps via path aliases
- ESLint boundaries enforced at CI
