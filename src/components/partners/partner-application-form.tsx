import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { submitPartnerApplication } from "@/lib/submit-partner-application";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export function PartnerApplicationForm() {
  const { tx } = useLanguage();
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const result = await submitPartnerApplication({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          role: String(form.get("role") ?? ""),
          country: String(form.get("country") ?? ""),
          website: String(form.get("website") ?? ""),
          message: String(form.get("message") ?? ""),
        },
      });
      if (!result.ok) throw new Error("invalid");
      setSent(true);
      trackEvent("partner_application", { role: String(form.get("role") ?? "") });
      toast(tx("Postulación recibida", "Application received"), {
        description: tx(
          "Revisaremos su perfil y le contactaremos.",
          "We will review your profile and get in touch.",
        ),
      });
    } catch {
      setError(
        tx(
          "No hemos podido registrar la postulación. Escríbanos directamente a hola@upbrick.es.",
          "We could not submit your application. Email us directly at hola@upbrick.es.",
        ),
      );
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-xs tracking-brand uppercase text-gold">{tx("Recibido", "Received")}</p>
        <h2 className="mt-3 font-display text-section">
          {tx("Gracias por presentarse.", "Thank you for introducing yourself.")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {tx(
            "Guardaremos su información para revisar posibles colaboraciones en los mercados donde trabajamos.",
            "We will keep your information to review potential collaborations in our markets.",
          )}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-surface p-6 sm:p-8">
      <p className="text-xs tracking-brand uppercase text-gold">
        {tx("Red profesional", "Professional network")}
      </p>
      <h2 className="mt-3 font-display text-section">
        {tx("Postula para colaborar", "Apply to collaborate")}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {tx(
          "Buscamos profesionales locales rigurosos para acompañar operaciones en España, Chile y Perú.",
          "We work with trusted local professionals supporting property transactions in Spain, Chile and Peru.",
        )}
      </p>
      <div className="mt-7 grid gap-4">
        <Field
          label={tx("Nombre / despacho", "Name / firm")}
          name="name"
          required
          autoComplete="organization"
        />
        <Field
          label={tx("Email profesional", "Professional email")}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field label={tx("Teléfono", "Phone")} name="phone" type="tel" autoComplete="tel" />
        <SelectField
          label={tx("Área de colaboración", "Area of expertise")}
          name="role"
          required
          options={[
            ["abogado", tx("Abogado inmobiliario", "Real estate lawyer")],
            ["notario", tx("Notario / escribano", "Notary")],
            ["fiscal", tx("Asesor fiscal", "Tax adviser")],
            ["gestor", tx("Gestor de inversiones", "Investment manager")],
            ["property", "Property manager"],
            ["financing", tx("Financiación / banca", "Finance / banking")],
            ["insurance", tx("Seguros", "Insurance")],
            ["other", tx("Otra especialidad", "Other specialty")],
          ]}
        />
        <Field
          label={tx("País / ciudad", "Country / city")}
          name="country"
          autoComplete="address-level2"
        />
        <Field
          label={tx("Web o perfil profesional", "Website or professional profile")}
          name="website"
          type="url"
          placeholder="https://"
        />
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("Cuéntenos cómo puede aportar", "Tell us how you can contribute")}
          <Textarea
            name="message"
            rows={5}
            required
            placeholder={tx(
              "Experiencia, licencias, mercados, idiomas y tipo de colaboración…",
              "Experience, licences, markets, languages and preferred collaboration…",
            )}
          />
        </label>
        <Button type="submit" size="wide">
          {pending ? tx("Enviando…", "Sending…") : tx("Enviar postulación", "Submit application")}
        </Button>
        {error ? (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted">
          {tx(
            "La postulación no garantiza incorporación. Verificaremos credenciales y referencias antes de presentar colaboradores a clientes.",
            "Applying does not guarantee acceptance. We verify credentials and references before introducing partners to clients.",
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
