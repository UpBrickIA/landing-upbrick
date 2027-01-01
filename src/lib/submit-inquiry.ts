import { createServerFn } from "@tanstack/react-start";
import { addLead } from "@/lib/api/leads";
import { getSql } from "@/lib/db";
import { dispatchAutomationEvent } from "@/lib/integrations/automation";

const inquiryInput = (input: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  propertyId?: string;
  source?: string;
  details?: Record<string, string>;
}) => ({
  name: input.name.trim().slice(0, 120),
  email: input.email.trim().toLowerCase().slice(0, 200),
  phone: input.phone?.trim().slice(0, 40),
  message: input.message?.trim().slice(0, 2000),
  propertyId: input.propertyId?.trim().slice(0, 120),
  source: input.source?.trim().slice(0, 40) || "website",
  details: Object.fromEntries(
    Object.entries(input.details ?? {}).map(([key, value]) => [key.slice(0, 50), value.slice(0, 300)]),
  ),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .validator(inquiryInput)
  .handler(async ({ data }) => {
    if (!data.name || !data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
      return { ok: false as const, error: "invalid_input" };
    }

    let propertyId = data.propertyId;
    if (propertyId) {
      const sql = await getSql();
      const matches = await sql.query<{ id: string }>("select id from properties where id = $1", [propertyId]);
      if (matches.length === 0) propertyId = undefined;
    }
    const lead = await addLead({ ...data, propertyId });
    void dispatchAutomationEvent({
      type: data.source === "investors-landing" ? "investor_inquiry" : "contact_inquiry",
      inquiryId: lead.id,
      payload: { lead, details: data.details ?? {} },
    });
    return { ok: true as const };
  });
