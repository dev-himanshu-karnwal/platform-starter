# Environment Guide

Each app has its own env files:

```
apps/<app>/.env.example
apps/<app>/.env.local       # gitignored
apps/<app>/.env.development
apps/<app>/.env.production
apps/<app>/.env.test
```

## Validation

All env vars are validated at boot via `@platform/config`:

- API: `parseApiEnv()` — DATABASE_URL, JWT_SECRET, etc.
- Web: `parseWebEnv()` — API_URL, NEXT_PUBLIC_*
- Mobile: `parseMobileEnv()` — EXPO_PUBLIC_*

Never access `process.env` directly outside config package.

## Secrets

- Never commit `.env` files
- Use platform secrets management in production (Railway, DO, AWS SSM, etc.)
