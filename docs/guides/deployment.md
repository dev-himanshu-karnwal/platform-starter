# Deployment Guide

## API

Deploy to Railway, DigitalOcean, VPS, or EC2:

```bash
docker build -f docker/api/Dockerfile -t platform-api .
```

Set env: `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `CORS_ORIGINS`

## Web / Admin

- **Vercel/Netlify**: Connect repo, set `NEXT_PUBLIC_API_URL`
- **Docker**: Use `docker/web/Dockerfile` or `docker/admin/Dockerfile`
- **VPS**: Build standalone output, run with Node or PM2

## Mobile

```bash
cd apps/mobile
eas build --platform all
```

## Desktop

```bash
pnpm --filter @platform/desktop package
```

Publish releases via GitHub Releases + electron-updater.
