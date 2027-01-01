import { createFileRoute } from "@tanstack/react-router";
import { addLead } from "@/lib/api/leads";
import { corsHeaders, json, requireApiKey } from "@/lib/api/private";
import { fetchPeerJson, peerConfigured } from "@/lib/integrations/peer";

export const Route = createFileRoute("/api/v1/leads")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders() }),
      POST: async ({ request }) => {
        const denied = requireApiKey(request);
        if (denied) return denied;
        let body: Record<string, unknown> = {};
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return json({ error: "invalid_json" }, 400);
        }
        const name = String(body.name ?? "").trim();
        const email = String(body.email ?? "").trim();
        if (!name || !email) {
          return json({ error: "invalid_lead", message: "name y email son obligatorios." }, 400);
        }
        const lead = await addLead({
          name,
          email,
          phone: body.phone ? String(body.phone) : undefined,
          message: body.message ? String(body.message) : undefined,
          propertyId: body.propertyId ? String(body.propertyId) : undefined,
          source: String(body.source ?? "peer"),
        });
        if (peerConfigured() && body.forward !== false) {
          await fetchPeerJson("leads", {
            method: "POST",
            body: JSON.stringify(lead),
          });
        }
        return json({ item: lead }, 201);
      },
    },
  },
});
