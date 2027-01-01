import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { PartnerApplicationForm } from "@/components/partners/partner-application-form";
import { absoluteUrl } from "@/lib/seo";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/colaboradores")({
  component: PartnersPage,
  head: () => ({
    meta: [
      { title: "Colaboradores y asociados — UpBrick" },
      {
        name: "description",
        content:
          "Postula para colaborar con UpBrick como abogado, notario, asesor fiscal, gestor de inversión o especialista local.",
      },
      { property: "og:title", content: "Colaboradores y asociados — UpBrick" },
      { property: "og:url", content: absoluteUrl("/colaboradores") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/colaboradores") }],
  }),
});

function PartnersPage() {
  const { tx } = useLanguage();
  const roles = [
    tx(
      "Abogados y notarios con experiencia inmobiliaria",
      "Lawyers and notaries with real-estate experience",
    ),
    tx("Asesores fiscales y patrimoniales", "Tax and wealth advisers"),
    tx("Gestores de inversión y property managers", "Investment managers and property managers"),
    tx(
      "Banca, financiación, seguros y especialistas locales",
      "Banking, finance, insurance and local specialists",
    ),
  ];
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
      <div className="lg:col-span-5">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-xs tracking-brand uppercase text-gold hover:text-paper"
        >
          <ArrowLeft className="size-4" /> {tx("Volver a UpBrick", "Back to UpBrick")}
        </Link>
        <p className="mt-12 text-xs tracking-brand uppercase text-gold">
          {tx("Red UpBrick", "UpBrick network")}
        </p>
        <h1 className="mt-3 font-display text-title">
          {tx(
            "Colaborar también es cuidar la decisión.",
            "Collaboration helps protect the decision.",
          )}
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          {tx(
            "Trabajamos con profesionales que aportan criterio local, rigor documental y una experiencia clara para clientes que compran desde Europa.",
            "We work with professionals who bring local insight, documentary rigour and a clear experience for clients buying from Europe.",
          )}
        </p>
        <ul className="mt-8 grid gap-4 text-sm text-paper/90">
          {roles.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-gold" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 border-l-2 border-gold px-4 text-sm leading-relaxed text-muted">
          {tx(
            "Verificamos licencias, referencias y alcance profesional antes de incorporar a un asociado en una operación.",
            "We verify licences, references and professional scope before involving an associate in a transaction.",
          )}
        </p>
      </div>
      <div className="lg:col-span-7">
        <PartnerApplicationForm />
      </div>
    </section>
  );
}
