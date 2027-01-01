import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { submitInquiry } from "@/lib/submit-inquiry";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export function InvestorInquiryForm({ propertyId }: { propertyId?: string }) {
  const { tx } = useLanguage();
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const details = {
      purpose: String(form.get("purpose") ?? ""),
      budget: String(form.get("budget") ?? ""),
      market: String(form.get("market") ?? ""),
      timeline: String(form.get("timeline") ?? ""),
      financing: String(form.get("financing") ?? ""),
      experience: String(form.get("experience") ?? ""),
      taxResidence: String(form.get("taxResidence") ?? ""),
      management: String(form.get("management") ?? ""),
      exitPlan: String(form.get("exitPlan") ?? ""),
    };
    setPending(true);
    setError("");
    try {
      const result = await submitInquiry({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          message: String(form.get("message") ?? ""),
          source: "investors-landing",
          propertyId,
          details,
        },
      });
      if (!result.ok) throw new Error("invalid");
      setSent(true);
      trackEvent("investor_lead", { market: details.market, budget: details.budget });
      toast(tx("Perfil recibido", "Profile received"), {
        description: tx(
          "Prepararemos una primera conversación con contexto.",
          "We will prepare an initial conversation around your goals.",
        ),
      });
    } catch {
      setError(
        tx(
          "No hemos podido registrar sus respuestas. Puede escribirnos directamente y le atenderemos.",
          "We could not submit your answers. Contact us directly and we will assist you.",
        ),
      );
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        <p className="text-xs tracking-brand uppercase text-gold">
          {tx("Siguiente paso", "Next step")}
        </p>
        <h2 className="mt-3 font-display text-section">
          {tx("Empezamos por su contexto.", "We start with your context.")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {tx(
            "Hemos recibido su perfil. Revisaremos mercado, presupuesto y horizonte antes de proponerle una conversación.",
            "We have received your profile. We will review your market, budget and timeline before arranging a conversation.",
          )}
        </p>
      </div>
    );
  }

  return (
    <form
      id="investor-form"
      onSubmit={onSubmit}
      className="rounded-xl border border-line bg-surface p-6 sm:p-8"
    >
      <p className="text-xs tracking-brand uppercase text-gold">
        {tx("Primera conversación", "First conversation")}
      </p>
      <h2 className="mt-3 font-display text-section">
        {tx("Cuéntenos qué quiere construir", "Tell us what you want to build")}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {tx(
          "Cinco minutos para entender su objetivo. Sin compromiso y sin enviarle un catálogo automático.",
          "Five minutes to understand your goals. No commitment and no automated catalogue.",
        )}
      </p>
      <div className="mt-7 grid gap-4">
        <Field label={tx("Nombre", "Name")} name="name" required autoComplete="name" />
        <Field
          label={tx("Email", "Email")}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          label={tx("Teléfono / WhatsApp", "Phone / WhatsApp")}
          name="phone"
          type="tel"
          autoComplete="tel"
        />
        <SelectField
          label={tx(
            "¿Qué quiere hacer con la propiedad?",
            "What would you like to do with the property?",
          )}
          name="purpose"
          required
          options={[
            ["vivir", tx("Vivir en ella", "Live in it")],
            ["invertir", tx("Invertir y obtener renta", "Invest and earn rental income")],
            ["ambos", tx("Combinar uso y renta", "Combine personal use and rental income")],
          ]}
        />
        <SelectField
          label={tx("Presupuesto de inversión", "Investment budget")}
          name="budget"
          required
          options={[
            ["<150k", tx("Hasta 150.000 €", "Up to €150,000")],
            ["150-300k", "€150,000–€300,000"],
            ["300-500k", "€300,000–€500,000"],
            ["500k+", tx("Más de 500.000 €", "Over €500,000")],
          ]}
        />
        <SelectField
          label={tx("Mercado de interés", "Market of interest")}
          name="market"
          required
          options={[
            ["chile", "Chile"],
            ["peru", tx("Perú", "Peru")],
            ["ambos", tx("Chile y Perú", "Chile and Peru")],
            ["orientar", tx("Necesito orientación", "I need guidance")],
          ]}
        />
        <SelectField
          label={tx("Horizonte de compra", "Purchase timeline")}
          name="timeline"
          required
          options={[
            ["0-3", tx("0–3 meses", "0–3 months")],
            ["3-6", tx("3–6 meses", "3–6 months")],
            ["6-12", tx("6–12 meses", "6–12 months")],
            ["explorar", tx("Aún estoy explorando", "I am still exploring")],
          ]}
        />
        <SelectField
          label={tx("¿Cómo financiaría la operación?", "How would you finance the purchase?")}
          name="financing"
          options={[
            ["capital", tx("Capital propio", "Own funds")],
            ["mixto", tx("Capital + financiación", "Own funds + financing")],
            ["financing", tx("Financiación por definir", "Financing to be determined")],
            ["orientar", tx("Necesito orientación", "I need guidance")],
          ]}
        />
        <SelectField
          label={tx("Experiencia inversora", "Investment experience")}
          name="experience"
          options={[
            ["first", tx("Primera inversión inmobiliaria", "First property investment")],
            ["owner", tx("Ya tengo propiedades", "I already own property")],
            ["professional", tx("Inversor profesional", "Professional investor")],
          ]}
        />
        <SelectField
          label={tx("Residencia fiscal principal", "Primary tax residence")}
          name="taxResidence"
          required
          options={[
            ["spain", "Spain"],
            ["france", "France"],
            ["germany", "Germany"],
            ["italy", "Italy"],
            ["other-eu", tx("Otro país europeo", "Another European country")],
            ["other", tx("Fuera de Europa", "Outside Europe")],
          ]}
        />
        <SelectField
          label={tx("¿Cómo quiere operar el activo?", "How would you like to manage the property?")}
          name="management"
          options={[
            ["managed", tx("Gestión profesional delegada", "Professional management")],
            ["self", tx("Gestionarlo personalmente", "Self-manage")],
            ["decide", tx("Aún por definir", "To be determined")],
          ]}
        />
        <SelectField
          label={tx("¿Cómo imagina la salida?", "What is your exit strategy?")}
          name="exitPlan"
          options={[
            ["rent", tx("Renta a largo plazo", "Long-term rental")],
            ["hybrid", tx("Uso + renta", "Personal use + rental")],
            ["sale", tx("Venta en 5–10 años", "Sale in 5–10 years")],
            ["open", tx("Todavía no lo sé", "I am not sure yet")],
          ]}
        />
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("¿Hay algo importante que debamos saber?", "Is there anything else we should know?")}
          <Textarea
            name="message"
            rows={4}
            placeholder={tx(
              "Residencia fiscal, ciudad preferida, tipo de renta…",
              "Tax residence, preferred city, rental strategy…",
            )}
          />
        </label>
        <Button type="submit" size="wide">
          {pending ? tx("Enviando…", "Sending…") : tx("Solicitar orientación", "Request guidance")}
        </Button>
        {error ? (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted">
          {tx(
            "La información se utilizará únicamente para preparar esta conversación. No sustituye asesoramiento legal, fiscal o financiero.",
            "We will use this information only to prepare this conversation. It is not legal, tax or financial advice.",
          )}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  ...props
}: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
      {label}
      <Input name={name} {...props} />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[][];
  required?: boolean;
}) {
  const { tx } = useLanguage();
  return (
    <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
      {label}
      <NativeSelect name={name} required={required} defaultValue="">
        <option value="" disabled>
          {tx("Seleccione una opción", "Select an option")}
        </option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </NativeSelect>
    </label>
  );
}
