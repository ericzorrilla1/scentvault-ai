import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "es";

const DICT = {
  en: {
    // Nav & Chrome
    navRecommender: "Recommender",
    navDeals: "Deal Finder",
    navReleases: "Release Radar",
    navShelf: "My Shelf",
    navNotes: "Notes & Molecules",
    brandCaption: "Haute Parfumerie Vault",
    curatorAccess: "Curator access",
    footerTagline: "Trusted US discounters only: FragranceNet, Jomashop, MaxAroma.",
    affiliateDisclosure:
      "ScentVault AI compares prices across trusted retailers and may earn a commission from qualifying purchases at no extra cost to you.",

    // Recommender
    recEyebrow: "Chamber I — The Recommender",
    recTitle: "Tell us the hour.",
    recItalic: "We'll find the bottle.",
    recSub:
      "Three honest picks from designer, niche and Middle Eastern houses — with interactive note pyramids, realistic performance, and what you should actually pay at trusted discounters.",
    labelGender: "Gender",
    labelSeason: "Season / Weather",
    labelOccasion: "Occasion",
    labelProfile: "Scent Profile",
    labelMaxBudget: "Max budget",
    labelCollectorNotes: "Collector notes (optional)",
    notesPlaceholder: "I already own Aventus and Bleu de Chanel. Avoid heavy oud.",
    btnFind: "Find My Fragrance",
    btnConsulting: "Consulting the vault",
    recLoadingEyebrow: "Consulting the vault",
    recLoadingSub: "Curating 3 collector picks for",
    recEmpty: "Choose your conditions, then open the vault.",
    recError: "The recommender couldn't respond. Try once more.",
    estRetail: "Est. retail",
    discounter: "Discounter",
    save: "Save",
    pick: "Pick",
    longevity: "Longevity",
    projection: "Projection",

    // Deal Finder
    dealsEyebrow: "Chamber II — Deal Finder",
    dealsTitle: "Retail is a suggestion.",
    dealsItalic: "Pay the collector's price.",
    dealsSub:
      "Boutique sticker against the best verified price at FragranceNet, Jomashop and MaxAroma. Search any fragrance in the world to compare live discounter deals.",
    statBottles: "Bottles tracked",
    statAvgSaving: "Average saving",
    statDeepestCut: "Deepest cut",
    statHouses: "Houses",
    searchPlaceholder: "Search ANY fragrance in the world (e.g. Bleu de Chanel, Dior Homme Intense)…",
    btnSearchWorld: "Lookup Any Bottle",
    searchingWorld: "Looking up…",
    universalResultLabel: "Universal Vault Lookup",
    universalCachedHint: "Cached in ScentVault for instant future lookups",
    universalEmptyCta: "Not in the catalog yet? Look up",
    allHouses: "All houses",
    allCategories: "All categories",
    sortSavings: "Biggest savings",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    sortNameAsc: "Name A–Z",
    retail: "Retail",
    best: "Best",
    notePyramid: "Note pyramid",
    addToShelf: "Add to shelf",
    addToMyShelf: "Add to My Shelf",
    clearFilters: "Clear filters",
    checkStore: "Check",
    tapNoteHint: "Tap any note or molecule to decode what it smells like",

    // Releases
    relEyebrow: "Chamber III — Release Radar",
    relTitle: "Before the hype",
    relItalic: "reaches the counter.",
    relSub: "Upcoming and newly announced bottles across designer, niche and Middle Eastern houses, with interactive note previews.",
    allHousesChip: "All houses",
    anyHypeChip: "Any hype",
    source: "Source",
    relEmptyTitle: "The radar is quiet.",
    relEmptyBody: "No announcements match these filters yet. Check back — houses rarely stay silent for long.",

    // Shelf
    shelfEyebrow: "Chamber IV — My Digital Shelf",
    shelfSharedEyebrow: "A collector's shelf",
    shelfTitle: "Your collection,",
    shelfItalic: "under glass.",
    shelfSub: "Every bottle you own, rated and annotated. Share it as a card your fellow collectors will actually screenshot.",
    shelfSharedSub: "Viewing a shared collection.",
    bottles: "Bottles",
    avgRating: "Avg rating",
    addBottle: "Add bottle",
    shareShelf: "Share My Shelf",
    startOwnShelf: "Start your own shelf",
    signature: "Signature",
    markSignature: "Mark signature",
    shelfEmptyTitle: "An empty shelf, for now.",
    shelfEmptyBody: "The best collections start with one honest bottle. Add the one you reach for most.",
    placeFirstBottle: "Place your first bottle",

    // Note Decoder
    decoderEyebrow: "Scent Note & Molecule Decoder",
    whatDoesItSmellLike: "What does it actually smell like?",
    roleInFragrance: "Role in a fragrance",
    famousPerfumes: "Famous perfumes showcasing it",
    explorerTitle: "Scent Notes & Molecules",
    explorerSub: "Tap any ingredient to uncover what it really smells like in everyday life — no perfumery jargon.",
    explorerSearch: "Search a note or molecule (e.g. Ambroxan, Oud, Bergamot, Iso E Super)…",
    filterAll: "All",
    filterTop: "Top Notes",
    filterHeart: "Heart Notes",
    filterBase: "Base Notes",
    filterMolecules: "Molecules",
    openExplorer: "Explore all notes & molecules",
    topLabel: "Top",
    heartLabel: "Heart",
    baseLabel: "Base",

    // Common states
    tryAgain: "Try again",
    errorEyebrow: "The vault door stuck",
    errorTitle: "We couldn't open this drawer.",
    errorBody: "A connection hiccup. Your data is safe.",
  },
  es: {
    // Nav & Chrome
    navRecommender: "Recomendador",
    navDeals: "Buscador de Ofertas",
    navReleases: "Radar de Lanzamientos",
    navShelf: "Mi Estante",
    navNotes: "Notas y Moléculas",
    brandCaption: "Bóveda de Alta Perfumería",
    curatorAccess: "Acceso curador",
    footerTagline: "Solo tiendas de confianza en EE. UU.: FragranceNet, Jomashop, MaxAroma.",
    affiliateDisclosure:
      "ScentVault AI compara precios en tiendas de confianza y puede recibir una comisión por compras elegibles sin costo adicional para ti.",

    // Recommender
    recEyebrow: "Cámara I — El Recomendador",
    recTitle: "Dinos la ocasión.",
    recItalic: "Encontraremos la botella.",
    recSub:
      "Tres recomendaciones honestas de casas de diseñador, nicho y Medio Oriente — con pirámides de notas interactivas, rendimiento real y precios en tiendas de descuento.",
    labelGender: "Género",
    labelSeason: "Estación / Clima",
    labelOccasion: "Ocasión",
    labelProfile: "Perfil Olfativo",
    labelMaxBudget: "Presupuesto máx.",
    labelCollectorNotes: "Notas del coleccionista (opcional)",
    notesPlaceholder: "Ya tengo Aventus y Bleu de Chanel. Evitar oud pesado.",
    btnFind: "Encontrar Mi Fragancia",
    btnConsulting: "Consultando la bóveda",
    recLoadingEyebrow: "Consultando la bóveda",
    recLoadingSub: "Seleccionando 3 joyas para",
    recEmpty: "Elige tus preferencias y abre la bóveda.",
    recError: "El recomendador no pudo responder. Intenta de nuevo.",
    estRetail: "Precio boutique",
    discounter: "Descuento",
    save: "Ahorra",
    pick: "Opción",
    longevity: "Duración",
    projection: "Proyección",

    // Deal Finder
    dealsEyebrow: "Cámara II — Buscador de Ofertas",
    dealsTitle: "El precio oficial es sugerido.",
    dealsItalic: "Paga precio de coleccionista.",
    dealsSub:
      "Precio de boutique frente al mejor precio verificado en FragranceNet, Jomashop y MaxAroma. Busca cualquier perfume del mundo para comparar ofertas.",
    statBottles: "Botellas rastreadas",
    statAvgSaving: "Ahorro promedio",
    statDeepestCut: "Mayor descuento",
    statHouses: "Casas",
    searchPlaceholder: "Busca CUALQUIER perfume del mundo (ej. Bleu de Chanel, Dior Homme Intense)…",
    btnSearchWorld: "Buscar Cualquier Perfume",
    searchingWorld: "Buscando…",
    universalResultLabel: "Búsqueda Universal",
    universalCachedHint: "Guardado en ScentVault para futuras búsquedas al instante",
    universalEmptyCta: "¿No está en el catálogo? Buscar",
    allHouses: "Todas las casas",
    allCategories: "Todas las categorías",
    sortSavings: "Mayor ahorro",
    sortPriceAsc: "Precio: menor a mayor",
    sortPriceDesc: "Precio: mayor a menor",
    sortNameAsc: "Nombre A–Z",
    retail: "Boutique",
    best: "Mejor",
    notePyramid: "Pirámide de notas",
    addToShelf: "Añadir al estante",
    addToMyShelf: "Añadir a Mi Estante",
    clearFilters: "Limpiar filtros",
    checkStore: "Ver en",
    tapNoteHint: "Toca cualquier nota o molécula para descubrir a qué huele realmente",

    // Releases
    relEyebrow: "Cámara III — Radar de Lanzamientos",
    relTitle: "Antes de que el hype",
    relItalic: "llegue al mostrador.",
    relSub: "Próximos lanzamientos y novedades de casas de diseñador, nicho y Medio Oriente, con notas interactivas.",
    allHousesChip: "Todas las casas",
    anyHypeChip: "Cualquier nivel",
    source: "Fuente",
    relEmptyTitle: "El radar está tranquilo.",
    relEmptyBody: "Ningún lanzamiento coincide con estos filtros por ahora.",

    // Shelf
    shelfEyebrow: "Cámara IV — Mi Estante Digital",
    shelfSharedEyebrow: "Estante de coleccionista",
    shelfTitle: "Tu colección,",
    shelfItalic: "bajo cristal.",
    shelfSub: "Cada botella que posees, calificada y anotada. Compártela como una tarjeta digna de coleccionistas.",
    shelfSharedSub: "Viendo una colección compartida.",
    bottles: "Botellas",
    avgRating: "Calificación prom.",
    addBottle: "Añadir botella",
    shareShelf: "Compartir Mi Estante",
    startOwnShelf: "Crea tu propio estante",
    signature: "Firma",
    markSignature: "Marcar firma",
    shelfEmptyTitle: "Un estante vacío, por ahora.",
    shelfEmptyBody: "Las mejores colecciones comienzan con una sola botella inolvidable.",
    placeFirstBottle: "Coloca tu primera botella",

    // Note Decoder
    decoderEyebrow: "Decodificador de Notas y Moléculas",
    whatDoesItSmellLike: "¿A qué huele realmente?",
    roleInFragrance: "Rol en la fragancia",
    famousPerfumes: "Perfumes icónicos que la destacan",
    explorerTitle: "Notas y Moléculas Olfativas",
    explorerSub: "Toca cualquier ingrediente para descubrir a qué huele en la vida real — sin clichés.",
    explorerSearch: "Buscar nota o molécula (ej. Ambroxan, Oud, Bergamota, Iso E Super)…",
    filterAll: "Todas",
    filterTop: "Salida",
    filterHeart: "Corazón",
    filterBase: "Fondo",
    filterMolecules: "Moléculas",
    openExplorer: "Explorar todas las notas y moléculas",
    topLabel: "Salida",
    heartLabel: "Corazón",
    baseLabel: "Fondo",

    // Common states
    tryAgain: "Intentar de nuevo",
    errorEyebrow: "La bóveda se atascó",
    errorTitle: "No pudimos abrir este cajón.",
    errorBody: "Un pequeño fallo de conexión. Tus datos están seguros.",
  },
} as const;

