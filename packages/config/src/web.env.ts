import { z } from 'zod';
import { parseEnv } from './parse-env.js';

export const webEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  API_URL: z.string().url().default('http://localhost:3001/api/v1'),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:3001/api/v1'),
  NEXT_PUBLIC_APP_NAME: z.string().default('Platform'),
});

export type WebEnv = z.infer<typeof webEnvSchema>;

export function parseWebEnv(env?: Record<string, string | undefined>): WebEnv {
  return parseEnv(webEnvSchema, env);
}
