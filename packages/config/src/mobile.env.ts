import { z } from 'zod';
import { parseEnv } from './parse-env.js';

export const mobileEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  EXPO_PUBLIC_API_URL: z.string().url().default('http://localhost:3001/api/v1'),
  EXPO_PUBLIC_APP_NAME: z.string().default('Platform'),
});

export type MobileEnv = z.infer<typeof mobileEnvSchema>;

export function parseMobileEnv(env?: Record<string, string | undefined>): MobileEnv {
  return parseEnv(mobileEnvSchema, env);
}
