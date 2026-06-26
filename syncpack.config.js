/** @type {import('syncpack').RcFile} */
const config = {
  sortPackages: true,
  dependencyTypes: ['dev', 'prod', 'peer'],
  versionGroups: [
    {
      label: 'Use workspace protocol for internal packages',
      dependencies: ['@platform/**'],
      dependencyTypes: ['dev', 'prod', 'peer'],
      pinVersion: 'workspace:*',
    },
  ],
};

export default config;
