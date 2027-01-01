type EnglishPropertyCopy = {
  tagline: string;
  description: string;
  highlights: string[];
  analysis: { summary: string; comments: string[] };
};

export const propertyCopyEnglish: Record<string, EnglishPropertyCopy> = {
  velazquez: {
    tagline: "The city, held in quiet.",
    description:
      "A calm-lined penthouse above Salamanca. Its west-facing terrace extends the skyline into the home. Stone, oak and low, studio-like light make a residence for those who prefer less, but better.",
    highlights: [
      "86 m² wraparound west-facing terrace",
      "Principal suite with dressing room and en-suite",
      "Underfloor heating and individual climate control",
      "Two parking spaces and private storage",
    ],
    analysis: {
      summary:
        "A restrained Salamanca penthouse whose value lies in the outdoor space and proportion, not excess finishes.",
      comments: [
        "The west-facing terrace is most valuable in spring and autumn; confirm shading for summer.",
        "Check the owners' association rules for the terrace and any planned façade work.",
        "Four bedrooms in 312 m² leave a comfortable balance between private and shared spaces.",
      ],
    },
  },
  cala: {
    tagline: "White volumes above the cliff.",
    description:
      "Cubic architecture opens to the Mediterranean. The infinity pool aligns the horizon with the house; pale limestone, deep shade and the sea become the patio. A place to live slowly, away from the island's noise.",
    highlights: [
      "4,200 m² plot with private access",
      "Infinity pool and limestone terrace",
      "Independent guest house",
      "South-facing, with sunset sea views",
    ],
    analysis: {
      summary:
        "A cliffside home in San José, away from the summer circuit. The value is in the land and outlook, not fashionable interiors.",
      comments: [
        "San José offers some of the island's best sunsets, but access is slower than Santa Eulalia.",
        "Check rights of way and coastal restrictions; the view is central to the property's value.",
        "The guest house allows year-round use without opening the main residence.",
      ],
    },
  },
  provenca: {
    tagline: "Restored Modernism, not reinterpreted.",
    description:
      "A distinguished apartment in a 1912 building, retaining high ceilings, original joinery and wrought-iron balconies. The kitchen, light and quiet have been resolved with a contemporary hand and no theatrics.",
    highlights: [
      "Listed Modernist façade",
      "3.4 m ceilings and original joinery",
      "Balconies to Provença and an inner courtyard",
      "Full renovation completed in 2023",
    ],
    analysis: {
      summary:
        "A listed Eixample residence with a recent renovation; the protected façade can shape the pace of future works.",
      comments: [
        "Provença is an active avenue; the upper floor and courtyard matter more than a low floor.",
        "Heritage status protects the building and can extend approval times for alterations.",
        "Three proper bedrooms across 248 m² make a balanced layout for this type of home.",
      ],
    },
  },
  duna: {
    tagline: "Bronze, pine and the sea beyond.",
    description:
      "A contemporary villa in Sierra Blanca. Water runs along the home's axis towards the Mediterranean; umbrella pines, bronze-toned metal and low light frame a place for summer that also works in winter.",
    highlights: [
      "22 m pool aligned with the horizon",
      "Gym, spa and cinema on the lower floor",
      "Landscaped plot with established pines",
      "Open views towards the coast",
    ],
    analysis: {
      summary:
        "A 2020 Sierra Blanca villa, ready to inhabit rather than renovate. Its hillside position keeps the sea in view.",
      comments: [
        "Confirm no planned construction interrupts the sea-facing pool axis.",
        "Community charges and estate security matter as much as the interior area.",
        "The leisure floor suits extended family use, not just occasional weekends.",
      ],
    },
  },
  piamonte: {
    tagline: "One open volume, one lamp, the city.",
    description:
      "A former industrial floor turned residence. Brick softened in charcoal, continuous oak flooring, one high-ceilinged main space and a private suite set back from it. For someone who lives with few things and plenty of light.",
    highlights: [
      "4.1 m clear ceiling height",
      "Restored industrial joinery",
      "Private mezzanine suite",
      "Walkable Justicia neighbourhood",
    ],
    analysis: {
      summary:
        "A true loft in Justicia: height, a single structural bay and few partitions, rather than a conventional flat in disguise.",
      comments: [
        "Two bedrooms are the honest limit; adding a third would compromise the open volume.",
        "Justicia is best explored on foot; car access is secondary.",
        "Exposed brick calls for moisture control and a careful roof-insulation review.",
      ],
    },
  },
  olivos: {
    tagline: "Stone, olive trees and late light.",
    description:
      "A 19th-century farmhouse set among dry-farmed olive groves. Regional stone, tiled roof and a discreet new wing preserve the quiet rural character; here, silence is part of the landscape.",
    highlights: [
      "24 hectares of mature olive groves",
      "Main house and guest pavilion",
      "Well, cistern and solar power",
      "55 minutes from Madrid",
    ],
    analysis: {
      summary:
        "An inhabited agricultural estate, not a country house with decorative olive trees. The price includes working land and a livable home.",
      comments: [
        "The 55-minute drive applies outside peak traffic; check the route at rush hour.",
        "The olive grove needs a water and pruning plan, not ornamental-garden maintenance.",
        "The discreet new wing protects the setting while limiting visible extensions.",
      ],
    },
  },
  torre: {
    tagline: "The water, level with the table.",
    description:
      "A penthouse facing the marina, with broad glazing and a restrained interior of plaster and pale wood. At night the harbour becomes a lamp: an urban home with a coastal rhythm.",
    highlights: [
      "42 m² terrace above the harbour",
      "Optional berth",
      "East-south-east orientation",
      "Direct access to the seafront promenade",
    ],
    analysis: {
      summary:
        "A marina penthouse, not a beach apartment: an urban address with the water below and the city within walking distance.",
      comments: [
        "Salt air calls for robust window frames; ask about maintenance since the 2018 completion.",
        "The optional berth is a negotiable extra, not included in the asking price.",
        "The orientation brings clear mornings and softer afternoons than an exposed west-facing home.",
      ],
    },
  },
  ondarreta: {
    tagline: "Belle Époque facing the Cantabrian Sea.",
    description:
      "A terraced house on Ondarreta promenade, with a cream-stone façade, tall windows and the sea as a constant neighbour. The interior has been opened with care: fewer partitions and more northern light.",
    highlights: [
      "Facing Ondarreta promenade and beach",
      "Restored original windows",
      "Shaded rear courtyard garden",
      "Walkable to the centre and Peine del Viento",
    ],
    analysis: {
      summary:
        "A 1908 stone façade by Ondarreta. The value rests on the architecture and promenade, not on low-cost sea views.",
      comments: [
        "The Cantabrian climate brings moisture and wind; inspect the restored windows carefully.",
        "The party-wall layout limits extensions; the rear courtyard is the real outdoor relief.",
        "Antiguo connects on foot to both Peine del Viento and the centre.",
      ],
    },
  },
  vitacura: {
    tagline: "The Andes, level with the table.",
    description:
      "A penthouse on Alonso de Córdova, opening to the Andes through expansive glazing. Pale stone, oak and a genuinely usable terrace define everyday Vitacura, close to shops yet quiet at home.",
    highlights: [
      "52 m² terrace facing the Andes",
      "Open-plan living with a working kitchen",
      "Two parking spaces and storage room",
      "East-facing morning sun",
    ],
    analysis: {
      summary:
        "A high-floor Vitacura residence on Alonso de Córdova, valued for its layout and Andes views rather than through-traffic.",
      comments: [
        "Vitacura is valued for quiet and schools; this avenue is commercial by day and residential at night.",
        "The east aspect brings morning mountain views; winter haze is less noticeable than on a low west-facing floor.",
        "Two parking spaces can matter more than an extra service room in this building.",
      ],
    },
  },
  arrayan: {
    tagline: "Stone, quillay and the hillside.",
    description:
      "A contemporary home on the lower slopes of Lo Barnechea. Stone walls, native timber and a pool look towards the Andes without spectacle. Designed for a family living above the city.",
    highlights: [
      "2,100 m² plot with native vegetation",
      "Pool and terrace facing the Andes",
      "Independent guest pavilion",
      "Covered parking and quincho",
    ],
    analysis: {
      summary:
        "A hillside home on a substantial 2018 plot, with established native vegetation that would take years to replace.",
      comments: [
        "Review the slope, irrigation and fire plan; a dry hillside garden is a real summer risk.",
        "The guest pavilion avoids opening the main home for every weekend visit.",
        "Travel times vary; the school catchment may matter more than the commute.",
      ],
    },
  },
  renaca: {
    tagline: "The Pacific, unfiltered.",
    description:
      "A seafront apartment in Reñaca. The living room is almost all window; the rest is a quiet interior of plaster and pale wood. The coast is alive in summer and remains a place to inhabit through winter.",
    highlights: [
      "Continuous terrace facing the Pacific",
      "Three bedrooms with ocean light",
      "Two parking spaces",
      "Walkable access to the beach",
    ],
    analysis: {
      summary:
        "A true first-line Reñaca address. Its value is the horizon; its maintenance challenge is the salt air.",
      comments: [
        "Ask about window frames and the last façade wash; the Pacific wears metal and paint.",
        "January traffic is real; the layout works best when used beyond weekends.",
        "Three bedrooms at the waterfront are uncommon and may attract quick interest.",
      ],
    },
  },
  zapallar: {
    tagline: "Limestone above the cliff.",
    description:
      "White volumes on the Zapallar coast open to the Pacific and turn away from the road. Cypress, stone terraces and a pool sit quietly beside the sea. A summer residence that can also be used in winter.",
    highlights: [
      "1,800 m² cliffside plot",
      "Pool and stone terrace",
      "Independent staff accommodation",
      "Discreet access away from the promenade",
    ],
    analysis: {
      summary:
        "Zapallar–Cachagua remains a tightly held stretch of coast. Here the purchase is about land and quiet, not indoor area.",
      comments: [
        "Coastal rules and the cliff line govern; review the planning certificate before the brochure.",
        "For winter use, heating and moisture control matter more than another outdoor grill.",
        "The discreet access is the luxury; the promenade is for walking, not living on top of.",
      ],
    },
  },
  llanquihue: {
    tagline: "Timber, lake and volcano.",
    description:
      "A contemporary timber home on Lake Llanquihue, with views of Osorno from the living room. Deep eaves, a wood stove and a blanket-ready terrace reflect the southern climate: forest, moisture and soft light.",
    highlights: [
      "Lakefront with private access",
      "Double-height living room facing the volcano",
      "Wood stove and underfloor heating",
      "Native woodland on the property",
    ],
    analysis: {
      summary:
        "A lakefront home near Puerto Varas, valued for direct access to the water and views of Osorno.",
      comments: [
        "Confirm shoreline rights, easements and flood level; the lake rises.",
        "Timber and southern humidity require annual maintenance, not an occasional visit.",
        "Puerto Varas centre is close; the value is being able to leave its noise behind.",
      ],
    },
  },
  alegre: {
    tagline: "Bay, timber and the grey hour.",
    description:
      "A restored home in Cerro Alegre, preserving timber, generous height and a lookout over the bay. The interior has been opened respectfully: fewer partitions, more port light. A real port-city home, not a painted lodge.",
    highlights: [
      "Lookout over Valparaíso Bay",
      "Restored original joinery",
      "Three levels, with living space above",
      "Steps from Atkinson Promenade",
    ],
    analysis: {
      summary:
        "A listed Cerro Alegre home with bay views. Valparaíso is about character and slope, not a new-build apartment.",
      comments: [
        "The hillside and nearby lift matter as much as floor area; visit on a rainy weekday.",
        "A 1924 restoration requires sound roofing and moisture control.",
        "Three bedrooms on the hill make this a home to live in, not a disguised weekend rental.",
      ],
    },
  },
};
