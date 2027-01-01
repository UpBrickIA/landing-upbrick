import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { dispatchAutomationEvent } from "@/lib/integrations/automation";

const partnerInput = (input: {
  name: string;
  email: string;
  phone?: string;
  role: string;
  country?: string;
  website?: string;
  message?: string;
}) => ({
  name: input.name.trim().slice(0, 120),
  email: input.email.trim().toLowerCase().slice(0, 200),
  phone: input.phone?.trim().slice(0, 40),
  role: input.role.trim().slice(0, 80),
  country: input.country?.trim().slice(0, 80),
  website: input.website?.trim().slice(0, 240),
  message: input.message?.trim().slice(0, 2000),
});

export const submitPartnerApplication = createServerFn({ method: "POST" })
  .validator(partnerInput)
  .handler(async ({ data }) => {
    if (!data.name || !data.email || !/^\S+@\S+\.\S+$/.test(data.email) || !data.role) {
      return { ok: false as const, error: "invalid_input" };
    }
    const id = crypto.randomUUID();
    const sql = await getSql();
    await sql.query(
      `insert into partner_applications (id, name, email, phone, role, country, website, message)
       values ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [id, data.name, data.email, data.phone ?? null, data.role, data.country ?? null, data.website ?? null, data.message ?? null],
    );
    await dispatchAutomationEvent({
      type: "partner_application",
      payload: { application: { id, ...data } },
    });
    return { ok: true as const };
  });
