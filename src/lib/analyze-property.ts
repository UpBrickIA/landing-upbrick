import { createServerFn } from "@tanstack/react-start";
import { analyzePropertyWithGroq } from "@/lib/integrations/groq";
import { getProperty } from "@/lib/properties";

export const analyzeProperty = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    const property = getProperty(data.id);
    if (!property) return { ok: false as const, error: "not_found" };
    const analysis = await analyzePropertyWithGroq(property);
    return { ok: true as const, analysis };
  });
