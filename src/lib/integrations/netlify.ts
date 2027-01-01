import { serverEnv } from "./env";

/**
 * Netlify deploy adapter — ready, unused until NETLIFY_AUTH_TOKEN exists.
 * MCP config lives in /mcp.json (disabled).
 */
export function netlifyConfigured() {
  return Boolean(serverEnv("NETLIFY_AUTH_TOKEN") || serverEnv("NETLIFY_ACCESS_TOKEN"));
}

export function netlifyToken() {
  return serverEnv("NETLIFY_AUTH_TOKEN") ?? serverEnv("NETLIFY_ACCESS_TOKEN");
}

export async function netlifyTriggerBuild(siteId?: string) {
  const token = netlifyToken();
  const id = siteId ?? serverEnv("NETLIFY_SITE_ID");
  if (!token || !id) {
    throw new Error("Netlify no está conectado todavía");
  }
  const buildHook = serverEnv("NETLIFY_BUILD_HOOK");
  if (buildHook) {
    return fetch(buildHook, { method: "POST" });
  }
  return fetch(`https://api.netlify.com/api/v1/sites/${id}/builds`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}
