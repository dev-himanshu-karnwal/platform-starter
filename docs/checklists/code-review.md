# Code Review Checklist

- [ ] Follows dependency layer rules
- [ ] No `any` types
- [ ] Zod validation on all inputs
- [ ] Domain logic not in controllers/components
- [ ] Mappers used for ORM ↔ domain ↔ DTO
- [ ] Tests for business logic
- [ ] Env vars documented in `.env.example`
- [ ] No secrets committed
- [ ] Client apps don't import persistence packages
