const LOCAL_DATABASE_URL =
  "postgresql://campaignpilot:campaignpilot@localhost:5432/campaignpilot?schema=public";

export function hasConfiguredDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function resolveDatabaseUrl() {
  return process.env.DATABASE_URL?.trim() || LOCAL_DATABASE_URL;
}
