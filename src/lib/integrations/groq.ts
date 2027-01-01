import { serverEnv } from "./env";
import type { Property } from "@/lib/properties";

/** Groq model requested for later: GPT OSS 120B. */
export const GROQ_MODEL = "openai/gpt-oss-120b";

export function groqConfigured() {
  return Boolean(serverEnv("GROQ_API_KEY"));
}

export type GroqAnalysis = {
  source: "groq" | "studio";
  model?: string;
  summary: string;
  comments: string[];
};

function studioAnalysis(property: Property): GroqAnalysis {
  return {
    source: "studio",
    summary: property.analysis.summary,
    comments: property.analysis.comments,
  };
}

/**
 * Ready for Groq. Without GROQ_API_KEY returns the studio notes already on the ficha.
 * Never invents a fake model reply.
 */
export async function analyzePropertyWithGroq(property: Property): Promise<GroqAnalysis> {
  const key = serverEnv("GROQ_API_KEY");
  if (!key) return studioAnalysis(property);

  const prompt = [
    "Eres un analista inmobiliario breve y concreto. Español de España/Chile según el país.",
    "Devuelve JSON con keys summary (2 frases) y comments (array de 3 observaciones reales: ubicación, uso, riesgo).",
    "Sin marketing. Sin inventar datos que no estén en la ficha.",
    JSON.stringify({
      name: property.name,
      city: property.city,
      district: property.district,
      country: property.country,
      type: property.type,
      year: property.year,
      area: property.area,
      beds: property.beds,
      tagline: property.tagline,
      highlights: property.highlights,
    }),
  ].join("\n");

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 500,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) return studioAnalysis(property);

  const body = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = body.choices?.[0]?.message?.content ?? "";
  const jsonStart = text.indexOf("{");
  const jsonEnd = text.lastIndexOf("}");
  if (jsonStart < 0 || jsonEnd <= jsonStart) return studioAnalysis(property);

  try {
    const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as {
      summary?: string;
      comments?: string[];
    };
    if (!parsed.summary || !Array.isArray(parsed.comments) || parsed.comments.length === 0) {
      return studioAnalysis(property);
    }
    return {
      source: "groq",
      model: GROQ_MODEL,
      summary: parsed.summary,
      comments: parsed.comments.slice(0, 4).map(String),
    };
  } catch {
    return studioAnalysis(property);
  }
}
