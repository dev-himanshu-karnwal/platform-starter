/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'api',
        'web',
        'admin',
        'desktop',
        'mobile',
        'domain',
        'contracts',
        'validation',
        'persistence',
        'deps',
        'ci',
        'docs',
        'root',
      ],
    ],
  },
};
