/** Server-only env reads. Never prefix these with VITE_ — they must stay off the client. */
export function serverEnv(key: string): string | undefined {
  const value = process.env[key]?.trim();
  return value || undefined;
}

export function integrationFlags() {
  return {
    privateApi: Boolean(serverEnv("UPBRICK_API_KEY")),
    peer: Boolean(serverEnv("UPBRICK_PEER_API_URL")),
    supabase: Boolean(serverEnv("SUPABASE_URL") && serverEnv("SUPABASE_SERVICE_ROLE_KEY")),
    netlify: Boolean(serverEnv("NETLIFY_AUTH_TOKEN") || serverEnv("NETLIFY_ACCESS_TOKEN")),
    groq: Boolean(serverEnv("GROQ_API_KEY")),
    maps: Boolean(serverEnv("GOOGLE_MAPS_API_KEY")),
    n8n: Boolean(serverEnv("N8N_WEBHOOK_URL")),
  };
}
