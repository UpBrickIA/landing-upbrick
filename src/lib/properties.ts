export const PROPERTY_TYPES = [
  { id: "atico", label: "Ático" },
  { id: "villa", label: "Villa" },
  { id: "piso", label: "Piso" },
  { id: "finca", label: "Finca" },
  { id: "loft", label: "Loft" },
  { id: "casa", label: "Casa" },
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number]["id"];

export const COUNTRIES = [
  { id: "ES", label: "España" },
  { id: "CL", label: "Chile" },
] as const;

export type CountryId = (typeof COUNTRIES)[number]["id"];
export type Currency = "EUR" | "CLP";

export type PropertyAnalysis = {
  summary: string;
  comments: string[];
};

export type Property = {
  id: string;
  ref: string;
  name: string;
  type: PropertyType;
  country: CountryId;
  city: string;
  district: string;
  currency: Currency;
  price: number;
  beds: number;
  baths: number;
  area: number;
  year: number;
  lat: number;
  lng: number;
  featured?: boolean;
  tagline: string;
  description: string;
  highlights: string[];
  analysis: PropertyAnalysis;
  images: string[];
};

const SALON = "/properties/interior-salon.jpg";
const DORM = "/properties/interior-dormitorio.jpg";

export const properties: Property[] = [
  {
    id: "velazquez",
    ref: "UB-01",
    name: "Ático Velázquez",
    type: "atico",
    country: "ES",
    city: "Madrid",
    district: "Salamanca",
    currency: "EUR",
    price: 4850000,
    beds: 4,
    baths: 3,
    area: 312,
    year: 2021,
    lat: 40.4309,
    lng: -3.6837,
    featured: true,
    tagline: "La ciudad, a la altura del silencio.",
    description:
      "Un ático de líneas serenas sobre el barrio de Salamanca. La terraza recorre toda la crujía de poniente y convierte el skyline en un interior más. Piedra, roble y una luz baja, casi de estudio. Pensado para quien prefiere menos, pero mejor.",
    highlights: [
      "Terraza perimetral de 86 m² a poniente",
      "Suite principal con vestidor y baño en suite",
      "Dos plazas de garaje y trastero",
      "Domótica discreta y climatización por estancia",
    ],
    analysis: {
      summary:
        "Piso alto en el eje Velázquez–Goya, con terraza real a poniente. El valor está en la planta y en el silencio, no en el número de habitaciones.",
      comments: [
        "Los áticos útiles en Salamanca salen poco: esta planta se sostiene por la terraza continua, no por el acabado.",
        "Poniente da luz larga; en agosto hay que contar con toldo o lamas, no con vidrio solo.",
        "Dos plazas en el mismo inmueble importan más aquí que un tercer dormitorio.",
      ],
    },
    images: ["/properties/atico-velazquez.jpg", SALON, DORM],
  },
  {
    id: "cala",
    ref: "UB-02",
    name: "Villa Cala Blanca",
    type: "villa",
    country: "ES",
    city: "Ibiza",
    district: "San José",
    currency: "EUR",
    price: 7200000,
    beds: 6,
    baths: 6,
    area: 540,
    year: 2019,
    lat: 38.9618,
    lng: 1.2195,
    featured: true,
    tagline: "Volúmenes blancos sobre el acantilado.",
    description:
      "Arquitectura cúbica abierta al Mediterráneo. La piscina infinita alinea horizonte y casa en un solo gesto. Caliza pálida, sombra profunda y el mar como patio. Una residencia para habitar despacio, lejos del ruido de la isla.",
    highlights: [
      "Parcela de 4.200 m² con acceso privado",
      "Piscina infinita y terraza de caliza",
      "Casa de invitados independiente",
      "Orientación sur y puesta de sol sobre el mar",
    ],
    analysis: {
      summary:
        "Casa de acantilado en San José, lejos del circuito de verano. El precio paga la parcela y la vista, no la moda del interior.",
      comments: [
        "San José concentra las mejores puestas de sol de la isla; el acceso es más lento que en Santa Eulalia.",
        "Hay que revisar servidumbres de paso y la línea de costa: aquí el valor se pierde si llega un vecino delante.",
        "La casa de invitados permite habitarla todo el año sin abrir la planta principal.",
      ],
    },
    images: ["/properties/villa-cala.jpg", SALON, DORM],
  },
  {
    id: "provenca",
    ref: "UB-03",
    name: "Casa Provença",
    type: "piso",
    country: "ES",
    city: "Barcelona",
    district: "Eixample",
    currency: "EUR",
    price: 3150000,
    beds: 3,
    baths: 3,
    area: 248,
    year: 1912,
    lat: 41.3956,
    lng: 2.1597,
    tagline: "Modernismo restaurado, no reinterpretado.",
    description:
      "Piso noble en un edificio de 1912. Se han conservado los techos altos, la carpintería original y el ritmo de los balcones de forja. El resto —cocina, luz, silencio— se ha resuelto con una mano contemporánea, sin alardes.",
    highlights: [
      "Fachada modernista catalogada",
      "Techos de 3,4 m y carpintería original",
      "Balcones a Provença y patio interior",
      "Rehabilitación integral en 2023",
    ],
    analysis: {
      summary:
        "Piso noble catalogado en el Eixample. La reforma de 2023 es reciente; la fachada impone ritmo de obra y de comunidad.",
      comments: [
        "Provença es eje, no calle quieta: el valor está en el piso alto y en el patio, no en el primer piso.",
        "La catalogación protege, y también alarga cualquier cambio en carpintería o balcones.",
        "Tres dormitorios reales en 248 m² es una proporción correcta para esta tipología.",
      ],
    },
    images: ["/properties/casa-provenca.jpg", DORM, SALON],
  },
  {
    id: "duna",
    ref: "UB-04",
    name: "Residencia Duna",
    type: "villa",
    country: "ES",
    city: "Marbella",
    district: "Sierra Blanca",
    currency: "EUR",
    price: 6400000,
    beds: 5,
    baths: 5,
    area: 610,
    year: 2020,
    lat: 36.5236,
    lng: -4.9235,
    tagline: "Bronce, pino y el mar al fondo.",
    description:
      "Villa contemporánea en Sierra Blanca. El agua recorre el eje de la casa hasta el Mediterráneo. Pinos paraguas, metal bronceado y una columnata de luz baja. Un lugar de verano que también se habita en invierno.",
    highlights: [
      "Piscina de 22 m alineada con el horizonte",
      "Gimnasio, spa y cine en planta baja",
      "Parcela ajardinada con pinos existentes",
      "Vistas abiertas a la costa",
    ],
    analysis: {
      summary:
        "Sierra Blanca sigue siendo la ladera que mira al mar sin bajar a la milla. Casa de 2020, lista para habitar, no para reformar.",
      comments: [
        "La orientación al mar es el activo; hay que confirmar que ningún volumen nuevo corte la diagonal de la piscina.",
        "Comunidad y seguridad de la urbanización pesan tanto como los metros.",
        "Planta baja de ocio (spa, cine) suma para un uso familiar largo, no para una casa de fin de semana.",
      ],
    },
    images: ["/properties/residencia-duna.jpg", SALON, DORM],
  },
  {
    id: "piamonte",
    ref: "UB-05",
    name: "Loft Piamonte",
    type: "loft",
    country: "ES",
    city: "Madrid",
    district: "Justicia",
    currency: "EUR",
    price: 1890000,
    beds: 2,
    baths: 2,
    area: 186,
    year: 1928,
    lat: 40.4258,
    lng: -3.6968,
    tagline: "Una nave, una lámpara, la ciudad.",
    description:
      "Antigua planta industrial convertida en residencia. El ladrillo se ha velado en carbón; el roble recorre el suelo sin interrupción. Una sola estancia principal, alta, y una suite retirada. Para quien vive con pocas piezas y mucha luz.",
    highlights: [
      "Altura libre de 4,1 m",
      "Carpintería industrial restaurada",
      "Suite independiente en altillo",
      "Ubicación peatonal en Justicia",
    ],
    analysis: {
      summary:
        "Loft real —altura, una crujía, poca partición— en Justicia, a pie de Chueca y Salesas. No es un piso disfrazado.",
      comments: [
        "Dos dormitorios es el límite honesto de esta planta: abrir un tercero rompería la nave.",
        "Justicia se camina; el coche es secundario, el trastero no.",
        "El ladrillo visto pide humedad controlada: hay que mirar el aislamiento de cubierta.",
      ],
    },
    images: ["/properties/loft-piamonte.jpg", SALON, DORM],
  },
  {
    id: "olivos",
    ref: "UB-06",
    name: "Finca Los Olivos",
    type: "finca",
    country: "ES",
    city: "Toledo",
    district: "La Sagra",
    currency: "EUR",
    price: 2750000,
    beds: 5,
    baths: 4,
    area: 420,
    year: 1884,
    lat: 40.0472,
    lng: -3.8206,
    tagline: "Piedra, olivos y la hora baja.",
    description:
      "Casa de labor del XIX sobre un olivar de secano. La piedra de la comarca, tejado de teja y una crujía nueva que no se ve desde el camino. El silencio aquí no es un lujo: es el paisaje.",
    highlights: [
      "24 hectáreas de olivar centenario",
      "Casa principal y pabellón de invitados",
      "Pozo, aljibe y energía solar",
      "A 55 minutos de Madrid",
    ],
    analysis: {
      summary:
        "Finca agrícola habitada, no un chalet con olivos de adorno. El precio incluye tierra de secano y una casa que ya se puede vivir.",
      comments: [
        "55 minutos de Madrid es cierto en horario valle; hay que medirlo un viernes a las 18:00.",
        "El olivar pide un plan de agua y de poda; no es jardín ornamental.",
        "La crujía nueva no se ve desde el camino: eso protege el carácter, y también limita ampliaciones visibles.",
      ],
    },
    images: ["/properties/finca-olivos.jpg", DORM, SALON],
  },
  {
    id: "torre",
    ref: "UB-07",
    name: "Torre del Mar",
    type: "atico",
    country: "ES",
    city: "Valencia",
    district: "Marina Real",
    currency: "EUR",
    price: 2280000,
    beds: 3,
    baths: 2,
    area: 198,
    year: 2018,
    lat: 39.4578,
    lng: -0.3275,
    tagline: "El agua, a ras de la mesa.",
    description:
      "Ático frente a la marina. El vidrio es casi todo el cerramiento; el resto es un interior de estuco y madera clara. Por la noche el puerto se convierte en lámpara. Una residencia urbana con clima de costa.",
    highlights: [
      "Terraza de 42 m² sobre el puerto",
      "Plaza de amarres opcional",
      "Orientación este-sureste",
      "Acceso directo al paseo marítimo",
    ],
    analysis: {
      summary:
        "Ático de marina, no de playa. La luz es de puerto y el uso es urbano: se camina al centro y se duerme con el agua debajo.",
      comments: [
        "El vidrio pide carpintería seria frente a salitre; hay que preguntar por el mantenimiento de 2018.",
        "El amarre opcional es un extra negociable, no parte del precio de la vivienda.",
        "Este-sureste da mañana clara y tardes más suaves que un oeste abierto al puerto.",
      ],
    },
    images: ["/properties/torre-mar.jpg", SALON, DORM],
  },
  {
    id: "ondarreta",
    ref: "UB-08",
    name: "Casa Ondarreta",
    type: "casa",
    country: "ES",
    city: "San Sebastián",
    district: "Antiguo",
    currency: "EUR",
    price: 4100000,
    beds: 4,
    baths: 3,
    area: 290,
    year: 1908,
    lat: 43.3148,
    lng: -2.0048,
    tagline: "Belle Époque frente al Cantábrico.",
    description:
      "Casa entre medianeras en el paseo de Ondarreta. Fachada de piedra crema, ventanales altos y el mar como vecino constante. El interior se ha vaciado con respeto: menos tabiques, más luz gris del norte.",
    highlights: [
      "Frente al paseo y la playa de Ondarreta",
      "Ventanales originales restaurados",
      "Patio posterior con huerto de sombra",
      "A pie del centro y del Peine del Viento",
    ],
    analysis: {
      summary:
        "Frente de Ondarreta, piedra de 1908. Donostia no da metros baratos frente al mar; esta casa se sostiene por la fachada y por el paseo.",
      comments: [
        "El Cantábrico es ruido y humedad: los ventanales restaurados son el punto a revisar, no la cocina.",
        "Entre medianeras limita ampliaciones; el patio posterior es el desahogo real.",
        "Antiguo se camina al Peine del Viento y al centro: eso pesa más que un garaje extra.",
      ],
    },
    images: ["/properties/casa-ondarreta.jpg", DORM, SALON],
  },
  {
    id: "vitacura",
    ref: "UB-09",
    name: "Ático Alonso de Córdova",
    type: "atico",
    country: "CL",
    city: "Santiago",
    district: "Vitacura",
    currency: "CLP",
    price: 1_850_000_000,
    beds: 3,
    baths: 3,
    area: 268,
    year: 2022,
    lat: -33.3904,
    lng: -70.5721,
    featured: true,
    tagline: "Los Andes, a la altura de la mesa.",
    description:
      "Ático sobre el eje de Alonso de Córdova. El vidrio abre la cordillera; el interior es piedra clara, roble y una terraza que se usa de verdad. Vitacura de diario, no de fin de semana: se baja al comercio y se vuelve en silencio.",
    highlights: [
      "Terraza de 52 m² a la cordillera",
      "Estar integrado con cocina de trabajo",
      "Dos estacionamientos y bodega",
      "Orientación oriente, sol de mañana",
    ],
    analysis: {
      summary:
        "Piso alto en Vitacura, sobre Alonso de Córdova. El precio está en la planta y en la vista a los Andes, no en un barrio de paso.",
      comments: [
        "Vitacura cotiza por silencio y colegios; este eje es comercial de día y residencial de noche.",
        "Oriente da cordillera de mañana; las tardes de smog de invierno se notan menos que en un poniente bajo.",
        "Dos estacionamientos en este edificio valen más que un cuarto de servicio extra.",
      ],
    },
    images: ["/properties/atico-vitacura.jpg", SALON, DORM],
  },
  {
    id: "arrayan",
    ref: "UB-10",
    name: "Casa El Arrayán",
    type: "casa",
    country: "CL",
    city: "Santiago",
    district: "Lo Barnechea",
    currency: "CLP",
    price: 2_450_000_000,
    beds: 5,
    baths: 5,
    area: 480,
    year: 2018,
    lat: -33.3502,
    lng: -70.5164,
    tagline: "Piedra, quillay y la ladera.",
    description:
      "Casa contemporánea en la falda de Lo Barnechea. Muros de piedra, madera nativa y una piscina que mira a la cordillera sin teatralidad. Pensada para una familia que vive arriba de la ciudad y baja solo cuando quiere.",
    highlights: [
      "Parcela de 2.100 m² con vegetación nativa",
      "Piscina y terraza a la cordillera",
      "Pabellón de invitados independiente",
      "Estacionamientos cubiertos y quincho",
    ],
    analysis: {
      summary:
        "Lo Barnechea de ladera, no de mall. Casa de 2018 sobre parcela real, con vegetación nativa que ya no se planta de un año para otro.",
      comments: [
        "Hay que mirar pendiente, agua de riego y plan de incendio: la ladera no perdona un jardín seco en enero.",
        "El pabellón de invitados evita abrir la casa principal cada fin de semana.",
        "El trayecto al centro cambia con el horario; se compra por el barrio escolar, no por la oficina.",
      ],
    },
    images: ["/properties/casa-arrayan.jpg", SALON, DORM],
  },
  {
    id: "renaca",
    ref: "UB-11",
    name: "Residencia Reñaca",
    type: "piso",
    country: "CL",
    city: "Viña del Mar",
    district: "Reñaca",
    currency: "CLP",
    price: 1_180_000_000,
    beds: 3,
    baths: 3,
    area: 210,
    year: 2016,
    lat: -32.9698,
    lng: -71.5486,
    tagline: "El Pacífico, sin filtro.",
    description:
      "Departamento frente al mar en Reñaca. El estar es un ventanal; el resto, un interior sobrio de estuco y madera clara. Se oye el agua. Se vive el verano y también el invierno, cuando la costa se queda para quien la habita.",
    highlights: [
      "Terraza corrida al Pacífico",
      "Tres dormitorios con luz de mar",
      "Dos estacionamientos",
      "Acceso peatonal a la playa",
    ],
    analysis: {
      summary:
        "Primera línea de Reñaca, no de Concón ni de Reñaca alto. El valor es el horizonte; el desgaste es el salitre.",
      comments: [
        "Hay que preguntar por carpintería y por el último lavado de fachada: el Pacífico come metal y pintura.",
        "En enero el tráfico de Reñaca es real; esta planta se sostiene si se usa también de lunes a jueves.",
        "Tres dormitorios frente al mar es una tipología que casi no sale: cuando sale, no espera.",
      ],
    },
    images: ["/properties/residencia-renaca.jpg", SALON, DORM],
  },
  {
    id: "zapallar",
    ref: "UB-12",
    name: "Villa Zapallar",
    type: "villa",
    country: "CL",
    city: "Zapallar",
    district: "Cachagua",
    currency: "CLP",
    price: 3_400_000_000,
    beds: 5,
    baths: 5,
    area: 390,
    year: 2015,
    lat: -32.5531,
    lng: -71.4602,
    tagline: "Caliza sobre el acantilado.",
    description:
      "Volúmenes blancos en la costa de Zapallar. La casa se abre al Pacífico y se cierra al camino. Cipreses, terraza de piedra y una piscina que no compite con el mar. Residencia de veraneo que se puede invernar sin teatralidad.",
    highlights: [
      "Parcela de 1.800 m² sobre el acantilado",
      "Piscina y terraza de piedra",
      "Casa de servicio independiente",
      "Acceso discreto, fuera del paseo",
    ],
    analysis: {
      summary:
        "Zapallar–Cachagua sigue siendo el tramo más cerrado de la costa central. Aquí se compra parcela y silencio, no metros de living.",
      comments: [
        "La normativa costera y la línea de acantilado mandan: hay que leer el certificado de informaciones previas antes que el folleto.",
        "Casa de veraneo que se puede invernar: calefacción y humedad importan más que un quincho extra.",
        "El acceso fuera del paseo es el lujo real; el paseo se camina, no se vive encima.",
      ],
    },
    images: ["/properties/villa-zapallar.jpg", SALON, DORM],
  },
  {
    id: "llanquihue",
    ref: "UB-13",
    name: "Casa Llanquihue",
    type: "casa",
    country: "CL",
    city: "Puerto Varas",
    district: "Lago Llanquihue",
    currency: "CLP",
    price: 980_000_000,
    beds: 4,
    baths: 3,
    area: 265,
    year: 2017,
    lat: -41.3194,
    lng: -72.9851,
    tagline: "Madera, lago y el volcán.",
    description:
      "Casa de madera contemporánea frente al lago Llanquihue. El Osorno entra por el estar. Techos profundos, estufa y una terraza que se usa con manta. El sur no es un decorado: es humedad, bosque y una luz baja que pide calma.",
    highlights: [
      "Frente de lago con acceso propio",
      "Estar a doble altura hacia el volcán",
      "Estufa y losa radiante",
      "Bosque nativo en el predio",
    ],
    analysis: {
      summary:
        "Puerto Varas de lago, no de centro turístico. La casa mira al Osorno; el precio incluye acceso al agua, que es lo que no se vuelve a comprar.",
      comments: [
        "Hay que confirmar ribera, servidumbres y cota de inundación: el lago sube.",
        "Madera y humedad del sur piden mantenimiento anual, no una visita cada tres años.",
        "El centro de Puerto Varas queda cerca; el valor está en no oírlo.",
      ],
    },
    images: ["/properties/casa-llanquihue.jpg", DORM, SALON],
  },
  {
    id: "alegre",
    ref: "UB-14",
    name: "Casa Cerro Alegre",
    type: "casa",
    country: "CL",
    city: "Valparaíso",
    district: "Cerro Alegre",
    currency: "CLP",
    price: 690_000_000,
    beds: 3,
    baths: 2,
    area: 198,
    year: 1924,
    lat: -33.0441,
    lng: -71.6278,
    tagline: "Bahía, madera y la hora gris.",
    description:
      "Casa restaurada en Cerro Alegre. Se conservó la madera, la altura y el mirador sobre la bahía. El interior se vació con respeto: menos tabiques, más luz de puerto. Una residencia de ciudad-puerto, no un lodge pintado.",
    highlights: [
      "Mirador sobre la bahía de Valparaíso",
      "Carpintería original restaurada",
      "Tres niveles, estar en el alto",
      "A pasos del paseo Atkinson",
    ],
    analysis: {
      summary:
        "Cerro Alegre catalogado, vista de bahía. Valparaíso no es Viña: se compra carácter y pendiente, no un departamento nuevo.",
      comments: [
        "La pendiente y el ascensor vecino importan tanto como los metros: hay que subir la casa un martes con lluvia.",
        "La restauración de 1924 pide techo y humedad al día; el patrimonio no perdona un canalón flojo.",
        "Tres dormitorios en cerro es una casa para vivir, no un arriendo de fin de semana disfrazado.",
      ],
    },
    images: ["/properties/casa-alegre.jpg", DORM, SALON],
  },
];

