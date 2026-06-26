# Switching Persistence Driver

The backend supports swappable ORM adapters. Client apps require **zero changes**.

## Steps

1. Set `PERSISTENCE_DRIVER` in `apps/api/.env`:
   - `prisma` (default, PostgreSQL)
   - `typeorm` (SQL databases)
   - `mongoose` (MongoDB)

2. Update `DATABASE_URL` to match your database

3. Swap `apps/api` dependency if needed:
   ```json
   "@platform/persistence-mongoose": "workspace:*"
   ```

4. Run adapter-specific setup:
   ```bash
   pnpm --filter @platform/api db:migrate
   ```

5. Update Docker Compose profile:
   ```bash
   pnpm docker:up --profile mongo  # for Mongoose
   ```

## What Changes

| Layer | Changes? |
|-------|----------|
| web, admin, mobile, desktop | No |
| api-client, hooks, contracts | No |
| domain, use cases | No |
| API infrastructure wiring | Yes |
| persistence adapter package | Yes |
