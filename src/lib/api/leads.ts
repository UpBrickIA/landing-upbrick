import { getSql } from "@/lib/db";

export type Lead = {
  id: string;
  at: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  propertyId?: string;
  source: string;
  details?: Record<string, string>;
};

export async function addLead(input: Omit<Lead, "id" | "at">) {
  const lead: Lead = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    ...input,
  };
  const sql = await getSql();
  await sql.query(
    `insert into inquiries (id, name, email, phone, message, property_id, source, details, created_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [lead.id, lead.name, lead.email, lead.phone ?? null, lead.message ?? null, lead.propertyId ?? null, lead.source, JSON.stringify(lead.details ?? {}), lead.at],
  );
  return lead;
}

export async function listLeads() {
  const sql = await getSql();
  const rows = await sql.query<{
    id: string;
    created_at: string;
    name: string;
    email: string;
    phone: string | null;
    message: string | null;
    property_id: string | null;
    source: string;
  }>(
    `select id, created_at, name, email, phone, message, property_id, source
     from inquiries order by created_at desc limit 100`,
  );
  return rows.map((row) => ({
    id: row.id,
    at: row.created_at,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    message: row.message ?? undefined,
    propertyId: row.property_id ?? undefined,
    source: row.source,
  }));
}
