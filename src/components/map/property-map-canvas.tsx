import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { Link } from "@tanstack/react-router";
import { formatPrice, typeLabel, type Property } from "../../lib/properties";
import { cn } from "../../lib/utils";
import { useLanguage } from "../../lib/i18n";
import type { PropertyMapProps } from "./property-map";

function pinIcon(active: boolean) {
  return L.divIcon({
    className: active ? "upbrick-pin is-active" : "upbrick-pin",
    html: `<span class="upbrick-pin-dot"></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16],
  });
}

function MapFocus({ items, selectedId }: { items: Property[]; selectedId?: string | null }) {
  const map = useMap();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 0.7;
    const selected = selectedId ? items.find((p) => p.id === selectedId) : undefined;

    if (selected) {
      map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 12), { duration });
      return;
    }
    if (items.length === 0) {
      map.setView([40.2, -3.5], 6);
      return;
    }
    const only = items[0];
    if (items.length === 1 && only) {
      map.flyTo([only.lat, only.lng], 13, { duration });
      return;
    }
    const bounds = L.latLngBounds(items.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 11, animate: !reduced });
  }, [map, items, selectedId]);

  return null;
}

function InvalidateSize() {
  const map = useMap();
  useEffect(() => {
    const refresh = () => map.invalidateSize();
    const timer = window.setTimeout(refresh, 80);
    window.addEventListener("resize", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", refresh);
    };
  }, [map]);
  return null;
}

export function PropertyMapCanvas({
  properties,
  selectedId,
  onSelect,
  className,
}: PropertyMapProps) {
  const { tx } = useLanguage();
  const icons = useMemo(
    () => ({
      idle: pinIcon(false),
      active: pinIcon(true),
    }),
    [],
  );

  return (
    <div
      className={cn(
        "size-full min-h-map overflow-hidden rounded-xl border border-line shadow-border",
        className,
      )}
      role="region"
      aria-label={tx("Mapa de residencias", "Residence map")}
    >
      <MapContainer
        center={[40.2, -3.5]}
        zoom={6}
        scrollWheelZoom
        className="upbrick-map size-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <InvalidateSize />
        <MapFocus items={properties} selectedId={selectedId} />
        {properties.map((p) => {
          const active = p.id === selectedId;
          return (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={active ? icons.active : icons.idle}
              zIndexOffset={active ? 80 : 0}
              eventHandlers={{
                click: () => onSelect?.(p.id),
              }}
            >
              <Popup>
                <div className="upbrick-popup">
                  <img
                    src={p.images[0]}
                    alt={tx(`Vista de ${p.name}`, `View of ${p.name}`)}
                    loading="lazy"
                  />
                  <p className="upbrick-popup-kicker">
                    {typeLabel(p.type)} · {p.city}
                  </p>
                  <p className="upbrick-popup-name">{p.name}</p>
                  <p className="upbrick-popup-price">{formatPrice(p.price)}</p>
                  <Link to="/propiedad/$id" params={{ id: p.id }} className="upbrick-popup-link">
                    {tx("Ver residencia", "View residence")}
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
