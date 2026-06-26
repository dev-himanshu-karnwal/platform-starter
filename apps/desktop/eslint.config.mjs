import reactConfig from '@platform/eslint-config/react';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...reactConfig,
  {
    ignores: ['dist/**', 'release/**', 'node_modules/**', 'eslint.config.mjs', 'postcss.config.mjs', 'tailwind.config.ts'],
  },
];
