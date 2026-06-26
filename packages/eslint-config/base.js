import eslint from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import importPlugin from 'eslint-plugin-import';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2022,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      import: importPlugin,
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'foundation', pattern: 'packages/types|packages/constants|packages/tsconfig|packages/eslint-config|packages/theme' },
        { type: 'domain-core', pattern: 'packages/domain|packages/utils|packages/errors' },
        { type: 'contracts', pattern: 'packages/validation|packages/contracts|packages/events' },
        { type: 'infrastructure', pattern: 'packages/config|packages/logger|packages/auth|packages/storage|packages/persistence' },
        { type: 'persistence-adapter', pattern: 'packages/persistence-*' },
        { type: 'integration', pattern: 'packages/api-client|packages/hooks|packages/forms|packages/testing|packages/cli-utils' },
        { type: 'ui', pattern: 'packages/ui-*' },
        { type: 'app', pattern: 'apps/*' },
      ],
      'boundaries/ignore': ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts'],
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      'import/no-cycle': 'error',
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'domain-core', allow: ['foundation'] },
            { from: 'contracts', allow: ['foundation', 'domain-core'] },
            { from: 'infrastructure', allow: ['foundation', 'domain-core', 'contracts'] },
            { from: 'persistence-adapter', allow: ['foundation', 'domain-core', 'contracts', 'infrastructure'] },
            { from: 'integration', allow: ['foundation', 'domain-core', 'contracts', 'infrastructure'] },
            { from: 'ui', allow: ['foundation', 'domain-core', 'contracts'] },
            { from: 'app', allow: ['foundation', 'domain-core', 'contracts', 'infrastructure', 'persistence-adapter', 'integration', 'ui'] },
          ],
        },
      ],
    },
  },
  {
    ignores: ['**/dist/**', '**/.next/**', '**/node_modules/**', '**/coverage/**', '**/.turbo/**'],
  },
];