export function getProperty(id: string) {
  return properties.find((p) => p.id === id);
}

export function typeLabel(type: PropertyType) {
  return PROPERTY_TYPES.find((t) => t.id === type)?.label ?? type;
}

export function countryLabel(id: CountryId) {
  return COUNTRIES.find((c) => c.id === id)?.label ?? id;
}

export function citiesFor(country: CountryId | "all" = "all") {
  const src = country === "all" ? properties : properties.filter((p) => p.country === country);
  return [...new Set(src.map((p) => p.city))];
}

export const cities = citiesFor("all");

export function formatPrice(value: number, currency: Currency = "EUR") {
  const locale = currency === "CLP" ? "es-CL" : "es-ES";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPropertyPrice(property: Property) {
  return formatPrice(property.price, property.currency);
}

export function formatArea(value: number) {
  return `${new Intl.NumberFormat("es-ES").format(value)} m²`;
}

export function publicProperty(property: Property) {
  return {
    id: property.id,
    ref: property.ref,
    name: property.name,
    type: property.type,
    typeLabel: typeLabel(property.type),
    country: property.country,
    countryLabel: countryLabel(property.country),
    city: property.city,
    district: property.district,
    currency: property.currency,
    price: property.price,
    priceLabel: formatPropertyPrice(property),
    beds: property.beds,
    baths: property.baths,
    area: property.area,
    year: property.year,
    lat: property.lat,
    lng: property.lng,
    tagline: property.tagline,
    description: property.description,
    highlights: property.highlights,
    analysis: property.analysis,
    images: property.images,
  };
}
