import { getSql } from "@/lib/db";
import { serverEnv } from "@/lib/integrations/env";

type AutomationEvent = {
  type: "investor_inquiry" | "contact_inquiry" | "partner_application";
  inquiryId?: string;
  payload: Record<string, unknown>;
};

export function n8nConfigured() {
  return Boolean(serverEnv("N8N_WEBHOOK_URL"));
}

export async function dispatchAutomationEvent(event: AutomationEvent) {
  const sql = await getSql();
  const id = crypto.randomUUID();
  await sql.query(
    `insert into automation_events (id, event_type, inquiry_id, payload)
     values ($1, $2, $3, $4)`,
    [id, event.type, event.inquiryId ?? null, JSON.stringify(event.payload)],
  );

  const webhook = serverEnv("N8N_WEBHOOK_URL");
  if (!webhook) return { queued: true, sent: false };

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(serverEnv("N8N_WEBHOOK_SECRET")
          ? { "X-UpBrick-Webhook-Secret": serverEnv("N8N_WEBHOOK_SECRET")! }
          : {}),
      },
      body: JSON.stringify({ id, ...event }),
    });
    const responseCode = response.status;
    await sql.query(
      `update automation_events set status = $1, response_code = $2, sent_at = now() where id = $3`,
      [response.ok ? "sent" : "failed", responseCode, id],
    );
    return { queued: true, sent: response.ok };
  } catch (error) {
    await sql.query(
      `update automation_events set status = 'failed', error_message = $1 where id = $2`,
      [error instanceof Error ? error.message.slice(0, 500) : "unknown_error", id],
    );
    return { queued: true, sent: false };
  }
}
