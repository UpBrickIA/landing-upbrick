import { serverEnv } from "./env";

/**
 * Maps adapter — the live map uses OpenStreetMap + Leaflet (no key).
 * Google Maps MCP is ready in /mcp.json for later.
 */
export function googleMapsConfigured() {
  return Boolean(serverEnv("GOOGLE_MAPS_API_KEY"));
}

export const MAP_PROVIDER = "leaflet-osm" as const;

export function mapsStatus() {
  return {
    live: MAP_PROVIDER,
    googleReady: googleMapsConfigured(),
  };
}
