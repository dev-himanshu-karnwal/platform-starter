# Folder Structure

```
platform-starter/
├── apps/
│   ├── api/                 # NestJS backend
│   ├── web/                 # Next.js customer app
│   ├── admin/               # Next.js admin panel
│   ├── desktop/             # Electron app
│   ├── mobile/              # Expo React Native app
│   └── docs/                # Documentation server
├── packages/
│   ├── domain/              # Entities, ports, domain services
│   ├── persistence/         # ORM-agnostic ports
│   ├── persistence-prisma/  # Prisma adapter (default)
│   ├── persistence-typeorm/ # TypeORM adapter (scaffold)
│   ├── persistence-mongoose/# Mongoose adapter (scaffold)
│   ├── contracts/           # API DTOs
│   ├── validation/          # Zod schemas
│   ├── api-client/          # Typed HTTP client
│   ├── hooks/               # React Query hooks
│   ├── forms/               # React Hook Form helpers
│   ├── ui-web/              # Web components
│   ├── ui-mobile/           # Mobile components
│   └── ...                  # See README
├── tooling/
│   ├── generators/          # Plop scaffolds
│   └── scripts/             # db.js and utilities
├── docker/                  # Compose + Dockerfiles
└── docs/                    # Markdown documentation
```

## Feature Slice (Frontend)

```
features/[feature]/
├── ui/           # Components
├── hooks/        # Presentation hooks
└── index.ts      # Public API
```

## Feature Module (API)

```
modules/[feature]/
├── application/      # Use cases
├── infrastructure/   # Adapter wiring
├── presentation/     # Controllers, mappers
└── [feature].module.ts
```
