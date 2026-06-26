import reactConfig from '@platform/eslint-config/react';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...reactConfig,
  {
    ignores: ['.expo/**', 'dist/**', 'node_modules/**'],
  },
];
