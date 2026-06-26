const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';
const appName = process.env.EXPO_PUBLIC_APP_NAME ?? 'Platform';

export const env = {
  EXPO_PUBLIC_API_URL: apiUrl,
  EXPO_PUBLIC_APP_NAME: appName,
} as const;
