import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "es" | "en";

const STORAGE_KEY = "upbrick-language";

const translations = {
  es: {
    collection: "Colección",
    investors: "Inversionistas",
    favorites: "Favoritos",
    contact: "Contacto",
    skip: "Ir al contenido principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    privateCollection: "Colección privada",
    authorResidences: "Residencias de autor",
    homeIntro:
      "España y Chile. Una selección cerrada, elegida por su arquitectura, su luz y su silencio.",
    explore: "Explorar residencias",
    privateSearch: "Solicitar búsqueda privada",
    visits: "Visitas con cita",
    selection: "Selección",
    selectionText:
      "No listamos. Elegimos. Cada residencia entra en la colección por su arquitectura, no por su precio.",
    discretion: "Discreción",
    discretionText:
      "Las visitas son privadas. Los datos, también. Trabajamos con pocos clientes y menos ruido.",
    permanence: "Permanencia",
    permanenceText:
      "Buscamos casas que se habiten veinte años. Materiales, proporción, luz. Nada de moda.",
    collectionLabel: "Colección",
    spainChile: "España y Chile",
    collectionText:
      "Madrid, Barcelona, el Mediterráneo. Santiago, la costa central y los lagos del sur.",
    allCountries: "Todos los países",
    clear: "Limpiar",
    search: "Buscar por nombre o ciudad",
    allCities: "Todas las ciudades",
    anySize: "Cualquier tamaño",
    beds2: "2+ habitaciones",
    beds3: "3+ habitaciones",
    beds4: "4+ habitaciones",
    beds5: "5+ habitaciones",
    residence: "residencia",
    residences: "residencias",
    all: "Todas",
    noMatches: "Sin coincidencias",
    tryAnother: "Pruebe otro filtro o vacíe la búsqueda.",
    seeCollection: "Ver toda la colección",
    process: "El proceso",
    consideredSearch: "Una búsqueda con criterio.",
    processText:
      "Cada encargo empieza antes de visitar una casa. Entendemos cómo quiere vivir y filtramos el ruido hasta dejar solo lo que merece su tiempo.",
    listen: "Escuchar",
    listenText: "Definimos el lugar, el ritmo y lo que una residencia debe hacer por usted.",
    select: "Seleccionar",
    selectText: "Buscamos dentro y fuera de catálogo, con acceso a oportunidades discretas.",
    accompany: "Acompañar",
    accompanyText: "Coordinamos visitas, documentación y decisión sin prisa ni ruido.",
    studio: "Estudio",
    notHere: "¿Busca algo que no está aquí?",
    notHereText: "Trabajamos fuera de catálogo. Si busca una residencia concreta, escríbanos.",
    talkToStudio: "Hablar con el estudio",
    studies: "Estudios",
    atelier: "Atelier inmobiliario. Residencias de autor en España y Chile.",
    partner: "Postula para colaborar / asociado",
    language: "Idioma",
    spanish: "Español",
    english: "English",
  },
  en: {
    collection: "Collection",
    investors: "Investors",
    favorites: "Favorites",
    contact: "Contact",
    skip: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    privateCollection: "Private collection",
    authorResidences: "Author residences",
    homeIntro: "Spain and Chile. A focused selection chosen for its architecture, light and quiet.",
    explore: "Explore residences",
    privateSearch: "Request a private search",
    visits: "Viewings by appointment",
    selection: "Selection",
    selectionText:
      "We do not list. We choose. Each residence enters the collection for its architecture, not its price.",
    discretion: "Discretion",
    discretionText:
      "Viewings are private. So is your information. We work with few clients and less noise.",
    permanence: "Permanence",
    permanenceText:
      "We look for homes meant to be lived in for twenty years. Materials, proportion, light. Nothing trendy.",
    collectionLabel: "Collection",
    spainChile: "Spain and Chile",
    collectionText:
      "Madrid, Barcelona, the Mediterranean. Santiago, the central coast and the southern lakes.",
    allCountries: "All countries",
    clear: "Clear",
    search: "Search by name or city",
    allCities: "All cities",
    anySize: "Any size",
    beds2: "2+ bedrooms",
    beds3: "3+ bedrooms",
    beds4: "4+ bedrooms",
    beds5: "5+ bedrooms",
    residence: "residence",
    residences: "residences",
    all: "All",
    noMatches: "No matches",
    tryAnother: "Try another filter or clear your search.",
    seeCollection: "View the full collection",
    process: "The process",
    consideredSearch: "A considered search.",
    processText:
      "Every brief begins before a house visit. We understand how you want to live and filter the noise until only what deserves your time remains.",
    listen: "Listen",
    listenText: "We define the place, the pace and what a residence should do for you.",
    select: "Select",
    selectText:
      "We search inside and outside the catalogue, with access to discreet opportunities.",
    accompany: "Accompany",
    accompanyText: "We coordinate viewings, documentation and decisions without rush or noise.",
    studio: "Studio",
    notHere: "Looking for something not here?",
    notHereText:
      "We work beyond the catalogue. If you are looking for a specific residence, write to us.",
    talkToStudio: "Talk to the studio",
    studies: "Studios",
    atelier: "Real-estate atelier. Author residences in Spain and Chile.",
    partner: "Apply to collaborate / become a partner",
    language: "Language",
    spanish: "Español",
    english: "English",
  },
} as const;

type TranslationKey = keyof typeof translations.es;
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  tx: (spanish: string, english: string) => string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLanguage(): Language {
  // Keep SSR and the first browser render identical. The saved/browser
  // preference is applied in the effect below to avoid hydration mismatches.
  return "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const preferred =
      stored === "en" || stored === "es"
        ? stored
        : navigator.language.toLowerCase().startsWith("en")
          ? "en"
          : "es";
    if (preferred !== language) setLanguageState(preferred);
    document.documentElement.lang = preferred;
  }, [language]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key: TranslationKey) => translations[language][key],
      tx: (spanish: string, english: string) => (language === "en" ? english : spanish),
    }),
    [language],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- Context hook is intentionally exported alongside its provider.
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
