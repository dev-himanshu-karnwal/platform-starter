import type { Config } from 'tailwindcss';
import themePreset from '@platform/theme/tailwind';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui-web/src/**/*.{js,ts,jsx,tsx}',
  ],
  presets: [themePreset],
};

export default config;
