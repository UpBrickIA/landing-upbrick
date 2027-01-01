import { createFileRoute, Link } from "@tanstack/react-router";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/favorites";
import { properties } from "@/lib/properties";

export const Route = createFileRoute("/favoritos")({ component: FavoritesPage });

function FavoritesPage() {
  const { ids } = useFavorites();
  const saved = properties.filter((p) => ids.includes(p.id));

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs tracking-brand uppercase text-gold">Selección</p>
      <h1 className="mt-2 font-display text-title">Favoritos</h1>
      <p className="mt-3 max-w-lg text-sm text-muted">
        Residencias que ha guardado en este dispositivo. La lista no se comparte.
      </p>

      {saved.length === 0 ? (
        <div className="mt-16 rounded-xl border border-line px-6 py-16 text-center">
          <p className="font-display text-section">Todavía no hay nada aquí</p>
          <p className="mt-2 text-sm text-muted">
            Marque el corazón en cualquier ficha para volver a ella más tarde.
          </p>
          <Button asChild className="mt-8">
            <Link to="/">Ver la colección</Link>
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
