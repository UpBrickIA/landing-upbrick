import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bath, BedDouble, Calendar, Heart, Maximize2, Share2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { InquiryForm } from "@/components/property/inquiry-form";
import { StudioNotes } from "@/components/property/studio-notes";
import { PropertyMap } from "@/components/map/property-map";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { whatsappForProperty } from "@/lib/contact";
import { useFavorites } from "@/lib/favorites";
import { formatArea, formatPropertyPrice, getProperty, typeLabel } from "@/lib/properties";
import { cn } from "@/lib/utils";
import { absoluteUrl, defaultDescription } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { useLanguage } from "@/lib/i18n";
import { propertyCopyEnglish } from "@/lib/property-copy-en";

export const Route = createFileRoute("/propiedad/$id")({
  component: PropertyPage,
  head: ({ params }) => {
    const property = getProperty(params.id);
    const title = property ? `${property.name} — UpBrick` : "Residencia — UpBrick";
    const description = property?.tagline || defaultDescription;
    const image = property?.images[0] || "/properties/atico-velazquez.jpg";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: absoluteUrl(image) },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: absoluteUrl(`/propiedad/${params.id}`) }],
    };
  },
});

function PropertyPage() {
  const { id } = Route.useParams();
  const property = getProperty(id);
  const { has, toggle } = useFavorites();
  const { tx } = useLanguage();
  const [active, setActive] = useState(0);
  const pins = useMemo(() => (property ? [property] : []), [property]);

  useEffect(() => {
    if (property) {
      trackEvent("view_property", { property_id: property.id, city: property.city });
    }
  }, [property]);

  if (!property) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-xs tracking-brand uppercase text-gold">Error</p>
        <h1 className="mt-3 font-display text-title">
          {tx("Residencia no encontrada", "Residence not found")}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {tx(
            "Esta referencia no forma parte de la colección actual.",
            "This listing is not part of the current collection.",
          )}
        </p>
        <Button asChild className="mt-8">
          <Link to="/">{tx("Volver a la colección", "Back to the collection")}</Link>
        </Button>
      </div>
    );
  }

  const saved = has(property.id);
  const image = property.images[active] ?? property.images[0];
  const englishCopy = propertyCopyEnglish[property.id];
  const shareTitle = property.name;
  const propertyId = property.id;

  async function share() {
    const url = window.location.href;
    trackEvent("share_property", { property_id: propertyId });
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast(tx("Enlace copiado", "Link copied"));
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        toast(tx("Enlace copiado", "Link copied"));
      } catch {
        toast(tx("No se pudo compartir", "Could not share"));
      }
    }
  }

  return (
    <article>
      <div className="relative bg-surface">
        <ResponsiveImage
          src={image}
          alt={`${property.name}, ${property.district}, ${property.city}`}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="aspect-video w-full object-cover md:aspect-cinema outline outline-1 -outline-offset-1 outline-gold/15"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <Button variant="outline" asChild className="bg-ink/70 backdrop-blur-sm">
            <Link to="/">
              <ArrowLeft className="size-4" />
              {tx("Colección", "Collection")}
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="compact"
              className="bg-ink/70 backdrop-blur-sm"
              onClick={share}
              aria-label={tx("Compartir", "Share")}
            >
              <Share2 className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="compact"
              className="bg-ink/70 backdrop-blur-sm"
              onClick={() => {
                toggle(propertyId);
                trackEvent(saved ? "remove_favorite" : "add_favorite", { property_id: propertyId });
              }}
              aria-pressed={saved}
              aria-label={
                saved
                  ? tx("Quitar de favoritos", "Remove from favorites")
                  : tx("Guardar", "Save to favorites")
              }
            >
              <Heart className={cn("size-4", saved && "fill-gold text-gold")} />
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-4 sm:px-6">
        {property.images.map((src, index) => (
          <button
            key={src + index}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "size-20 shrink-0 overflow-hidden rounded-md transition-shadow duration-fast",
              index === active
                ? "shadow-border-hover"
                : "shadow-border opacity-70 hover:opacity-100",
            )}
            aria-label={tx(
              `Foto ${index + 1} de ${property.images.length}`,
              `Photo ${index + 1} of ${property.images.length}`,
            )}
            aria-pressed={index === active}
          >
            <ResponsiveImage
              src={src}
              alt={`${property.name}, fotografía ${index + 1}`}
              sizes="80px"
              loading="lazy"
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="text-xs tracking-brand uppercase text-gold">
            {property.ref} ·{" "}
            {tx(
              typeLabel(property.type),
              (
                {
                  atico: "Penthouse",
                  villa: "Villa",
                  piso: "Apartment",
                  finca: "Country estate",
                  loft: "Loft",
                  casa: "House",
                } as const
              )[property.type],
            )}
          </p>
          <h1 className="mt-3 font-display text-title">{property.name}</h1>
          <p className="mt-2 text-muted">
            {property.district}, {property.city} ·{" "}
            {property.country === "ES" ? tx("España", "Spain") : "Chile"}
          </p>
          <p className="mt-6 font-display text-section text-gold tabular-nums">
            {formatPropertyPrice(property)}
          </p>
          <p className="mt-6 max-w-prose text-lg italic text-paper/90 font-display">
            {tx(property.tagline, englishCopy.tagline)}
          </p>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
            {tx(property.description, englishCopy.description)}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Spec
              icon={Maximize2}
              label={tx("Superficie", "Area")}
              value={formatArea(property.area)}
            />
            <Spec
              icon={BedDouble}
              label={tx("Dormitorios", "Bedrooms")}
              value={String(property.beds)}
            />
            <Spec icon={Bath} label={tx("Baños", "Bathrooms")} value={String(property.baths)} />
            <Spec icon={Calendar} label={tx("Año", "Year built")} value={String(property.year)} />
          </dl>

          <a
            href="#inquiry-form"
            className="mt-8 inline-flex min-h-11 items-center justify-center bg-gold px-6 text-xs tracking-brand uppercase text-ink transition-colors duration-fast hover:bg-gold-deep"
            onClick={() => trackEvent("property_cta_click", { property_id: property.id })}
          >
            {tx("Solicitar visita privada", "Request a private viewing")}
          </a>

          <h2 className="mt-12 font-display text-section">
            {tx("La casa, en breve", "The residence at a glance")}
          </h2>
          <ul className="mt-4 grid gap-3">
            {property.highlights.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm text-paper/90">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                {tx(item, englishCopy.highlights[index])}
              </li>
            ))}
          </ul>

          <StudioNotes property={property} />
        </div>

        <aside className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs tracking-brand uppercase text-gold">
            {tx("¿La vemos en persona?", "Would you like to see it in person?")}
          </p>
          <InquiryForm propertyId={property.id} propertyName={property.name} />
          <WhatsAppButton
            href={whatsappForProperty(property.name, property.ref)}
            label={tx("Escribir por WhatsApp", "Message us on WhatsApp")}
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-gold/40 px-5 text-sm text-gold transition-colors duration-fast hover:border-gold hover:bg-gold/10"
          />
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <p className="text-xs tracking-brand uppercase text-gold">{tx("Ubicación", "Location")}</p>
        <h2 className="mt-2 font-display text-section">
          {property.district}, {property.city}
        </h2>
        <div className="mt-6 h-map">
          <PropertyMap properties={pins} selectedId={property.id} className="size-full" />
        </div>
      </div>
    </article>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Maximize2;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface px-4 py-4">
      <Icon className="size-4 text-gold" />
      <dt className="mt-3 text-xs tracking-brand uppercase text-muted">{label}</dt>
      <dd className="mt-1 text-sm tabular-nums text-paper">{value}</dd>
    </div>
  );
}
