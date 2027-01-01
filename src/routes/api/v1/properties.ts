import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { properties, publicProperty } from "@/lib/properties";

export const Route = createFileRoute("/api/v1/properties")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      GET: async ({ request }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        const url = new URL(request.url);
        const country = url.searchParams.get("country");
        const city = url.searchParams.get("city");
        const list = properties.filter((p) => {
          if (country && p.country !== country) return false;
          if (city && p.city !== city) return false;
          return true;
        });
        return json({
          items: list.map(publicProperty),
          count: list.length,
        });
      },
    },
  },
});
