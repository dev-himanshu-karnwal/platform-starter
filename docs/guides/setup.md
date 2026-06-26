# Setup Guide

## Prerequisites

- Node.js 22+
- pnpm 9+
- Docker (for local PostgreSQL and Redis)

## Installation

```bash
git clone <repo>
cd platform-starter
pnpm install
```

## Environment

Copy env examples:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
cp apps/admin/.env.example apps/admin/.env.local
```

## Database

```bash
pnpm docker:up --profile postgres
pnpm --filter @platform/api db:migrate
pnpm --filter @platform/api db:seed
```

## Run Apps Individually

```bash
pnpm --filter @platform/api dev
pnpm --filter @platform/web dev
pnpm --filter @platform/admin dev
pnpm --filter @platform/desktop dev
pnpm --filter @platform/mobile dev
```

Frontend apps only need `API_URL` — they can run against a remote API without starting the backend locally.
