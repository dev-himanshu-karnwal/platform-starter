import path from 'node:path';
import { fileURLToPath } from 'node:url';

const monorepoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const workspacePackageNames = [
  'api-client',
  'hooks',
  'ui-web',
  'forms',
  'contracts',
  'validation',
  'errors',
  'constants',
  'theme',
] as const;

export function workspaceAliases(): Record<string, string> {
  const aliases: Record<string, string> = {
    '@platform/theme/tailwind': path.join(monorepoRoot, 'packages/theme/tailwind.preset.js'),
  };

  for (const name of workspacePackageNames) {
    aliases[`@platform/${name}`] = path.join(monorepoRoot, 'packages', name, 'src/index.ts');
  }

  return aliases;
}

export { monorepoRoot };
