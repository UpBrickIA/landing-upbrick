import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import {
  countryLabel,
  formatArea,
  formatPropertyPrice,
  typeLabel,
  type Property,
} from "@/lib/properties";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export function PropertyCard({
  property,
  featured = false,
}: {
  property: Property;
  featured?: boolean;
}) {
  const { has, toggle } = useFavorites();
  const saved = has(property.id);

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
        <div className={cn("relative overflow-hidden", featured ? "aspect-video md:aspect-cinema" : "aspect-video")}>
          <img
            src={property.images[0]}
            alt=""
            className="size-full object-cover transition-transform duration-slow ease-out group-hover:scale-105 outline outline-1 -outline-offset-1 outline-gold/15"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <p className="text-xs tracking-brand uppercase text-gold">
              {typeLabel(property.type)} · {countryLabel(property.country)}
            </p>
            <h3 className="mt-2 font-display text-section text-paper">{property.name}</h3>
            <p className="mt-1 text-sm text-paper/80">
              {property.district}, {property.city}
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
              <span className="text-gold tabular-nums">{formatPropertyPrice(property)}</span>
              <span className="text-muted">
                {formatArea(property.area)} · {property.beds} hab.
              </span>
            </div>
          </div>
        </div>
      </Link>
      <button
        type="button"
        onClick={() => toggle(property.id)}
        aria-pressed={saved}
        aria-label={saved ? "Quitar de favoritos" : "Guardar en favoritos"}
        className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-md bg-ink/60 text-paper backdrop-blur-sm transition-colors duration-fast ease-out hover:text-gold"
      >
        <Heart className={cn("size-5", saved && "fill-gold text-gold")} />
      </button>
    </article>
  );
}
