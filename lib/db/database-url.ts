const LOCAL_DATABASE_URL =
  "postgresql://campaignpilot:campaignpilot@localhost:5432/campaignpilot?schema=public";

export function resolveDatabaseUrl() {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  if (process.env.VERCEL) {
    throw new Error("DATABASE_URL must be configured for Vercel deployments.");
  }

  return LOCAL_DATABASE_URL;
}
