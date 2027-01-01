import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bath, BedDouble, Calendar, Heart, Maximize2, Share2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { InquiryForm } from "@/components/property/inquiry-form";
import { StudioNotes } from "@/components/property/studio-notes";
import { PropertyMap } from "@/components/map/property-map";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { whatsappForProperty } from "@/lib/contact";
import { useFavorites } from "@/lib/favorites";
import { formatArea, formatPropertyPrice, getProperty, typeLabel, countryLabel } from "@/lib/properties";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/propiedad/$id")({
  component: PropertyPage,
});

function PropertyPage() {
  const { id } = Route.useParams();
  const property = getProperty(id);
  const { has, toggle } = useFavorites();
  const [active, setActive] = useState(0);
  const pins = useMemo(() => (property ? [property] : []), [property]);

  if (!property) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-xs tracking-brand uppercase text-gold">Error</p>
        <h1 className="mt-3 font-display text-title">Residencia no encontrada</h1>
        <p className="mt-3 text-sm text-muted">
          Esta referencia no forma parte de la colección actual.
        </p>
        <Button asChild className="mt-8">
          <Link to="/">Volver a la colección</Link>
        </Button>
      </div>
    );
  }

  const saved = has(property.id);
  const image = property.images[active] ?? property.images[0];
  const shareTitle = property.name;
  const propertyId = property.id;

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        toast("Enlace copiado");
      } catch {
        toast("No se pudo compartir");
      }
    }
  }

  return (
    <article>
      <div className="relative bg-surface">
        <img
          src={image}
          alt={property.name}
          className="aspect-video w-full object-cover md:aspect-cinema outline outline-1 -outline-offset-1 outline-gold/15"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <Button variant="outline" asChild className="bg-ink/70 backdrop-blur-sm">
            <Link to="/">
              <ArrowLeft className="size-4" />
              Colección
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="compact"
              className="bg-ink/70 backdrop-blur-sm"
              onClick={share}
              aria-label="Compartir"
            >
              <Share2 className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="compact"
              className="bg-ink/70 backdrop-blur-sm"
              onClick={() => toggle(propertyId)}
              aria-pressed={saved}
              aria-label={saved ? "Quitar de favoritos" : "Guardar"}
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
              index === active ? "shadow-border-hover" : "shadow-border opacity-70 hover:opacity-100",
            )}
            aria-label={`Foto ${index + 1} de ${property.images.length}`}
            aria-pressed={index === active}
          >
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-brand uppercase text-gold">
            {property.ref} · {typeLabel(property.type)}
          </p>
          <h1 className="mt-3 font-display text-title">{property.name}</h1>
          <p className="mt-2 text-muted">
            {property.district}, {property.city} · {countryLabel(property.country)}
          </p>
          <p className="mt-6 font-display text-section text-gold tabular-nums">
            {formatPropertyPrice(property)}
          </p>
          <p className="mt-6 max-w-prose text-lg italic text-paper/90 font-display">
            {property.tagline}
          </p>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
            {property.description}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Spec icon={Maximize2} label="Superficie" value={formatArea(property.area)} />
            <Spec icon={BedDouble} label="Dormitorios" value={String(property.beds)} />
            <Spec icon={Bath} label="Baños" value={String(property.baths)} />
            <Spec icon={Calendar} label="Año" value={String(property.year)} />
          </dl>

          <h2 className="mt-12 font-display text-section">La casa, en breve</h2>
          <ul className="mt-4 grid gap-3">
            {property.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-paper/90">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>

          <StudioNotes property={property} />
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <InquiryForm propertyName={property.name} />
          <WhatsAppButton
            href={whatsappForProperty(property.name, property.ref)}
            label="Escribir por WhatsApp"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-gold/40 px-5 text-sm text-gold transition-colors duration-fast hover:border-gold hover:bg-gold/10"
          />
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <p className="text-xs tracking-brand uppercase text-gold">Ubicación</p>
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
