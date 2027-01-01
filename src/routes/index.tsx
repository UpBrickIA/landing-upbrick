import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, Search } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import {
  COUNTRIES,
  PROPERTY_TYPES,
  citiesFor,
  properties,
  type CountryId,
  type PropertyType,
} from "@/lib/properties";
import { cn } from "@/lib/utils";
import { absoluteUrl, defaultDescription } from "@/lib/seo";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "UpBrick — Residencias de autor" },
      { name: "description", content: defaultDescription },
      { property: "og:title", content: "UpBrick — Residencias de autor" },
      { property: "og:description", content: defaultDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/") },
      { property: "og:image", content: absoluteUrl("/properties/atico-velazquez.jpg") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
});

function Home() {
  const { t, tx } = useLanguage();
  const [query, setQuery] = useState("");
  const [type, setType] = useState<PropertyType | "all">("all");
  const [country, setCountry] = useState<CountryId | "all">("all");
  const [city, setCity] = useState("all");
  const [beds, setBeds] = useState("all");

  const cityOptions = useMemo(() => citiesFor(country), [country]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      if (country !== "all" && p.country !== country) return false;
      if (type !== "all" && p.type !== type) return false;
      if (city !== "all" && p.city !== city) return false;
      if (beds !== "all" && p.beds < Number(beds)) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.city} ${p.district} ${p.tagline}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, type, city, beds, country]);

  const activeFilterCount = [
    country !== "all",
    city !== "all",
    beds !== "all",
    type !== "all",
    Boolean(query.trim()),
  ].filter(Boolean).length;

  function resetFilters() {
    setQuery("");
    setType("all");
    setCountry("all");
    setCity("all");
    setBeds("all");
  }

  return (
    <div>
      <section className="relative flex min-h-hero flex-col items-center justify-center overflow-hidden px-4 text-center">
        <ResponsiveImage
          src="/properties/atico-velazquez.jpg"
          alt="Interior luminoso de una residencia de autor en Madrid"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover outline outline-1 -outline-offset-1 outline-gold/10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/50 to-ink" />
        <img src="/logo.png" alt="UpBrick" className="relative h-36 w-auto sm:h-48 md:h-56" />
        <p className="relative mt-8 max-w-md text-xs tracking-brand uppercase text-gold">
          {t("privateCollection")}
        </p>
        <h1 className="relative mt-4 max-w-2xl font-display text-display text-paper">
          {t("authorResidences")}
        </h1>
        <p className="relative mt-4 max-w-lg text-sm text-muted sm:text-base">{t("homeIntro")}</p>
        <div className="relative mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#coleccion"
            className="flex min-h-12 items-center justify-center gap-2 bg-gold px-6 text-xs tracking-brand uppercase text-ink transition-colors duration-fast hover:bg-gold-deep"
          >
            {t("explore")}
            <ArrowDown className="size-4" />
          </a>
          <Link
            to="/contacto"
            className="flex min-h-12 items-center justify-center border border-gold/50 px-6 text-xs tracking-brand uppercase text-gold transition-colors duration-fast hover:border-gold hover:bg-gold/10 hover:text-paper"
          >
            {t("privateSearch")}
          </Link>
        </div>
        <div className="relative mt-10 flex items-center gap-3 text-xs text-paper/65">
          <span className="tabular-nums text-paper">14</span> {t("residences")}
          <span className="size-1 rounded-full bg-gold" />
          <span>{tx("España y Chile", "Spain and Chile")}</span>
          <span className="size-1 rounded-full bg-gold" />
          <span>{t("visits")}</span>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3 md:gap-12">
          <Quote n="01" title={t("selection")} body={t("selectionText")} />
          <Quote n="02" title={t("discretion")} body={t("discretionText")} />
          <Quote n="03" title={t("permanence")} body={t("permanenceText")} />
        </div>
      </section>

      <section id="coleccion" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-brand uppercase text-gold">{t("collectionLabel")}</p>
            <h2 className="mt-2 font-display text-title">{t("spainChile")}</h2>
          </div>
          <p className="max-w-sm text-sm text-muted">{t("collectionText")}</p>
        </div>

        <div className="sticky top-16 z-30 -mx-4 mt-10 border-y border-line bg-ink/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-2 overflow-x-auto pb-1">
              <Chip
                active={country === "all"}
                onClick={() => {
                  setCountry("all");
                  setCity("all");
                }}
              >
                {t("allCountries")}
              </Chip>
              {COUNTRIES.map((item) => (
                <Chip
                  key={item.id}
                  active={country === item.id}
                  onClick={() => {
                    setCountry(item.id);
                    setCity("all");
                  }}
                >
                  {item.id === "ES" ? tx("España", "Spain") : "Chile"}
                </Chip>
              ))}
            </div>
            {activeFilterCount > 0 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 shrink-0 text-xs tracking-brand uppercase text-gold transition-colors duration-fast hover:text-paper"
              >
                {t("clear")} ({activeFilterCount})
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-12">
          <label className="relative md:col-span-4">
            <span className="sr-only">{t("search")}</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search")}
              className="pl-10"
            />
          </label>
          <label className="md:col-span-3">
            <span className="sr-only">{t("allCities")}</span>
            <NativeSelect value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="all">{t("allCities")}</option>
              {cityOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </NativeSelect>
          </label>
          <label className="md:col-span-3">
            <span className="sr-only">{t("anySize")}</span>
            <NativeSelect value={beds} onChange={(e) => setBeds(e.target.value)}>
              <option value="all">{t("anySize")}</option>
              <option value="2">{t("beds2")}</option>
              <option value="3">{t("beds3")}</option>
              <option value="4">{t("beds4")}</option>
              <option value="5">{t("beds5")}</option>
            </NativeSelect>
          </label>
          <div className="flex items-center text-sm text-muted md:col-span-2 md:justify-end">
            <span className="tabular-nums">{filtered.length}</span>
            <span className="ml-1">{filtered.length === 1 ? t("residence") : t("residences")}</span>
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            {t("all")}
          </Chip>
          {PROPERTY_TYPES.map((t) => (
            <Chip key={t.id} active={type === t.id} onClick={() => setType(t.id)}>
              {tx(
                t.label,
                (
                  {
                    atico: "Penthouse",
                    villa: "Villa",
                    piso: "Apartment",
                    finca: "Country estate",
                    loft: "Loft",
                    casa: "House",
                  } as const
                )[t.id],
              )}
            </Chip>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 rounded-xl border border-line px-6 py-16 text-center">
            <p className="font-display text-section">{t("noMatches")}</p>
            <p className="mt-2 text-sm text-muted">{t("tryAnother")}</p>
            <Button variant="outline" className="mt-6" onClick={resetFilters}>
              {t("seeCollection")}
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-20">
          <div>
            <p className="text-xs tracking-brand uppercase text-gold">{t("process")}</p>
            <h2 className="mt-3 font-display text-title">{t("consideredSearch")}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {t("processText")}
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            <ProcessStep n="01" title={t("listen")} body={t("listenText")} />
            <ProcessStep n="02" title={t("select")} body={t("selectText")} />
            <ProcessStep n="03" title={t("accompany")} body={t("accompanyText")} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs tracking-brand uppercase text-gold">{t("studio")}</p>
            <h2 className="mt-3 font-display text-title">{t("notHere")}</h2>
            <p className="mt-3 text-sm text-muted sm:text-base">{t("notHereText")}</p>
          </div>
          <Button asChild>
            <Link to="/contacto">{t("talkToStudio")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

function Quote({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="text-xs tracking-brand uppercase text-gold">{n}</p>
      <h2 className="mt-3 font-display text-section">{title}</h2>
      <p className="mt-3 text-sm text-muted">{body}</p>
    </div>
  );
}

function ProcessStep({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="border-l border-gold/40 pl-5">
      <p className="text-xs tracking-brand uppercase text-gold">{n}</p>
      <h3 className="mt-3 font-display text-section">{title}</h3>
      <p className="mt-3 text-sm text-muted">{body}</p>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "min-h-11 shrink-0 rounded-md px-4 text-xs tracking-brand uppercase transition-colors duration-fast ease-out",
        active
          ? "bg-gold text-ink"
          : "border border-line text-muted hover:border-gold hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}
