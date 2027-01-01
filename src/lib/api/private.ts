import { serverEnv } from "@/lib/integrations/env";
import { isWorkspacePreview } from "@/lib/env.server";

export const PREVIEW_API_KEY = "upbrick_preview_key";

export function configuredApiKey() {
  return serverEnv("UPBRICK_API_KEY") ?? (isWorkspacePreview() ? PREVIEW_API_KEY : undefined);
}

export function corsHeaders() {
  const origin = serverEnv("UPBRICK_CORS_ORIGIN") ?? "*";
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, X-UpBrick-Key",
    "Access-Control-Max-Age": "86400",
  };
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: corsHeaders() });
}

export function readApiKey(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const bearer = header.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  const custom = request.headers.get("x-upbrick-key")?.trim();
  return bearer || custom || undefined;
}

export function requireApiKey(request: Request) {
  const expected = configuredApiKey();
  if (!expected) {
    return json(
      { error: "api_unconfigured", message: "La API privada aún no tiene clave." },
      503,
    );
  }
  const provided = readApiKey(request);
  if (!provided || provided !== expected) {
    return json(
      { error: "unauthorized", message: "Falta o no coincide la clave de UpBrick." },
      401,
    );
  }
  return null;
}
