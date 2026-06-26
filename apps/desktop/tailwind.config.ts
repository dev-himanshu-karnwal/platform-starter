import type { Config } from 'tailwindcss';
import themePreset from '@platform/theme/tailwind';

const config: Config = {
  content: [
    './index.html',
    './src/renderer/**/*.{js,ts,jsx,tsx}',
    '../../packages/ui-web/src/**/*.{js,ts,jsx,tsx}',
  ],
  presets: [themePreset],
};

export default config;
