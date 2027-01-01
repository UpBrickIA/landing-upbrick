export type InvestorProperty = {
  id: string;
  country: "Chile" | "Perú";
  city: string;
  name: string;
  type: string;
  price: string;
  yield: string;
  image: string;
  summary: string;
  highlights: string[];
  investment: InvestmentProfile;
};

export type InvestmentProfile = {
  localCurrency: "CLP" | "PEN";
  localPrice: number;
  eurReference: number;
  fxRate: number;
  fxRateDate: string;
  monthlyRent: number;
  occupancy: number;
  managementFee: number;
  annualCosts: number;
  acquisitionCosts: number;
  legalStatus: "Ficticio · pendiente de revisión";
  taxStatus: "Ficticio · pendiente de revisión";
  scenarios: Array<{
    name: string;
    occupancy: number;
    annualCosts: number;
    exitYears: number;
    note: string;
  }>;
};

export const investorProperties: InvestorProperty[] = [
  {
    id: "santiago-renta-01",
    country: "Chile",
    city: "Santiago · Ñuñoa",
    name: "Edificio Luz",
    type: "Renta residencial",
    price: "Desde 185.000 €",
    yield: "Proyección neta 4,8–5,4 %",
    image: "/properties/atico-vitacura.jpg",
    summary:
      "Unidades compactas cerca de servicios, universidades y transporte, pensadas para alquiler estable.",
    highlights: [
      "Ticket de entrada contenido",
      "Gestión de alquiler opcional",
      "Ejemplo ficticio · no disponible",
    ],
    investment: {
      localCurrency: "CLP",
      localPrice: 176000000,
      eurReference: 185263,
      fxRate: 950,
      fxRateDate: "Ejemplo · 2026-09-24",
      monthlyRent: 950000,
      occupancy: 0.92,
      managementFee: 0.08,
      annualCosts: 3450000,
      acquisitionCosts: 0.045,
      legalStatus: "Ficticio · pendiente de revisión",
      taxStatus: "Ficticio · pendiente de revisión",
      scenarios: [
        {
          name: "Conservador",
          occupancy: 0.84,
          annualCosts: 4300000,
          exitYears: 10,
          note: "Mayor vacancia y costes de mantenimiento.",
        },
        {
          name: "Base",
          occupancy: 0.92,
          annualCosts: 3450000,
          exitYears: 7,
          note: "Operación residencial estable.",
        },
        {
          name: "Alcista",
          occupancy: 0.97,
          annualCosts: 3000000,
          exitYears: 5,
          note: "Demanda y renta superiores.",
        },
      ],
    },
  },
  {
    id: "lima-urbana-02",
    country: "Perú",
    city: "Lima · Miraflores",
    name: "Patio Pacífico",
    type: "Residencial urbana",
    price: "Desde 265.000 €",
    yield: "Proyección neta 5,1–6,0 %",
    image: "/properties/villa-cala.jpg",
    summary:
      "Residencia de escala doméstica en un mercado con demanda local y potencial de alquiler corporativo.",
    highlights: ["Zona consolidada", "Horizonte de 5–7 años", "Ejemplo ficticio · no disponible"],
    investment: {
      localCurrency: "PEN",
      localPrice: 1060000,
      eurReference: 265000,
      fxRate: 4,
      fxRateDate: "Ejemplo · 2026-09-24",
      monthlyRent: 6500,
      occupancy: 0.9,
      managementFee: 0.1,
      annualCosts: 30500,
      acquisitionCosts: 0.045,
      legalStatus: "Ficticio · pendiente de revisión",
      taxStatus: "Ficticio · pendiente de revisión",
      scenarios: [
        {
          name: "Conservador",
          occupancy: 0.8,
          annualCosts: 42000,
          exitYears: 10,
          note: "Vacancia y tipo de cambio más exigentes.",
        },
        {
          name: "Base",
          occupancy: 0.9,
          annualCosts: 30500,
          exitYears: 7,
          note: "Alquiler residencial + corporativo.",
        },
        {
          name: "Alcista",
          occupancy: 0.96,
          annualCosts: 27000,
          exitYears: 5,
          note: "Mercado premium con buena absorción.",
        },
      ],
    },
  },
  {
    id: "valparaiso-renta-03",
    country: "Chile",
    city: "Viña del Mar · Costa",
    name: "Mirador Pacífico",
    type: "Segunda residencia",
    price: "Desde 340.000 €",
    yield: "Proyección neta 4,2–5,0 %",
    image: "/properties/villa-zapallar.jpg",
    summary:
      "Una estrategia híbrida: uso propio acotado y explotación temporal con operación profesional.",
    highlights: ["Uso propio + renta", "Operación estacional", "Ejemplo ficticio · no disponible"],
    investment: {
      localCurrency: "CLP",
      localPrice: 323000000,
      eurReference: 340000,
      fxRate: 950,
      fxRateDate: "Ejemplo · 2026-09-24",
      monthlyRent: 1450000,
      occupancy: 0.7,
      managementFee: 0.14,
      annualCosts: 6800000,
      acquisitionCosts: 0.05,
      legalStatus: "Ficticio · pendiente de revisión",
      taxStatus: "Ficticio · pendiente de revisión",
      scenarios: [
        {
          name: "Conservador",
          occupancy: 0.55,
          annualCosts: 9000000,
          exitYears: 10,
          note: "Estacionalidad y uso propio elevado.",
        },
        {
          name: "Base",
          occupancy: 0.7,
          annualCosts: 6800000,
          exitYears: 7,
          note: "Operación temporal profesional.",
        },
        {
          name: "Alcista",
          occupancy: 0.82,
          annualCosts: 5900000,
          exitYears: 5,
          note: "Temporada alta y posicionamiento sólido.",
        },
      ],
    },
  },
];

export const investorCopyEnglish: Record<
  string,
  {
    summary: string;
    scenarios: Array<{ name: string; note: string }>;
  }
> = {
  "santiago-renta-01": {
    summary:
      "Compact units close to services, universities and transport, designed for stable rental demand.",
    scenarios: [
      { name: "Conservative", note: "Higher vacancy and maintenance costs." },
      { name: "Base case", note: "Stable residential operation." },
      { name: "Upside", note: "Stronger demand and rental income." },
    ],
  },
  "lima-urbana-02": {
    summary: "A home-scale residence in a market with local demand and corporate rental potential.",
    scenarios: [
      { name: "Conservative", note: "More challenging vacancy and exchange-rate assumptions." },
      { name: "Base case", note: "Residential and corporate rental." },
      { name: "Upside", note: "Premium market with healthy absorption." },
    ],
  },
  "valparaiso-renta-03": {
    summary:
      "A hybrid strategy: limited personal use combined with professionally managed short-term rental.",
    scenarios: [
      { name: "Conservative", note: "Seasonality and greater personal use." },
      { name: "Base case", note: "Professionally managed short-term rental." },
      { name: "Upside", note: "Peak season and strong positioning." },
    ],
  },
};
