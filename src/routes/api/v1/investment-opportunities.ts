import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { investorProperties } from "@/lib/investor-properties";

export const Route = createFileRoute("/api/v1/investment-opportunities")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      GET: async ({ request }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        const url = new URL(request.url);
        const country = url.searchParams.get("country")?.toLowerCase();
        const items = investorProperties.filter((property) => !country || property.country.toLowerCase() === country);
        return json({ items, count: items.length, dataSource: "demo" });
      },
    },
  },
});
