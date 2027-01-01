import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart } from "lucide-react";
import { formatArea, formatPropertyPrice, typeLabel, type Property } from "@/lib/properties";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { useLanguage } from "@/lib/i18n";

export function PropertyCard({
  property,
  featured = false,
}: {
  property: Property;
  featured?: boolean;
}) {
  const { has, toggle } = useFavorites();
  const { tx } = useLanguage();
  const saved = has(property.id);
  const propertyType = tx(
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
  );
  const country = property.country === "ES" ? tx("España", "Spain") : "Chile";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl bg-surface shadow-border transition-shadow duration-fast ease-out hover:shadow-border-hover",
        featured && "md:col-span-2",
      )}
    >
      <Link
        to="/propiedad/$id"
        params={{ id: property.id }}
        className="block"
        aria-label={`${property.name}, ${property.city}`}
      >
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "aspect-video md:aspect-cinema" : "aspect-video",
          )}
        >
          <ResponsiveImage
            src={property.images[0]}
            alt={`${property.name}, ${property.district}, ${property.city}`}
            sizes={featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            loading={featured ? "eager" : "lazy"}
            className="size-full object-cover transition-transform duration-slow ease-out group-hover:scale-105 outline outline-1 -outline-offset-1 outline-gold/15"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <p className="text-xs tracking-brand uppercase text-gold">
              {propertyType} · {country}
            </p>
            <h3 className="mt-2 font-display text-section text-paper">{property.name}</h3>
            <p className="mt-1 text-sm text-paper/80">
              {property.district}, {property.city}
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
              <span className="text-gold tabular-nums">{formatPropertyPrice(property)}</span>
              <span className="text-muted">
                {formatArea(property.area)} · {property.beds} {tx("hab.", "beds")}
              </span>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-brand uppercase text-paper/75 transition-colors duration-fast group-hover:text-gold">
              {tx("Ver residencia", "View residence")}
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
      <button
        type="button"
        onClick={() => toggle(property.id)}
        aria-pressed={saved}
        aria-label={
          saved
            ? tx("Quitar de favoritos", "Remove from favorites")
            : tx("Guardar en favoritos", "Save to favorites")
        }
        className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-md bg-ink/60 text-paper backdrop-blur-sm transition-colors duration-fast ease-out hover:text-gold"
      >
        <Heart className={cn("size-5", saved && "fill-gold text-gold")} />
      </button>
    </article>
  );
}
