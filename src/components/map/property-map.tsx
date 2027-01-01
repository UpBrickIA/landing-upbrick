import { useEffect, useState, type ComponentType } from "react";
import type { Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

export type PropertyMapProps = {
  properties: Property[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
};

export function PropertyMap(props: PropertyMapProps) {
  const [Canvas, setCanvas] = useState<ComponentType<PropertyMapProps> | null>(null);

  useEffect(() => {
    let alive = true;
    import("./property-map-canvas").then((mod) => {
      if (alive) setCanvas(() => mod.PropertyMapCanvas);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!Canvas) {
    return (
      <div
        className={cn(
          "flex size-full min-h-map items-center justify-center rounded-xl border border-line bg-surface text-sm text-muted",
          props.className,
        )}
        role="status"
      >
        Cargando mapa…
      </div>
    );
  }

  return <Canvas {...props} />;
}
