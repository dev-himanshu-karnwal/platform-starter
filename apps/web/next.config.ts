import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@platform/api-client',
    '@platform/hooks',
    '@platform/forms',
    '@platform/ui-web',
    '@platform/theme',
  ],
  output: 'standalone',
};

export default nextConfig;
