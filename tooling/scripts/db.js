#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const command = process.argv[2];

if (!command) {
  console.error('Usage: db.js <generate|migrate|studio|seed>');
  process.exit(1);
}

function loadEnv(): Record<string, string> {
  const apiEnvPath = resolve(__dirname, '../../apps/api/.env');
  const rootEnvPath = resolve(__dirname, '../../.env');
  const env: Record<string, string> = { ...process.env } as Record<string, string>;

  for (const path of [rootEnvPath, apiEnvPath]) {
    if (existsSync(path)) {
      const content = readFileSync(path, 'utf-8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq > 0) {
          const key = trimmed.slice(0, eq).trim();
          const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
          env[key] = value;
        }
      }
    }
  }
  return env;
}

const env = loadEnv();
const driver = env.PERSISTENCE_DRIVER ?? 'prisma';
const packageName = `@platform/persistence-${driver}`;
const scriptName = `db:${command}`;

const result = spawnSync('pnpm', ['--filter', packageName, scriptName], {
  stdio: 'inherit',
  env: { ...process.env, ...env },
  cwd: resolve(__dirname, '../..'),
});

process.exit(result.status ?? 1);
