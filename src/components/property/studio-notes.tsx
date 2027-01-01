import { useState } from "react";
import { toast } from "sonner";
import { analyzeProperty } from "@/lib/analyze-property";
import type { Property, PropertyAnalysis } from "@/lib/properties";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import { propertyCopyEnglish } from "@/lib/property-copy-en";

export function StudioNotes({ property }: { property: Property }) {
  const { language, tx } = useLanguage();
  const [notes, setNotes] = useState<PropertyAnalysis>(property.analysis);
  const [source, setSource] = useState<"studio" | "groq">("studio");
  const [pending, setPending] = useState(false);
  const englishAnalysis = propertyCopyEnglish[property.id]?.analysis;
  const visibleNotes =
    source === "studio" && language === "en" && englishAnalysis ? englishAnalysis : notes;

  async function requestGroq() {
    setPending(true);
    try {
      const result = await analyzeProperty({ data: { id: property.id } });
      if (!result.ok) {
        toast(tx("No se pudo leer la ficha", "Could not load the property notes"));
        return;
      }
      setNotes({
        summary: result.analysis.summary,
        comments: result.analysis.comments,
      });
      setSource(result.analysis.source);
      if (result.analysis.source === "studio") {
        toast(tx("Groq aún no está conectado", "Groq is not connected yet"), {
          description: tx(
            "Se muestran las notas del estudio. El MCP queda listo para más adelante.",
            "Showing the studio notes for now. The connector is ready for later.",
          ),
        });
      } else {
        toast(tx("Lectura Groq lista", "Groq analysis ready"));
      }
    } catch {
      toast(tx("No se pudo pedir la lectura", "Could not request the analysis"));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-12 rounded-xl border border-line bg-surface p-6">
      <p className="text-xs tracking-brand uppercase text-gold">
        {source === "groq"
          ? tx("Lectura Groq", "Groq analysis")
          : tx("Notas del estudio", "Studio notes")}
      </p>
      <h2 className="mt-2 font-display text-section">{tx("Comentario breve", "A brief note")}</h2>
      <p className="mt-4 text-sm leading-relaxed text-muted">{visibleNotes.summary}</p>
      <ul className="mt-5 grid gap-3">
        {visibleNotes.comments.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-paper/90">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
            {item}
          </li>
        ))}
      </ul>
      <Button
        type="button"
        variant="outline"
        className="mt-6"
        disabled={pending}
        onClick={requestGroq}
      >
        {pending ? tx("Leyendo…", "Analysing…") : tx("Pedir lectura Groq", "Request Groq analysis")}
      </Button>
    </div>
  );
}
