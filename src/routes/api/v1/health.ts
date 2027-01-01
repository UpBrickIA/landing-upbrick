import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { integrationFlags } from "@/lib/integrations/env";
import { GROQ_MODEL } from "@/lib/integrations/groq";
import { MAP_PROVIDER } from "@/lib/integrations/maps";

export const Route = createFileRoute("/api/v1/health")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      GET: async ({ request }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        const flags = integrationFlags();
        return json({
          ok: true,
          app: "UpBrick",
          map: MAP_PROVIDER,
          groqModel: GROQ_MODEL,
          integrations: flags,
          mcp: "disabled",
        });
      },
    },
  },
});
