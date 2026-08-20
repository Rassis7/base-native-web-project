export const env = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  posthogKey: process.env.EXPO_PUBLIC_POSTHOG_KEY,
};