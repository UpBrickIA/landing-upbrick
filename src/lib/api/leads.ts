export type Lead = {
  id: string;
  at: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  propertyId?: string;
  source: string;
};

const leads: Lead[] = [];

export function addLead(input: Omit<Lead, "id" | "at">) {
  const lead: Lead = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    ...input,
  };
  leads.unshift(lead);
  return lead;
}

export function listLeads() {
  return leads.slice(0, 100);
}
