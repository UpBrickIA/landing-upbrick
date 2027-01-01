import { useEffect } from "react";
import { create } from "zustand";

const KEY = "upbrick-favorites";

function readIds(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

type FavState = {
  ids: string[];
  hydrated: boolean;
  hydrate: () => void;
  toggle: (id: string) => void;
};

export const useFavoritesStore = create<FavState>((set, get) => ({
  ids: [],
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    set({ ids: readIds(), hydrated: true });
  },
  toggle: (id) => {
    const current = get().ids;
    const ids = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    localStorage.setItem(KEY, JSON.stringify(ids));
    set({ ids, hydrated: true });
  },
}));

export function useFavorites() {
  const ids = useFavoritesStore((s) => s.ids);
  const toggle = useFavoritesStore((s) => s.toggle);
  const hydrate = useFavoritesStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
