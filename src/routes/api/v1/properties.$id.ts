import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { getProperty, publicProperty } from "@/lib/properties";

export const Route = createFileRoute("/api/v1/properties/$id")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      GET: async ({ request, params }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        const property = getProperty(params.id);
        if (!property) return json({ error: "not_found" }, 404);
        return json({ item: publicProperty(property) });
      },
    },
  },
});
