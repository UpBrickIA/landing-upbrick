import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { investorProperties } from "@/lib/investor-properties";

export const Route = createFileRoute("/api/v1/investment-opportunities/$id")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      GET: async ({ request, params }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        const item = investorProperties.find((property) => property.id === params.id);
        return item ? json({ item, dataSource: "demo" }) : json({ error: "not_found" }, 404);
      },
    },
  },
});
