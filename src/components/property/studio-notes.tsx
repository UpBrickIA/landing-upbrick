import { useState } from "react";
import { toast } from "sonner";
import { analyzeProperty } from "@/lib/analyze-property";
import type { Property, PropertyAnalysis } from "@/lib/properties";
import { Button } from "@/components/ui/button";

export function StudioNotes({ property }: { property: Property }) {
  const [notes, setNotes] = useState<PropertyAnalysis>(property.analysis);
  const [source, setSource] = useState<"studio" | "groq">("studio");
  const [pending, setPending] = useState(false);

  async function requestGroq() {
    setPending(true);
    try {
      const result = await analyzeProperty({ data: { id: property.id } });
      if (!result.ok) {
        toast("No se pudo leer la ficha");
        return;
      }
      setNotes({
        summary: result.analysis.summary,
        comments: result.analysis.comments,
      });
      setSource(result.analysis.source);
      if (result.analysis.source === "studio") {
        toast("Groq aún no está conectado", {
          description: "Se muestran las notas del estudio. El MCP queda listo para más adelante.",
        });
      } else {
        toast("Lectura Groq lista");
      }
    } catch {
      toast("No se pudo pedir la lectura");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-12 rounded-xl border border-line bg-surface p-6">
      <p className="text-xs tracking-brand uppercase text-gold">
        {source === "groq" ? "Lectura Groq" : "Notas del estudio"}
      </p>
      <h2 className="mt-2 font-display text-section">Comentario breve</h2>
      <p className="mt-4 text-sm leading-relaxed text-muted">{notes.summary}</p>
      <ul className="mt-5 grid gap-3">
        {notes.comments.map((item) => (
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
        {pending ? "Leyendo…" : "Pedir lectura Groq"}
      </Button>
    </div>
  );
}
