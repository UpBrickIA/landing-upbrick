import { serverEnv } from "./env";

/**
 * Supabase adapter — ready, unused until SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY exist.
 * MCP config lives in /mcp.json (disabled). Do not call this from the UI yet.
 */
export function supabaseConfigured() {
  return Boolean(serverEnv("SUPABASE_URL") && serverEnv("SUPABASE_SERVICE_ROLE_KEY"));
}

export function supabaseConfig() {
  if (!supabaseConfigured()) return null;
  return {
    url: serverEnv("SUPABASE_URL")!,
    // Service role stays server-only. Anon key is optional for later client reads.
    hasServiceRole: true,
    hasAnon: Boolean(serverEnv("SUPABASE_ANON_KEY")),
  };
}

export async function supabaseFetch(path: string, init?: RequestInit) {
  const url = serverEnv("SUPABASE_URL");
  const key = serverEnv("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) {
    throw new Error("Supabase no está conectado todavía");
  }
  return fetch(`${url.replace(/\/$/, "")}/rest/v1/${path.replace(/^\//, "")}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
}
