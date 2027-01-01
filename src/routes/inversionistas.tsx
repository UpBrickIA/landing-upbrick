import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check, Globe2, Scale, ShieldCheck, TrendingUp } from "lucide-react";
import { InvestorInquiryForm } from "@/components/investor/investor-inquiry-form";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { Button } from "@/components/ui/button";
import { investorProperties } from "@/lib/investor-properties";
import { absoluteUrl } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/inversionistas")({
  component: InvestorsPage,
  head: () => ({
    meta: [
      { title: "UpBrick Inversionistas — Invertir en LatAm desde Europa" },
      {
        name: "description",
        content:
          "Acompañamiento para invertir en propiedades de Chile y Perú desde Europa, con criterio, contexto local y una estrategia clara.",
      },
      { property: "og:title", content: "UpBrick Inversionistas" },
      {
        property: "og:description",
        content: "Propiedades y acompañamiento para invertir en Chile y Perú desde Europa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/inversionistas") },
      { property: "og:image", content: absoluteUrl("/properties/atico-vitacura.jpg") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/inversionistas") }],
  }),
});

function InvestorsPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname !== "/inversionistas") return <Outlet />;
  return <InvestorsLanding />;
}

function InvestorsLanding() {
  const { tx } = useLanguage();
  return (
    <div>
      <section className="relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:min-h-[calc(100dvh-4rem)] lg:py-28">
        <ResponsiveImage
          src="/properties/atico-vitacura.jpg"
          alt="Vista interior de una propiedad residencial en Chile"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/90 via-ink/75 to-ink" />
        <div className="mx-auto grid max-w-6xl items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs tracking-brand uppercase text-gold">
              UpBrick {tx("Inversionistas", "Investors")} · Europe → LatAm
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-display text-paper">
              {tx("Invertir lejos. Decidir con contexto.", "Invest far away. Decide with context.")}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {tx(
                "Accedemos a oportunidades residenciales en Chile y Perú para inversores europeos que buscan una estrategia comprensible, un equipo local y una decisión bien acompañada.",
                "We source residential opportunities in Chile and Peru for European investors seeking a clear strategy, a local team and thoughtful guidance throughout the decision.",
              )}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#investor-form"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-6 text-xs tracking-brand uppercase text-ink transition-colors duration-fast hover:bg-gold-deep"
                onClick={() => trackEvent("investor_cta_click", { location: "hero" })}
              >
                {tx("Diseñar mi estrategia", "Build my strategy")} <ArrowRight className="size-4" />
              </a>
              <Link
                to="/"
                className="inline-flex min-h-12 items-center justify-center border border-gold/50 px-6 text-xs tracking-brand uppercase text-gold transition-colors duration-fast hover:border-gold hover:bg-gold/10"
              >
                {tx("Ver colección residencial", "Explore the residential collection")}
              </Link>
            </div>
            <div className="mt-14 grid max-w-2xl grid-cols-3 gap-5 border-t border-line pt-5 text-xs text-muted">
              <span>
                <strong className="block font-display text-2xl text-paper">2</strong>
                {tx("mercados iniciales", "initial markets")}
              </span>
              <span>
                <strong className="block font-display text-2xl text-paper">1</strong>
                {tx("interlocutor europeo", "European point of contact")}
              </span>
              <span>
                <strong className="block font-display text-2xl text-paper">0</strong>
                {tx("catálogos automáticos", "automated catalogues")}
              </span>
            </div>
          </div>
          <div className="hidden border-l border-gold/30 pl-7 lg:col-span-4 lg:block">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Principio UpBrick", "The UpBrick principle")}
            </p>
            <p className="mt-4 font-display text-section text-paper">
              {tx(
                "No vendemos metros cuadrados. Construimos decisiones que puedan sostenerse a cinco años.",
                "We do not sell square metres. We help shape decisions that stand up over a five-year horizon.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs tracking-brand uppercase text-gold">
            {tx("La propuesta", "Our approach")}
          </p>
          <h2 className="mt-3 font-display text-title">
            {tx(
              "Una inversión transfronteriza necesita más que una buena foto.",
              "Cross-border investment takes more than a good photograph.",
            )}
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Principle
            icon={Globe2}
            title={tx("Contexto local", "Local context")}
            text={tx(
              "Traducimos barrios, demanda, regulación y operación a una lectura útil desde Europa.",
              "We make neighbourhoods, demand, regulation and operations understandable from Europe.",
            )}
          />
          <Principle
            icon={TrendingUp}
            title={tx("Tesis antes que inventario", "Thesis before listings")}
            text={tx(
              "Definimos objetivo, horizonte, riesgo y renta esperada antes de enseñar propiedades.",
              "We define objectives, time horizon, risk and target income before presenting properties.",
            )}
          />
          <Principle
            icon={ShieldCheck}
            title={tx("Acompañamiento", "Guided execution")}
            text={tx(
              "Coordinamos due diligence, profesionales locales, compra y gestión posterior.",
              "We coordinate due diligence, local professionals, the purchase and ongoing management.",
            )}
          />
        </div>
      </section>

      <section className="border-y border-line bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-brand uppercase text-gold">
                {tx("Mercados iniciales", "Initial markets")}
              </p>
              <h2 className="mt-3 font-display text-title">
                {tx(
                  "Chile y Perú, con los pies en el terreno.",
                  "Chile and Peru, grounded in local knowledge.",
                )}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {tx(
                "La selección real se incorporará después de definir la tesis y verificar cada activo.",
                "Verified opportunities will be added once the investment thesis is defined and each asset has been reviewed.",
              )}
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {investorProperties.map((property) => (
              <InvestorCard key={property.id} property={property} />
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">
            *{" "}
            {tx(
              "Todas las propiedades mostradas son ejemplos ficticios para validar la experiencia. No representan oportunidades disponibles ni proyecciones garantizadas.",
              "All properties shown are fictional examples for demonstrating the experience. They are not available opportunities or guaranteed projections.",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Antes de comprar", "Before you buy")}
            </p>
            <h2 className="mt-3 font-display text-title">
              {tx("Lo que revisaremos juntos.", "What we will review together.")}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {tx(
                "Cada operación necesita asesoramiento local. Esta guía es un punto de partida, no asesoramiento legal, fiscal ni financiero.",
                "Every transaction requires local advice. This guide is a starting point, not legal, tax or financial advice.",
              )}
            </p>
          </div>
          <div className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
            <LegalCard
              icon={Scale}
              title={tx("Titularidad y cargas", "Title and encumbrances")}
              text={tx(
                "Estudio de títulos, gravámenes, permisos, comunidad, vendedor y uso permitido del inmueble.",
                "Review of title, liens, permits, owners' association, seller and permitted property use.",
              )}
            />
            <LegalCard
              icon={TrendingUp}
              title={tx("Fiscalidad", "Tax")}
              text={tx(
                "Impuestos de compra, renta, venta, residencia fiscal europea, doble imposición y obligaciones de declaración.",
                "Purchase, rental and sale taxes; European tax residence; double taxation and filing obligations.",
              )}
            />
            <LegalCard
              icon={ShieldCheck}
              title={tx("Costes reales", "True costs")}
              text={tx(
                "Notaría, registro, abogado, gestoría, cambio de divisa, seguros, vacancia, mantenimiento y gestión.",
                "Notary, registration, legal and administrative fees, currency conversion, insurance, vacancy, maintenance and management.",
              )}
            />
            <LegalCard
              icon={Globe2}
              title={tx("Operación a distancia", "Remote ownership")}
              text={tx(
                "Cuenta bancaria, poderes, firma, administración del alquiler, reporting y salida de la inversión.",
                "Banking, powers of attorney, signing, rental management, reporting and investment exit.",
              )}
            />
          </div>
        </div>
        <div className="mt-12 border-l-2 border-gold px-5 text-sm leading-relaxed text-muted">
          <strong className="text-paper">{tx("Orientación inicial:", "Initial guidance:")}</strong>{" "}
          {tx(
            "en Chile pueden existir gastos de notaría, inscripción, asesoría y eventuales impuestos asociados al tipo de inmueble; en Perú debe revisarse, entre otros, el impuesto de alcabala y sus excepciones. La tributación final depende del activo, la estructura de compra y la residencia fiscal del inversor. Lo confirmaremos con profesionales habilitados antes de cualquier oferta.",
            "in Chile, costs may include notary, registration, advisory fees and taxes depending on the property; in Peru, the alcabala transfer tax and its exemptions should be reviewed. Final tax treatment depends on the asset, purchase structure and investor's tax residence. Qualified professionals must confirm this before any offer.",
          )}
        </div>
      </section>

      <section className="border-y border-line bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Una decisión completa", "The whole picture")}
            </p>
            <h2 className="mt-3 font-display text-title">
              {tx(
                "Miramos la inversión desde la compra hasta la salida.",
                "We assess the investment from acquisition through exit.",
              )}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {tx(
                "Estos son los riesgos y responsabilidades que incorporaremos a cada análisis antes de recomendar una operación.",
                "These are the risks and responsibilities we will include in every analysis before recommending a transaction.",
              )}
            </p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            <RiskTopic
              title={tx("Divisa y retorno", "Currency and returns")}
              text={tx(
                "Modelaremos la exposición EUR/CLP/PEN, escenarios de devaluación, conversión de rentas y sensibilidad del retorno real.",
                "We will model EUR/CLP/PEN exposure, depreciation scenarios, rental conversion and sensitivity of real returns.",
              )}
            />
            <RiskTopic
              title={tx("Alquiler y vacancia", "Rental and vacancy")}
              text={tx(
                "Estimaremos demanda, meses sin ocupación, mantenimiento, selección de inquilinos, administración y reporting desde Europa.",
                "We will estimate demand, vacancy periods, maintenance, tenant selection, management and reporting from Europe.",
              )}
            />
            <RiskTopic
              title={tx("Salida y liquidez", "Exit and liquidity")}
              text={tx(
                "Definiremos horizonte, costes de venta, profundidad del mercado, comprador probable y escenarios de salida antes de comprar.",
                "Before purchase, we will define the time horizon, sale costs, market depth, likely buyer and exit scenarios.",
              )}
            />
            <RiskTopic
              title={tx("Patrimonio y sucesión", "Wealth and succession")}
              text={tx(
                "Revisaremos estructura de titularidad, herencia, beneficiarios y coordinación con el asesor patrimonial del inversor.",
                "We will review ownership structure, inheritance, beneficiaries and coordination with the investor's wealth adviser.",
              )}
            />
            <RiskTopic
              title={tx("KYC, AML y origen de fondos", "KYC, AML and source of funds")}
              text={tx(
                "La operación estará sujeta a identificación, verificación de beneficiarios y justificación del origen lícito de los fondos.",
                "The transaction will require identity checks, beneficial-owner verification and evidence of the lawful source of funds.",
              )}
            />
            <RiskTopic
              title={tx("Seguros y responsabilidad", "Insurance and liability")}
              text={tx(
                "Consideraremos seguro del inmueble, responsabilidad civil, daños, impagos y coberturas necesarias según el uso.",
                "We will consider property and liability insurance, damage, non-payment and cover required for the intended use.",
              )}
            />
            <RiskTopic
              title={tx("Financiación no residente", "Non-resident financing")}
              text={tx(
                "Compararemos capital propio, financiación local y estructuras mixtas, incluyendo garantías, tipo de interés y costes de no residente.",
                "We will compare equity, local financing and mixed structures, including collateral, interest rates and non-resident costs.",
              )}
            />
            <RiskTopic
              title={tx("Fiscalidad europea", "European tax treatment")}
              text={tx(
                "La residencia fiscal cambiará el tratamiento de rentas, ganancias y declaraciones. No aplicaremos una respuesta única para toda Europa.",
                "Tax residence affects income, gains and filing requirements. There is no single answer for all of Europe.",
              )}
            />
            <RiskTopic
              title={tx("Abogado y fiscalista local", "Local lawyer and tax adviser")}
              text={tx(
                "Antes de reservar o firmar, un abogado y un asesor fiscal habilitados validarán títulos, impuestos, contrato y estructura.",
                "Before any reservation or signature, qualified legal and tax advisers will validate title, taxes, contract and structure.",
              )}
            />
          </div>
          <div className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-4">
            <Step
              number="01"
              title={tx("Perfil", "Profile")}
              text={tx(
                "Objetivo, residencia fiscal y presupuesto.",
                "Objectives, tax residence and budget.",
              )}
            />
            <Step
              number="02"
              title={tx("Tesis", "Thesis")}
              text={tx("Mercado, divisa, renta y salida.", "Market, currency, income and exit.")}
            />
            <Step
              number="03"
              title={tx("Validación", "Validation")}
              text={tx(
                "Legal, fiscal, financiera y operativa.",
                "Legal, tax, financial and operational.",
              )}
            />
            <Step
              number="04"
              title={tx("Decisión", "Decision")}
              text={tx("Solo entonces, oferta y compra.", "Only then: offer and purchase.")}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-brand uppercase text-gold">
              {tx("Primer paso", "First step")}
            </p>
            <h2 className="mt-3 font-display text-title">
              {tx(
                "Empecemos por su perfil, no por una propiedad.",
                "Let's start with your profile, not a property.",
              )}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {tx(
                "Con sus respuestas prepararemos una primera conversación y le diremos qué necesitamos validar.",
                "Your answers will help us prepare an initial conversation and identify what needs validation.",
              )}
            </p>
          </div>
          <div className="lg:col-span-7">
            <InvestorInquiryForm />
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs tracking-brand uppercase text-gold">
            {tx("¿Busca una residencia?", "Looking for a residence?")}
          </p>
          <p className="mt-2 font-display text-section">
            {tx(
              "Explore la colección privada de UpBrick.",
              "Explore UpBrick's private collection.",
            )}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/">
            {tx("Ir a la colección", "Browse the collection")} <ArrowRight className="size-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}

function Principle({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Globe2;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-xl border border-line bg-surface p-6">
      <Icon className="size-5 text-gold" />
      <h3 className="mt-6 font-display text-section">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
    </article>
  );
}

function LegalCard({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Scale;
  title: string;
  text: string;
}) {
  return (
    <article className="border-b border-line pb-5">
      <Icon className="size-4 text-gold" />
      <h3 className="mt-4 font-display text-section">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </article>
  );
}

function InvestorCard({ property }: { property: (typeof investorProperties)[number] }) {
  const { language, tx } = useLanguage();
  const copy = investorCardEnglish[property.id];
  const summary = tx(property.summary, copy.summary);
  const highlights = property.highlights.map((item, index) => tx(item, copy.highlights[index]));
  const type = tx(property.type, copy.type);
  const price =
    language === "en"
      ? `${tx("Desde", "From")} ${new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(property.investment.eurReference)}`
      : property.price;
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-ink">
      <div className="relative aspect-video">
        <ResponsiveImage
          src={property.image}
          alt={`${property.name}, ${tx("ejemplo de inversión en", "investment example in")} ${property.city}`}
          sizes="(min-width: 1024px) 33vw, 100vw"
          loading="lazy"
          className="size-full object-cover"
        />
        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-2 text-[10px] tracking-brand uppercase text-gold">
          {tx("Ejemplo ficticio", "Fictional example")}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs tracking-brand uppercase text-gold">
          {property.country === "Perú" ? tx("Perú", "Peru") : property.country} · {type}
        </p>
        <h3 className="mt-3 font-display text-section">{property.name}</h3>
        <p className="mt-1 text-sm text-muted">{property.city}</p>
        <p className="mt-5 text-sm leading-relaxed text-muted">{summary}</p>
        <div className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
          <span className="text-paper">{price}</span>
          <span className="text-gold">{tx(property.yield, copy.yield)}</span>
          {highlights.map((item) => (
            <span key={item} className="flex gap-2 text-xs text-muted">
              <Check className="mt-0.5 size-3 text-gold" />
              {item}
            </span>
          ))}
        </div>
        <Link
          to="/inversionistas/propiedad/$id"
          params={{ id: property.id }}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs tracking-brand uppercase text-gold hover:text-paper"
        >
          {tx("Ver dossier de inversión", "View investment dossier")}{" "}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

const investorCardEnglish: Record<
  string,
  { type: string; summary: string; yield: string; highlights: string[] }
> = {
  "santiago-renta-01": {
    type: "Residential rental",
    summary:
      "Compact units close to services, universities and transport, designed for stable rental demand.",
    yield: "Indicative net yield 4.8–5.4%",
    highlights: [
      "Accessible entry price",
      "Optional rental management",
      "Fictional example · not available",
    ],
  },
  "lima-urbana-02": {
    type: "Urban residential",
    summary: "A home-scale residence in a market with local demand and corporate rental potential.",
    yield: "Indicative net yield 5.1–6.0%",
    highlights: [
      "Established neighbourhood",
      "5–7 year horizon",
      "Fictional example · not available",
    ],
  },
  "valparaiso-renta-03": {
    type: "Second home",
    summary:
      "A hybrid strategy: limited personal use combined with professionally managed short-term rental.",
    yield: "Indicative net yield 4.2–5.0%",
    highlights: [
      "Personal use + rental",
      "Seasonal operation",
      "Fictional example · not available",
    ],
  },
};

function RiskTopic({ title, text }: { title: string; text: string }) {
  return (
    <article className="border-t border-gold/40 pt-4">
      <h3 className="font-display text-section">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </article>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div>
      <p className="text-xs tracking-brand text-gold">{number}</p>
      <h3 className="mt-3 font-display text-section">{title}</h3>
      <p className="mt-2 text-sm text-muted">{text}</p>
    </div>
  );
}