export type I18nKey = keyof typeof DICT.en;

export const OPTION_LABELS_ES: Record<string, string> = {
  // Gender
  Men: "Hombre",
  Women: "Mujer",
  Unisex: "Unisex",
  All: "Todos",
  // Seasons
  "Deep Winter / Cold": "Invierno / Frío",
  "Summer / Hot": "Verano / Calor",
  "Spring / Fall": "Primavera / Otoño",
  "All-Year": "Todo el Año",
  // Occasions
  "Office / Daily": "Oficina / Diario",
  "Date Night": "Cita Nocturna",
  "Club / Party": "Club / Fiesta",
  "Formal / Black Tie": "Formal / Gala",
  // Scent Profiles
  "Citrus / Fresh": "Cítrico / Fresco",
  "Woody / Earthy": "Amaderado / Terroso",
  "Vanilla / Sweet": "Vainilla / Dulce",
  "Incense / Smoky": "Incienso / Ahumado",
  "Iris / Powdery": "Iris / Atalcado",
  "Boozy / Spicy": "Licoroso / Especiado",
  "Marine / Aquatic": "Marino / Acuático",
  "Leather / Suede": "Cuero / Gamuza",
  "Oud / Resinous": "Oud / Resinoso",
  "Fruity / Tropical": "Frutal / Tropical",
  "Aromatic / Fougere": "Aromático / Fougère",
  // Categories
  Designer: "Diseñador",
  Niche: "Nicho",
  "Middle Eastern": "Medio Oriente",
  // Hype
  Grailed: "Santo Grial",
  High: "Alto",
  Moderate: "Moderado",
  "Under the Radar": "Bajo el Radar",
};

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: I18nKey) => string;
  trOption: (v: string) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT.en[k],
  trOption: (v) => v,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("sv_lang") === "es" ? "es" : "en";
    } catch {
      return "en";
    }
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("sv_lang", l);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (k: I18nKey) => DICT[lang][k];
  const trOption = (v: string) => (lang === "es" ? OPTION_LABELS_ES[v] || v : v);

  return (
    <LangContext.Provider value={{ lang, setLang, t, trOption }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
