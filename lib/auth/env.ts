const DEMO_AUTH_SECRET =
  "campaignpilot-ai-demo-session-secret-for-public-portfolio-mode";

export function getAuthSecret() {
  const configuredSecret =
    process.env.NEXTAUTH_SECRET?.trim() || process.env.AUTH_SECRET?.trim();

  if (configuredSecret) {
    return configuredSecret;
  }

  if (!process.env.DATABASE_URL?.trim()) {
    return DEMO_AUTH_SECRET;
  }

  return undefined;
}
