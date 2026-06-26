# Platform Starter

Enterprise-grade monorepo template for building scalable SaaS products.

## Stack

- **Monorepo**: Turborepo + pnpm workspaces
- **Backend**: NestJS with database-agnostic persistence (Prisma/TypeORM/Mongoose adapters)
- **Frontend**: Next.js (web + admin), Electron (desktop), Expo (mobile)
- **Shared**: Domain-driven packages with enforced dependency boundaries

## Quick Start

```bash
# Install dependencies
pnpm install

# Start infrastructure (PostgreSQL + Redis)
pnpm docker:up --profile postgres

# Run migrations and seed
pnpm --filter @platform/api db:migrate
pnpm --filter @platform/api db:seed

# Start all apps
pnpm dev

# Or run individually
pnpm --filter @platform/api dev      # http://localhost:3001
pnpm --filter @platform/web dev      # http://localhost:3000
pnpm --filter @platform/admin dev    # http://localhost:3002
```

## Default Credentials

After seeding:
- Admin: `admin@platform.dev` / `Password123!`
- User: `user@platform.dev` / `Password123!`

## Project Structure

```
apps/           # Deployable applications
packages/       # Shared libraries (domain, contracts, ui, etc.)
tooling/        # Generators and scripts
docker/         # Docker Compose and Dockerfiles
docs/           # Architecture and guides
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start all apps in dev mode |
| `pnpm build` | Build all packages and apps |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all packages |
| `pnpm typecheck` | TypeScript check |
| `pnpm docker:up` | Start Docker services |
| `pnpm generate` | Run code generators |

Database commands live in the API app only:

```bash
pnpm --filter @platform/api db:migrate
pnpm --filter @platform/api db:seed
```

## Documentation

See [docs/](docs/) for architecture, setup, deployment, and contribution guides.

## License

MIT
