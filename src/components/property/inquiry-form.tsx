import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { whatsappHref } from "@/lib/contact";
import { submitInquiry } from "@/lib/submit-inquiry";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export function InquiryForm({
  propertyName,
  propertyId,
}: {
  propertyName?: string;
  propertyId?: string;
}) {
  const { tx } = useLanguage();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name || submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const result = await submitInquiry({
        data: {
          name,
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          message: String(data.get("message") ?? ""),
          propertyId,
        },
      });
      if (!result.ok) throw new Error("invalid");
      setSent(true);
      trackEvent("generate_lead", {
        property_id: propertyId,
        form: propertyId ? "property" : "contact",
      });
      toast(tx("Solicitud registrada", "Request received"), {
        description: tx(
          "Un asesor de UpBrick se pondrá en contacto.",
          "A UpBrick adviser will be in touch.",
        ),
      });
    } catch {
      setError(
        tx(
          "No hemos podido registrar la solicitud. Escríbanos por WhatsApp y le atenderemos directamente.",
          "We could not submit your request. Message us on WhatsApp and we will assist you directly.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-xs tracking-brand uppercase text-gold">{tx("Recibido", "Received")}</p>
        <h3 className="mt-2 font-display text-section">{tx("Gracias", "Thank you")}</h3>
        <p className="mt-2 text-sm text-muted">
          {propertyName
            ? tx(
                `Hemos anotado su interés en ${propertyName}. Le escribiremos para concertar una visita privada.`,
                `We have noted your interest in ${propertyName}. We will contact you to arrange a private viewing.`,
              )
            : tx(
                "Hemos anotado su interés. Le escribiremos para concertar una conversación.",
                "We have noted your interest. We will contact you to arrange a conversation.",
              )}
        </p>
      </div>
    );
  }

  const wa = propertyName
    ? whatsappHref(
        tx(
          `Hola, les escribo desde UpBrick. Me interesa ${propertyName}.`,
          `Hello, I am contacting UpBrick. I am interested in ${propertyName}.`,
        ),
      )
    : undefined;

  return (
    <form
      id="inquiry-form"
      onSubmit={onSubmit}
      className="rounded-xl border border-line bg-surface p-6"
    >
      <p className="text-xs tracking-brand uppercase text-gold">
        {tx("Visita privada", "Private viewing")}
      </p>
      <h3 className="mt-2 font-display text-section">
        {tx("Solicitar información", "Request information")}
      </h3>
      <p className="mt-2 text-sm text-muted">
        {propertyName
          ? tx(
              `Cuéntenos cómo prefiere conocer ${propertyName}.`,
              `Tell us how you would like to view ${propertyName}.`,
            )
          : tx(
              "Cuéntenos qué busca. Le responderemos en horario de estudio.",
              "Tell us what you are looking for. We will reply during studio hours.",
            )}
      </p>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("Nombre", "Name")}
          <Input name="name" required autoComplete="name" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("Email", "Email")}
          <Input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("Teléfono", "Phone")}
          <Input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          {tx("Mensaje", "Message")}
          <Textarea
            name="message"
            rows={4}
            placeholder={
              propertyName
                ? tx(`Me interesa ${propertyName}…`, `I am interested in ${propertyName}…`)
                : tx("Busco una residencia en…", "I am looking for a residence in…")
            }
          />
        </label>
        <Button type="submit" size="wide">
          {submitting ? tx("Enviando…", "Sending…") : tx("Enviar solicitud", "Send request")}
        </Button>
        {error ? (
          <p className="text-sm text-red-300" role="alert">
            {error}
          </p>
        ) : null}
        <WhatsAppButton
          href={wa}
          label={tx("O escribir por WhatsApp", "Or message us on WhatsApp")}
          className="inline-flex min-h-11 items-center justify-center gap-2 text-sm text-gold hover:text-paper"
        />
      </div>
    </form>
  );
}
