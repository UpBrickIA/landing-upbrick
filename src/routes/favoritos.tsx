import { createFileRoute, Link } from "@tanstack/react-router";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/favorites";
import { properties } from "@/lib/properties";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/favoritos")({ component: FavoritesPage });

function FavoritesPage() {
  const { ids } = useFavorites();
  const { tx } = useLanguage();
  const saved = properties.filter((p) => ids.includes(p.id));

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs tracking-brand uppercase text-gold">{tx("Selección", "Selection")}</p>
      <h1 className="mt-2 font-display text-title">{tx("Favoritos", "Favorites")}</h1>
      <p className="mt-3 max-w-lg text-sm text-muted">
        {tx("Residencias que ha guardado en este dispositivo. La lista no se comparte.", "Residences saved on this device. This list is not shared.")}
      </p>

      {saved.length === 0 ? (
        <div className="mt-16 rounded-xl border border-line px-6 py-16 text-center">
          <p className="font-display text-section">{tx("Todavía no hay nada aquí", "Nothing here yet")}</p>
          <p className="mt-2 text-sm text-muted">
            {tx("Marque el corazón en cualquier ficha para volver a ella más tarde.", "Select the heart on any listing to come back to it later.")}
          </p>
          <Button asChild className="mt-8">
            <Link to="/">{tx("Ver la colección", "View the collection")}</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </section>
  );
}
