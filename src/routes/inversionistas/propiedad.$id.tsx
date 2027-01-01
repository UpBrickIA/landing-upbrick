import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CircleAlert, ShieldCheck } from "lucide-react";
import { InvestorInquiryForm } from "@/components/investor/investor-inquiry-form";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { investorCopyEnglish, investorProperties } from "@/lib/investor-properties";
import { absoluteUrl } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/inversionistas/propiedad/$id")({
  component: InvestorPropertyPage,
  head: ({ params }) => {
    const property = investorProperties.find((item) => item.id === params.id);
    return {
      meta: [
        {
          title: property
            ? `${property.name} · Dossier de inversión — UpBrick`
            : "Dossier de inversión — UpBrick",
        },
        {
          name: "description",
          content: property?.summary || "Dossier de inversión inmobiliaria de UpBrick.",
        },
        { property: "og:title", content: property?.name || "Dossier de inversión — UpBrick" },
        {
          property: "og:image",
          content: absoluteUrl(property?.image || "/properties/atico-vitacura.jpg"),
        },
      ],
      links: [{ rel: "canonical", href: absoluteUrl(`/inversionistas/propiedad/${params.id}`) }],
    };
  },
});

function InvestorPropertyPage() {
  const { id } = Route.useParams();
  const { language, tx } = useLanguage();
  const property = investorProperties.find((item) => item.id === id);
  if (!property) return <NotFound />;

  const profile = property.investment;
  const englishCopy = investorCopyEnglish[property.id];
  const grossAnnual = profile.monthlyRent * 12 * profile.occupancy;
  const netAnnual = grossAnnual * (1 - profile.managementFee) - profile.annualCosts;
  const totalEntry = profile.eurReference * (1 + profile.acquisitionCosts);
  const netYield = netAnnual / totalEntry;

  return (
    <article>
      <div className="relative bg-surface">
        <ResponsiveImage
          src={property.image}
          alt={`${property.name}, ${property.city}`}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="aspect-video w-full object-cover md:aspect-cinema"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
          <Link
            to="/inversionistas"
            className="inline-flex min-h-11 items-center gap-2 border border-gold/50 bg-ink/75 px-4 text-xs tracking-brand uppercase text-gold backdrop-blur-sm hover:bg-ink"
          >
            <ArrowLeft className="size-4" /> {tx("Inversionistas", "Investors")}
          </Link>
          <span className="bg-ink/80 px-3 py-2 text-[10px] tracking-brand uppercase text-gold">
            {tx("Ejemplo ficticio", "Fictional example")}
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="text-xs tracking-brand uppercase text-gold">
            {property.country === "Perú" ? tx("Perú", "Peru") : property.country} ·{" "}
            {tx(
              property.type,
              property.id === "santiago-renta-01"
                ? "Residential rental"
                : property.id === "lima-urbana-02"
                  ? "Urban residential"
                  : "Second home",
            )}
          </p>
          <h1 className="mt-3 font-display text-title">{property.name}</h1>
          <p className="mt-2 text-muted">{property.city}</p>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-paper/90">
            {tx(property.summary, englishCopy.summary)}
          </p>

          <section className="mt-12" aria-labelledby="numbers-title">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Lectura financiera", "Financial overview")}
            </p>
            <h2 id="numbers-title" className="mt-3 font-display text-section">
              {tx("La inversión en una mirada", "The investment at a glance")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Metric
                label={tx("Precio de referencia", "Reference price")}
                value={formatEur(profile.eurReference, language)}
                detail={`${formatLocal(profile.localPrice, profile.localCurrency, language)} · ${tx("tipo", "rate")} ${profile.fxRate}`}
              />
              <Metric
                label={tx("Entrada estimada", "Estimated entry cost")}
                value={formatEur(totalEntry, language)}
                detail={`${tx("Incluye", "Includes")} ${percent(profile.acquisitionCosts, language)} ${tx("de costes de compra", "in acquisition costs")}`}
              />
              <Metric
                label={tx("Renta mensual", "Monthly rent")}
                value={formatLocal(profile.monthlyRent, profile.localCurrency, language)}
                detail={`${percent(profile.occupancy, language)} ${tx("de ocupación prevista", "estimated occupancy")}`}
              />
              <Metric
                label={tx("Rentabilidad neta orientativa", "Indicative net yield")}
                value={percent(netYield, language)}
                detail={tx(
                  "Después de gestión y costes anuales",
                  "After management and annual costs",
                )}
              />
            </div>
          </section>

          <section className="mt-12" aria-labelledby="scenarios-title">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Escenarios", "Scenarios")}
            </p>
            <h2 id="scenarios-title" className="mt-3 font-display text-section">
              {tx("No hay una única rentabilidad", "There is no single return")}
            </h2>
            <div className="mt-6 grid gap-4">
              {profile.scenarios.map((scenario) => {
                const annual = profile.monthlyRent * 12 * scenario.occupancy;
                const net = annual * (1 - profile.managementFee) - scenario.annualCosts;
                const scenarioIndex = profile.scenarios.indexOf(scenario);
                const translated = englishCopy.scenarios[scenarioIndex];
                return (
                  <div
                    key={scenario.name}
                    className="grid gap-3 border-b border-line pb-4 sm:grid-cols-[1fr_auto] sm:items-center"
                  >
                    <div>
                      <p className="font-display text-lg text-paper">
                        {tx(scenario.name, translated.name)}
                      </p>
                      <p className="text-sm text-muted">{tx(scenario.note, translated.note)}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-gold">
                        {percent(net / totalEntry, language)} {tx("neto", "net")}
                      </p>
                      <p className="text-xs text-muted">
                        {tx("salida a", "exit in")} {scenario.exitYears} {tx("años", "years")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            className="mt-12 grid gap-4 sm:grid-cols-2"
            aria-label={tx("Controles de la inversión", "Investment checks")}
          >
            <Review
              title={tx("Revisión legal", "Legal review")}
              status={tx(profile.legalStatus, "Fictional · review pending")}
            />
            <Review
              title={tx("Revisión fiscal", "Tax review")}
              status={tx(profile.taxStatus, "Fictional · review pending")}
            />
          </section>

          <div className="mt-10 flex gap-3 border-l-2 border-gold px-5 text-sm leading-relaxed text-muted">
            <CircleAlert className="mt-1 size-4 shrink-0 text-gold" />
            <p>
              {tx(
                "Los números son ficticios y orientativos. El tipo de cambio, la renta, la ocupación y los costes deben actualizarse con fuentes verificadas antes de tomar una decisión.",
                "All figures are fictional and indicative. Exchange rates, rent, occupancy and costs must be updated with verified sources before making a decision.",
              )}
            </p>
          </div>

          <section className="mt-12" aria-labelledby="checks-title">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Siguiente validación", "Next validation")}
            </p>
            <h2 id="checks-title" className="mt-3 font-display text-section">
              {tx("Antes de reservar", "Before reserving")}
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-paper/90">
              {[
                tx(
                  "Confirmar titularidad, cargas y permisos con abogado local",
                  "Verify title, liens and permits with local counsel",
                ),
                tx(
                  "Definir residencia fiscal, estructura de compra y obligaciones de declaración",
                  "Confirm tax residence, purchase structure and filing obligations",
                ),
                tx(
                  "Cotizar financiación, seguro, gestión, vacancia y responsabilidad civil",
                  "Price financing, insurance, management, vacancy and liability cover",
                ),
                tx(
                  "Documentar origen de fondos y beneficiarios efectivos",
                  "Document source of funds and beneficial owners",
                ),
                tx(
                  "Acordar estrategia de renta y salida con supuestos revisados",
                  "Agree rental and exit strategies using reviewed assumptions",
                ),
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <div className="mb-4 flex items-center gap-3 text-xs tracking-brand uppercase text-gold">
            <ShieldCheck className="size-4" />{" "}
            {tx("Dossier preparado para revisión", "Dossier prepared for review")}
          </div>
          <InvestorInquiryForm propertyId={property.id} />
          <Link
            to="/inversionistas"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs tracking-brand uppercase text-gold hover:text-paper"
            onClick={() => trackEvent("investor_back_to_market", { property_id: property.id })}
          >
            {tx("Volver a oportunidades", "Back to opportunities")}{" "}
            <ArrowRight className="size-4" />
          </Link>
        </aside>
      </div>
    </article>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="text-xs tracking-brand uppercase text-muted">{label}</p>
      <p className="mt-3 font-display text-section text-gold tabular-nums">{value}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{detail}</p>
    </div>
  );
}

function Review({ title, status }: { title: string; status: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="text-xs tracking-brand uppercase text-muted">{title}</p>
      <p className="mt-3 text-sm text-gold">{status}</p>
    </div>
  );
}

function formatEur(value: number, language: string) {
  return new Intl.NumberFormat(language === "en" ? "en-IE" : "es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}
function formatLocal(value: number, currency: string, language: string) {
  return new Intl.NumberFormat(language === "en" ? "en-IE" : "es-ES", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
function percent(value: number, language: string) {
  return new Intl.NumberFormat(language === "en" ? "en-IE" : "es-ES", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value);
}

function NotFound() {
  const { tx } = useLanguage();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs tracking-brand uppercase text-gold">
        {tx("Dossier no encontrado", "Dossier not found")}
      </p>
      <h1 className="mt-3 font-display text-title">
        {tx("Esta oportunidad no está disponible.", "This opportunity is not available.")}
      </h1>
      <Link
        to="/inversionistas"
        className="mt-8 inline-flex min-h-11 items-center gap-2 bg-gold px-5 text-xs tracking-brand uppercase text-ink"
      >
        {tx("Volver a inversionistas", "Back to investors")}
      </Link>
    </div>
  );
}
