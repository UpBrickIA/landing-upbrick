import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { whatsappHref } from "@/lib/contact";

export function InquiryForm({
  propertyName,
}: {
  propertyName?: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) return;
    setSent(true);
    toast("Solicitud registrada", {
      description: "Un asesor de UpBrick se pondrá en contacto.",
    });
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-xs tracking-brand uppercase text-gold">Recibido</p>
        <h3 className="mt-2 font-display text-section">Gracias</h3>
        <p className="mt-2 text-sm text-muted">
          Hemos anotado su interés
          {propertyName ? ` en ${propertyName}` : ""}. Le escribiremos para concertar una visita
          privada.
        </p>
      </div>
    );
  }

  const wa = propertyName
    ? whatsappHref(`Hola, les escribo desde UpBrick. Me interesa ${propertyName}.`)
    : undefined;

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-surface p-6">
      <p className="text-xs tracking-brand uppercase text-gold">Visita privada</p>
      <h3 className="mt-2 font-display text-section">Solicitar información</h3>
      <p className="mt-2 text-sm text-muted">
        {propertyName
          ? `Cuéntenos cómo prefiere conocer ${propertyName}.`
          : "Cuéntenos qué busca. Le responderemos en horario de estudio."}
      </p>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          Nombre
          <Input name="name" required autoComplete="name" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          Email
          <Input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          Teléfono
          <Input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="grid gap-2 text-xs tracking-brand uppercase text-muted">
          Mensaje
          <Textarea
            name="message"
            rows={4}
            placeholder={propertyName ? `Me interesa ${propertyName}…` : "Busco una residencia en…"}
          />
        </label>
        <Button type="submit" size="wide">
          Enviar solicitud
        </Button>
        <WhatsAppButton
          href={wa}
          label="O escribir por WhatsApp"
          className="inline-flex min-h-11 items-center justify-center gap-2 text-sm text-gold hover:text-paper"
        />
      </div>
    </form>
  );
}
