import { serverEnv } from "./env";

/**
 * Outbound client for the other private app.
 * Set UPBRICK_PEER_API_URL + UPBRICK_PEER_API_KEY when that app is ready.
 */
export function peerConfigured() {
  return Boolean(serverEnv("UPBRICK_PEER_API_URL") && serverEnv("UPBRICK_PEER_API_KEY"));
}

export async function fetchPeerJson<T>(path: string, init?: RequestInit): Promise<T | null> {
  const base = serverEnv("UPBRICK_PEER_API_URL");
  const key = serverEnv("UPBRICK_PEER_API_KEY");
  if (!base || !key) return null;

  const url = `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  if (!res.ok) return null;
  return (await res.json()) as T;
}

export async function pullPeerListings() {
  return fetchPeerJson<unknown[]>("properties");
}
