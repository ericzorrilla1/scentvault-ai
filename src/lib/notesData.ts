export interface ScentNoteInfo {
  id: string;
  name: string;
  nameEs: string;
  aliases?: string[];
  role: "Top" | "Heart" | "Base";
  isMolecule?: boolean;
  familyEn: string;
  familyEs: string;
  smellsLikeEn: string;
  smellsLikeEs: string;
  roleNoteEn: string;
  roleNoteEs: string;
  famousPerfumes: string[];
}

export const SCENT_NOTES: ScentNoteInfo[] = [
  {
    id: "bergamot",
    name: "Bergamot",
    nameEs: "Bergamota",
    aliases: ["calabrian bergamot", "bergamot zest"],
    role: "Top",
    familyEn: "Citrus",
    familyEs: "Cítrico",
    smellsLikeEn:
      "The crisp aromatic oil mist when you snap an Earl Grey tea bag open next to a freshly zested green lime—bitter-bright peel with a tiny floral sparkle, never sugary.",
    smellsLikeEs:
      "El aceite aromático y brillante que salta al abrir una bolsita de té Earl Grey junto a la cáscara recién rallada de una lima verde: cítrico seco, elegante y apenas floral, nunca empalagoso.",
    roleNoteEn: "Opens the fragrance for the first 10–20 minutes, lifting heavier woods and resins so the spray feels tailored and radiant.",
    roleNoteEs: "Abre la fragancia durante los primeros 10–20 minutos, dando luminosidad y aire a maderas y resinas más densas.",
    famousPerfumes: ["Creed Aventus", "Dior Sauvage", "Acqua di Parma Colonia"],
  },
  {
    id: "oud",
    name: "Oud (Agarwood)",
    nameEs: "Oud (Madera de Agar)",
    aliases: ["agarwood", "agarwood (oud)", "oud wood", "cambodian oud"],
    role: "Base",
    familyEn: "Resinous Wood",
    familyEs: "Madera Resinosa",
    smellsLikeEn:
      "Dark, rain-soaked antique temple wood, warm pipe smoke, cured saddle leather, and a faint medicinal balsam—deep, hypnotic, and unmistakably opulent.",
    smellsLikeEs:
      "Madera antigua impregnada de lluvia, humo suave de pipa, cuero curado y un matiz balsámico oscuro: profundo, hipnótico e inconfundiblemente opulento.",
    roleNoteEn: "Anchors the drydown for 10+ hours, adding shadowy complexity, warmth, and dramatic trail.",
    roleNoteEs: "Ancla el secado por más de 10 horas, aportando profundidad oscura, calidez y una estela imponente.",
    famousPerfumes: ["Tom Ford Oud Wood", "Amouage Interlude Man", "Initio Oud for Greatness"],
  },
  {
    id: "ambroxan",
    name: "Ambroxan",
    nameEs: "Ambroxán",
    aliases: ["ambergris", "ambrox", "cetalox"],
    role: "Base",
    isMolecule: true,
    familyEn: "Ambergris Molecule",
    familyEs: "Molécula de Ámbar Gris",
    smellsLikeEn:
      "Sun-warmed bare skin after an ocean swim, dry sea salt on warm driftwood, and crisp freshly ironed white cotton—airy, mineral, and magnetic.",
    smellsLikeEs:
      "Piel cálida bajo el sol después del mar, sal mineral sobre madera seca a la deriva y algodón blanco recién planchado: limpio, salino y magnético.",
    roleNoteEn: "Acts as a modern projection engine and skin-chemistry booster, making fresh or woody scents radiate for hours.",
    roleNoteEs: "Funciona como motor de proyección moderno, haciendo que notas frescas o amaderadas irradien durante horas.",
    famousPerfumes: ["Dior Sauvage", "Maison Francis Kurkdjian Baccarat Rouge 540", "Juliette Has a Gun Not a Perfume"],
  },
  {
    id: "iso-e-super",
    name: "Iso E Super",
    nameEs: "Iso E Super",
    aliases: ["cedarwood molecule", "timbersilk"],
    role: "Base",
    isMolecule: true,
    familyEn: "Velvet Wood Molecule",
    familyEs: "Molécula de Madera Aterciopelada",
    smellsLikeEn:
      "Freshly sharpened cedar pencils, warm dry paper inside a luxury hardcover book, and clean cashmere—subtle up close, yet leaves an addictive woody aura in the air.",
    smellsLikeEs:
      "Lápices de cedro recién afilados, papel cálido de un libro de lujo y cachemira limpia: sutil de cerca, pero deja una estela amaderada adictiva al pasar.",
    roleNoteEn: "Smooths sharp edges between notes and adds a sheer, weightless woody halo that comes and goes all day.",
    roleNoteEs: "Suaviza las aristas entre ingredientes y crea un halo amaderado ligero que aparece y desaparece todo el día.",
    famousPerfumes: ["Escentric Molecules Molecule 01", "Terre d'Hermès", "Bleu de Chanel"],
  },
  {
    id: "tonka-bean",
    name: "Tonka Bean",
    nameEs: "Haba Tonka",
    aliases: ["tonka", "coumarin"],
    role: "Base",
    familyEn: "Balsamic / Gourmand",
    familyEs: "Balsámico / Gourmand",
    smellsLikeEn:
      "Toasted marzipan almonds, warm pipe tobacco, freshly mown sweet hay, and a dusting of dark cinnamon—far drier and more nutty than plain frosting vanilla.",
    smellsLikeEs:
      "Almendras tostadas tipo mazapán, tabaco dulce de pipa, heno seco al sol y un toque de canela oscura: mucho más seco y tostado que una vainilla de repostería.",
    roleNoteEn: "Rounds out spicy and fougère bases with a plush, cozy sweetness that clings to wool and skin.",
    roleNoteEs: "Redondea bases especiadas y fougère con una calidez envolvente que se adhiere a la piel y a la lana.",
    famousPerfumes: ["Jean Paul Gaultier Le Beau Le Parfum", "Xerjoff Naxos", "Guerlain Tonka Impériale"],
  },
  {
    id: "iris",
    name: "Iris (Orris Butter)",
    nameEs: "Iris (Manteca de Orris)",
    aliases: ["orris", "orris butter", "tuscan iris", "iris pallida"],
    role: "Heart",
    familyEn: "Powdery Floral",
    familyEs: "Floral Atalcado",
    smellsLikeEn:
      "Cool suede gloves, vintage luxury lipstick wax, damp spring earth, and starched linen—never a loud garden flower, but ultra-refined, dry, and aristocratic.",
    smellsLikeEs:
      "Guantes de gamuza fina, cera elegante de labial clásico, tierra fresca y lino almidonado: no huele a flor de jardín, sino a elegancia seca y aristocrática.",
    roleNoteEn: "Creates a tailored, powdery silk texture in the heart that makes leather, woods, or amber feel effortlessly dressed-up.",
    roleNoteEs: "Crea una textura sedosa y atalcada en el corazón que eleva cueros, maderas y ámbares a un nivel formal.",
    famousPerfumes: ["Dior Homme Intense", "Prada L'Homme", "Givenchy Gentleman Reserve Privée"],
  },
  {
    id: "vetiver",
    name: "Vetiver",
    nameEs: "Vetiver",
    aliases: ["haitian vetiver", "java vetiver", "vetiver oil", "java vetiver oil"],
    role: "Base",
    familyEn: "Earthy Root",
    familyEs: "Raíz Terrosa",
    smellsLikeEn:
      "Damp forest roots pulled from cool soil after rain, sun-dried tall grass, and a whisper of campfire smoke—crisp, green, and grounded.",
    smellsLikeEs:
      "Raíces frescas sacadas de tierra húmeda tras la lluvia, pasto seco al sol y un susurro de humo de leña: seco, verde y con carácter.",
    roleNoteEn: "Provides an architectural, non-sweet backbone that keeps citrus and woody scents sharp and masculine-tailored.",
    roleNoteEs: "Aporta una columna vertebral arquitectónica y nada dulce que mantiene limpias y firmes las fragancias cítricas o amaderadas.",
    famousPerfumes: ["Lalique Encre Noire A L'Extreme", "Terre d'Hermès", "Tom Ford Grey Vetiver"],
  },
  {
    id: "benzoin",
    name: "Benzoin",
    nameEs: "Benjuí",
    aliases: ["siam benzoin", "styrax"],
    role: "Base",
    familyEn: "Amber Resin",
    familyEs: "Resina Ambarada",
    smellsLikeEn:
      "Warm golden tree sap heated in the sun, melted brown sugar on toasted oak, and soft church resin—silky and soothing without smelling like candy.",
    smellsLikeEs:
      "Savia dorada de árbol tibia al sol, azúcar moreno fundido sobre roble tostado y resina suave de iglesia: sedoso y reconfortante sin ser empalagoso.",
    roleNoteEn: "Acts as a natural fixative that binds volatile spices and woods together into a glowing amber drydown.",
    roleNoteEs: "Actúa como fijador natural que une especias y maderas en un fondo ambarado brillante y duradero.",
    famousPerfumes: ["Lalique Encre Noire A L'Extreme", "Bentley for Men Intense", "Prada Candy"],
  },
  {
    id: "cardamom",
    name: "Cardamom",
    nameEs: "Cardamomo",
    aliases: ["guatemalan cardamom", "green cardamom"],
    role: "Top",
    familyEn: "Aromatic Spice",
    familyEs: "Especia Aromática",
    smellsLikeEn:
      "Cracked green spice pods steeping in spiced chai tea, cool eucalyptus air, and warm citrus peel—inviting, brisk, and softly sensual.",
    smellsLikeEs:
      "Vainas verdes recién molidas en té chai especiado, un destello fresco casi mentolado y cáscara cítrica cálida: acogedor, vibrante y sensual.",
    roleNoteEn: "Bridges bright openings into warm amber or woody hearts, making date-night scents immediately approachable.",
    roleNoteEs: "Conecta salidas frescas con corazones cálidos y amaderados, ideal para citas nocturnas.",
    famousPerfumes: ["YSL La Nuit de L'Homme", "Dolce & Gabbana The One EDP", "Parfums de Marly Layton"],
  },
  {
    id: "labdanum",
    name: "Labdanum",
    nameEs: "Ládano",
    aliases: ["cistus labdanum", "rockrose"],
    role: "Base",
    familyEn: "Balsamic Resin",
    familyEs: "Resina Balsámica",
    smellsLikeEn:
      "Warm Mediterranean pine resin, dark dried figs, worn leather jacket lining, and sun-baked stone—the true smoky heart of classic amber accords.",
    smellsLikeEs:
      "Resina cálida del Mediterráneo, higos secos oscuros, forro de chaqueta de cuero y piedra al sol: el verdadero alma ahumada del acorde ámbar.",
    roleNoteEn: "Gives amber and incense fragrances their dark, leathery depth and multi-hour staying power.",
    roleNoteEs: "Otorga a los perfumes ambarados e inciensados su profundidad coriácea y larga duración.",
    famousPerfumes: ["Amouage Interlude Man", "Bleu de Chanel Parfum", "Maison Francis Kurkdjian Grand Soir"],
  },
  {
    id: "incense",
    name: "Incense (Olibanum)",
    nameEs: "Incienso (Olíbano)",
    aliases: ["olibanum", "frankincense", "olibanum (incense)", "church incense", "myrrh"],
    role: "Heart",
    familyEn: "Smoky Resin",
    familyEs: "Resina Ahumada",
    smellsLikeEn:
      "Cool stone cathedral air, crisp piney white smoke curling off glowing charcoal, and dry lemony resin—contemplative and clean, not heavy barbecue smoke.",
    smellsLikeEs:
      "Aire fresco de catedral de piedra, humo blanco y resinoso sobre carbón encendido con un matiz seco alimonado: limpio y místico, no humo pesado.",
    roleNoteEn: "Adds spiritual mystery, coolness, and vertical lift to dark woods, aquatics, and spices.",
    roleNoteEs: "Añade misterio, frescura vertical y sofisticación a maderas oscuras, acuáticos y especias.",
    famousPerfumes: ["Amouage Interlude Man", "Giorgio Armani Acqua di Giò Parfum", "Commes des Garçons Avignon"],
  },
  {
    id: "leather",
    name: "Leather & Suede",
    nameEs: "Cuero y Gamuza",
    aliases: ["suede", "smoked leather", "birch tar", "isobutyl quinoline"],
    role: "Base",
    familyEn: "Leather",
    familyEs: "Cuero",
    smellsLikeEn:
      "Stepping into a brand-new Italian sports car or slipping on a butter-soft lambskin jacket—dry, subtly smoky, tactile, and bold.",
    smellsLikeEs:
      "Entrar en un auto deportivo italiano recién salido de fábrica o ponerse una chaqueta de piel suave: seco, ligeramente ahumado y seguro.",
    roleNoteEn: "Commands presence in the drydown, turning florals, iris, or fruits into unmistakable statement scents.",
    roleNoteEs: "Domina el secado con carácter, transformando flores, iris o frutas en perfumes con presencia.",
    famousPerfumes: ["Tom Ford Ombré Leather", "Tom Ford Tuscan Leather", "Dior Homme Parfum"],
  },
  {
    id: "vanilla",
    name: "Bourbon Vanilla",
    nameEs: "Vainilla Bourbon",
    aliases: ["vanilla", "vanilla bean", "madagascar vanilla"],
    role: "Base",
    familyEn: "Gourmand / Amber",
    familyEs: "Gourmand / Ámbar",
    smellsLikeEn:
      "Splitting open a dark, oily Madagascar vanilla pod soaked in aged dark rum—boozy, woody, and velvety rather than sugary cupcake icing.",
    smellsLikeEs:
      "Abrir una vaina oscura y aceitosa de vainilla de Madagascar macerada en ron añejo: licorosa, amaderada y aterciopelada, nunca infantil.",
    roleNoteEn: "Softens sharp spices, tobacco, and smoke while wrapping the drydown in a crowd-pleasing golden warmth.",
    roleNoteEs: "Suaviza especias, tabaco y humo envolviendo el fondo en una calidez dorada irresistible.",
    famousPerfumes: ["Viktor&Rolf Spicebomb Extreme", "Parfums de Marly Althaïr", "Azzaro The Most Wanted Parfum"],
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    nameEs: "Sándalo",
    aliases: ["mysore sandalwood", "new caledonian sandalwood", "australian sandalwood"],
    role: "Base",
    familyEn: "Creamy Wood",
    familyEs: "Madera Cremosa",
    smellsLikeEn:
      "Warm satin-smooth carved wood, steamed milk with a pinch of nutmeg, and sunlit temple floorboards—lush, calming, and skin-like.",
    smellsLikeEs:
      "Madera tallada tibia y suave como satén, leche vaporizada con una pizca de nuez moscada y madera cálida al sol: sereno y envolvente.",
    roleNoteEn: "Acts as a velvety pillow in the base, extending longevity and making harsh notes feel plush.",
    roleNoteEs: "Sirve de base aterciopelada que prolonga la duración y vuelve sedosas las notas intensas.",
    famousPerfumes: ["Bleu de Chanel Parfum", "Le Labo Santal 33", "Creed Original Santal"],
  },
  {
    id: "cedar",
    name: "Cedarwood",
    nameEs: "Cedro",
    aliases: ["atlas cedar", "virginia cedar", "cedarwood"],
    role: "Base",
    familyEn: "Dry Wood",
    familyEs: "Madera Seca",
    smellsLikeEn:
      "Opening a Spanish cigar humidor or fresh cedarwood shoe trees—dry, crisp, slightly resinous sawdust with clean masculine structure.",
    smellsLikeEs:
      "Abrir un humidor de puros o madera de cedro recién cepillada: seco, limpio, ligeramente resinoso y con estructura clásica.",
    roleNoteEn: "Builds a sturdy, non-sweet wooden frame under citrus, aromatic herbs, and fruity tops.",
    roleNoteEs: "Construye una estructura amaderada firme y seca debajo de cítricos, hierbas aromáticas y frutas.",
    famousPerfumes: ["Nishane Hacivat", "Mancera Cedrat Boise", "YSL Y Eau de Parfum"],
  },
  {
    id: "tobacco",
    name: "Tobacco Leaf",
    nameEs: "Hoja de Tabaco",
    aliases: ["tobacco", "smoked tobacco", "sweet tobacco"],
    role: "Base",
    familyEn: "Warm Aromatic",
    familyEs: "Aromático Cálido",
    smellsLikeEn:
      "Unlit golden cured cigar leaves inside a cedar box—honeyed, leathery, dried-fruit warmth, never stale cigarette ash.",
    smellsLikeEs:
      "Hojas doradas de tabaco curado sin encender dentro de una caja de cedro: cálido, amielado y con matices de fruta seca, nunca ceniza.",
    roleNoteEn: "Delivers rich, dark evening allure, especially when paired with honey, rum, cherry, or vanilla.",
    roleNoteEs: "Aporta un atractivo nocturno intenso, especialmente combinado con miel, ron o vainilla.",
    famousPerfumes: ["Xerjoff Naxos", "Tom Ford Tobacco Vanille", "Maison Margiela Jazz Club"],
  },
  {
    id: "patchouli",
    name: "Patchouli",
    nameEs: "Pachulí",
    aliases: ["patchouli leaf", "indonesian patchouli"],
    role: "Base",
    familyEn: "Earthy / Woody",
    familyEs: "Terroso / Amaderado",
    smellsLikeEn:
      "Rich dark cocoa powder dusted over damp autumn forest soil and dried cellar leaves—earthy, slightly chocolatey, and grounding.",
    smellsLikeEs:
      "Cacao oscuro espolvoreado sobre tierra húmeda de bosque en otoño y hojas secas: terroso, con un guiño achocolatado y gran profundidad.",
    roleNoteEn: "Supercharges longevity and adds dark chypre contrast to sweet fruits, roses, and ambers.",
    roleNoteEs: "Multiplica la duración y aporta contraste oscuro a frutas dulces, rosas y ámbares.",
    famousPerfumes: ["Creed Aventus", "Nishane Hacivat", "Chanel Coromandel"],
  },
  {
    id: "oakmoss",
    name: "Oakmoss",
    nameEs: "Musgo de Roble",
    aliases: ["moss", "evernyl"],
    role: "Base",
    familyEn: "Chypre / Forest",
    familyEs: "Chipre / Bosque",
    smellsLikeEn:
      "Cool velvety green moss clinging to damp oak bark after rain, with an inky, mineral, slightly briny forest freshness.",
    smellsLikeEs:
      "Musgo verde aterciopelado sobre corteza húmeda de roble tras la lluvia, con un toque mineral y fresco de bosque profundo.",
    roleNoteEn: "Gives chypre and fougère classics their unmistakable crisp, timeless green-woody trail.",
    roleNoteEs: "Da a los clásicos chipre y fougère su estela verde, seca e inconfundiblemente atemporal.",
    famousPerfumes: ["Nishane Hacivat", "Creed Aventus", "Versace Eros Energy"],
  },
  {
    id: "saffron",
    name: "Saffron",
    nameEs: "Azafrán",
    aliases: ["red saffron"],
    role: "Top",
    familyEn: "Luxury Spice",
    familyEs: "Especia de Lujo",
    smellsLikeEn:
      "Warm crimson spice threads steeped in hot milk, faint metallic leather, and dry parchment—luminous, regal, and slightly bittersweet.",
    smellsLikeEs:
      "Hebras rojas de azafrán tibias, un brillo metálico sutil sobre cuero fino y pergamino seco: luminoso, regio y ligeramente agridulce.",
    roleNoteEn: "Adds instant opulence and a gleaming, airy-spicy edge to oud, ambergris, and woods.",
    roleNoteEs: "Aporta opulencia inmediata y un destello especiado-luminoso al oud, ámbar gris y maderas.",
    famousPerfumes: ["MFK Baccarat Rouge 540", "Initio Side Effect", "Viktor&Rolf Spicebomb Extreme"],
  },
  {
    id: "lavender",
    name: "Lavender",
    nameEs: "Lavanda",
    aliases: ["french lavender"],
    role: "Heart",
    familyEn: "Aromatic Herb",
    familyEs: "Hierba Aromática",
    smellsLikeEn:
      "Crushing fresh purple herb stems between your fingers next to a warm barbershop hot towel—clean, herbaceous, and calmly crisp.",
    smellsLikeEs:
      "Frotar tallos frescos de hierba aromática junto a una toalla tibia de barbería clásica: limpio, herbal y serenamente nítido.",
    roleNoteEn: "The cornerstone of fougère perfumery, balancing sweet vanilla, honey, and spices with clean structure.",
    roleNoteEs: "Pilar de la perfumería fougère; equilibra vainilla, miel y especias con frescura estructurada.",
    famousPerfumes: ["Dior Sauvage Elixir", "Xerjoff Naxos", "Jean Paul Gaultier Le Male Elixir"],
  },
  {
    id: "pineapple",
    name: "Pineapple",
    nameEs: "Piña",
    aliases: ["smoky pineapple"],
    role: "Top",
    familyEn: "Tropical Fruit",
    familyEs: "Fruta Tropical",
    smellsLikeEn:
      "Chilled golden pineapple sliced fresh with a bright, tart-juicy tang that sparkles against smoky woods rather than turning syrupy.",
    smellsLikeEs:
      "Piña dorada recién cortada con un punto ácido, jugoso y chispeante que brilla frente a maderas ahumadas sin volverse jarabe.",
    roleNoteEn: "Delivers an immediate, energetic crowd-pleasing opening with crisp tropical contrast.",
    roleNoteEs: "Ofrece una salida energética y llamativa con contraste tropical muy nítido.",
    famousPerfumes: ["Creed Aventus", "Nishane Hacivat", "Jean Paul Gaultier Le Beau Le Parfum"],
  },
  {
    id: "rum",
    name: "Dark Rum & Whiskey",
    nameEs: "Ron Oscuro y Whisky",
    aliases: ["whiskey", "cognac", "boozy notes", "boozy"],
    role: "Heart",
    familyEn: "Boozy / Amber",
    familyEs: "Licoroso / Ámbar",
    smellsLikeEn:
      "Swirling aged oak-barrel spirits in a crystal glass—warm charred stave wood, dark molasses, and golden spice vapor.",
    smellsLikeEs:
      "Agitar un licor añejado en barrica de roble en copa de cristal: madera tostada, melaza oscura y vapor especiado cálido.",
    roleNoteEn: "Injects intoxicating evening warmth and depth into cold-weather leather, iris, and tobacco blends.",
    roleNoteEs: "Inyecta calidez nocturna embriagadora en mezclas invernales de cuero, iris y tabaco.",
    famousPerfumes: ["Initio Side Effect", "Maison Margiela Jazz Club", "Givenchy Gentleman Reserve Privée"],
  },
  {
    id: "cinnamon",
    name: "Cinnamon Bark",
    nameEs: "Corteza de Canela",
    aliases: ["cinnamon", "ceylon cinnamon"],
    role: "Heart",
    familyEn: "Warm Spice",
    familyEs: "Especia Cálida",
    smellsLikeEn:
      "Dry rolled Ceylon cinnamon sticks snapped in half—warm, woody, slightly fiery bark without synthetic red-hot candy sweetness.",
    smellsLikeEs:
      "Ramas secas de canela de Ceilán partidas a la mitad: corteza cálida, amaderada y picante sin sabor a caramelo artificial.",
    roleNoteEn: "Turns up the heat in winter compositions, pairing naturally with apple, honey, vanilla, and dates.",
    roleNoteEs: "Eleva la temperatura en perfumes invernales, brillando junto a manzana, miel, vainilla y dátiles.",
    famousPerfumes: ["Lattafa Khamrah", "Dior Sauvage Elixir", "Xerjoff Naxos"],
  },
  {
    id: "hedione",
    name: "Hedione",
    nameEs: "Hediona",
    role: "Heart",
    isMolecule: true,
    familyEn: "Radiant Floral Molecule",
    familyEs: "Molécula Floral Radiante",
    smellsLikeEn:
      "Sunlight filtering through translucent jasmine petals and cool morning breeze—weightless, luminous, and subtly magnetic.",
    smellsLikeEs:
      "Luz solar atravesando pétalos translúcidos de jazmín con brisa fresca de mañana: ligero, radiante y sutilmente magnético.",
    roleNoteEn: "Opens up dense fragrances so they breathe and project effortlessly instead of sitting heavy on skin.",
    roleNoteEs: "Da aire y difusión a fragancias densas para que proyecten con ligereza en lugar de sentirse pesadas.",
    famousPerfumes: ["Initio Side Effect", "Dior Eau Sauvage", "MFK Aqua Universalis"],
  },
  {
    id: "cashmeran",
    name: "Cashmeran",
    nameEs: "Cashmerán",
    role: "Base",
    isMolecule: true,
    familyEn: "Musk-Wood Molecule",
    familyEs: "Molécula Almizcle-Madera",
    smellsLikeEn:
      "Warm rain hitting sun-baked concrete, soft brushed wool sweater, and faint spiced pine—cozy, plush, and tactile.",
    smellsLikeEs:
      "Lluvia tibia sobre piedra al sol, suéter de lana suave y un matiz sutil de pino especiado: acogedor y táctil.",
    roleNoteEn: "Weaves a cashmere-like musky warmth into the drydown that feels intimate and modern.",
    roleNoteEs: "Teje una calidez almizclada tipo cachemira en el fondo, moderna e íntima.",
    famousPerfumes: ["Xerjoff Naxos", "Narciso Rodriguez For Her", "Byredo Blanche"],
  },
  {
    id: "marine-notes",
    name: "Marine & Sea Salt",
    nameEs: "Notas Marinas y Sal de Mar",
    aliases: ["marine", "aquatic", "watery notes", "calone", "sea salt", "driftwood"],
    role: "Top",
    familyEn: "Aquatic / Mineral",
    familyEs: "Acuático / Mineral",
    smellsLikeEn:
      "Bracing ocean wind blowing over wet coastal rocks and sun-bleached driftwood—salty, mineral, and crisp.",
    smellsLikeEs:
      "Brisa marina fresca sobre rocas costeras húmedas y madera blanqueada por el sol: salino, mineral y revitalizante.",
    roleNoteEn: "Brings high-heat refreshment and clean coastal energy to summer and office scents.",
    roleNoteEs: "Aporta frescura de alto verano y energía costera limpia para días calurosos y oficina.",
    famousPerfumes: ["Giorgio Armani Acqua di Giò Parfum", "Rasasi Hawas for Him", "Creed Millésime Impérial"],
  },
  {
    id: "honey",
    name: "Wild Honey",
    nameEs: "Miel Silvestre",
    aliases: ["honey", "beeswax"],
    role: "Heart",
    familyEn: "Golden Gourmand",
    familyEs: "Gourmand Dorado",
    smellsLikeEn:
      "Raw golden honeycomb warmed by sunlight, faint waxy pollen, and wildflower nectar—thick, rich, and regal.",
    smellsLikeEs:
      "Panal dorado tibio al sol, cera natural de abeja y néctar silvestre: rico, espeso y regio.",
    roleNoteEn: "Enriches tobacco, lavender, and woods with a luminous golden glow.",
    roleNoteEs: "Enriquece tabaco, lavanda y maderas con un brillo dorado y envolvente.",
    famousPerfumes: ["Xerjoff Naxos", "Jean Paul Gaultier Le Male Elixir", "Zoologist Bee"],
  },
  {
    id: "grapefruit",
    name: "Grapefruit",
    nameEs: "Pomelo / Toronja",
    aliases: ["pink grapefruit", "grapefruit zest", "lemon", "sicilian lemon", "italian lemon", "lime", "mandarin orange", "blood orange"],
    role: "Top",
    familyEn: "Crisp Citrus",
    familyEs: "Cítrico Fresco",
    smellsLikeEn:
      "Slicing a chilled ruby grapefruit in half at breakfast—tart, sparkling, slightly pithy zest that wakes up the senses immediately.",
    smellsLikeEs:
      "Cortar una toronja fría a la mitad: chispeante, ácida y con el punto amargo elegante de la cáscara recién exprimida.",
    roleNoteEn: "Delivers an ultra-crisp, refreshing first impression that cuts cleanly through warm weather.",
    roleNoteEs: "Ofrece una primera impresión nítida y refrescante perfecta para clima cálido.",
    famousPerfumes: ["Bleu de Chanel", "Versace Eros Energy", "Nishane Hacivat"],
  },
  {
    id: "musk",
    name: "White Musk",
    nameEs: "Almizcle Blanco",
    aliases: ["musk", "musky", "clean musk", "ambrette"],
    role: "Base",
    isMolecule: true,
    familyEn: "Skin Musk",
    familyEs: "Almizcle de Piel",
    smellsLikeEn:
      "Warm clean skin right out of a hot shower wrapped in sun-dried white cotton sheets—soft, enveloping, and effortlessly clean.",
    smellsLikeEs:
      "Piel limpia recién salida de una ducha tibia envuelta en sábanas blancas secadas al sol: suave y pulcro.",
    roleNoteEn: "Locks in the entire composition on skin and creates an intimate, second-skin drydown.",
    roleNoteEs: "Fija toda la composición en la piel y crea un secado íntimo tipo segunda piel.",
    famousPerfumes: ["Creed Aventus", "Prada L'Homme", "Initio Musk Therapy"],
  },
  {
    id: "black-pepper",
    name: "Black & Pink Pepper",
    nameEs: "Pimienta Negra y Rosa",
    aliases: ["pepper", "pink pepper", "chinese pepper", "spicy notes", "nutmeg", "ginger", "red ginger"],
    role: "Top",
    familyEn: "Dry Spice",
    familyEs: "Especia Seca",
    smellsLikeEn:
      "Freshly cracked peppercorns over warm wood—tingling, dry, electric snap (pink pepper adds a bright rosy-berry sparkle).",
    smellsLikeEs:
      "Granos de pimienta recién molidos sobre madera cálida: chispa seca y vibrante (la pimienta rosa añade un toque rosado brillante).",
    roleNoteEn: "Injects instant energy, tension, and masculine sharpness into the opening minutes.",
    roleNoteEs: "Inyecta energía inmediata, tensión y carácter en los primeros minutos.",
    famousPerfumes: ["Viktor&Rolf Spicebomb Extreme", "Maison Margiela Jazz Club", "Azzaro The Most Wanted Parfum"],
  },
  {
    id: "coconut",
    name: "Toasted Coconut",
    nameEs: "Coco Tostado",
    aliases: ["coconut"],
    role: "Heart",
    familyEn: "Tropical Gourmand",
    familyEs: "Gourmand Tropical",
    smellsLikeEn:
      "Cracked fresh coconut flesh gently toasted over warm driftwood—creamy and sunlit without smelling like sticky sunscreen.",
    smellsLikeEs:
      "Pulpa fresca de coco ligeramente tostada sobre madera cálida: cremosa y solar sin oler a bronceador artificial.",
    roleNoteEn: "Creates an addictive resort-evening heart when anchored by tonka, sandalwood, or rum.",
    roleNoteEs: "Crea un corazón veraniego adictivo al combinarse con haba tonka, sándalo o ron.",
    famousPerfumes: ["Jean Paul Gaultier Le Beau Le Parfum", "Creed Virgin Island Water"],
  },
  {
    id: "dates-praline",
    name: "Dates & Praline",
    nameEs: "Dátiles y Praliné",
    aliases: ["dates", "praline", "chestnut", "sweet"],
    role: "Heart",
    familyEn: "Dark Gourmand",
    familyEs: "Gourmand Oscuro",
    smellsLikeEn:
      "Sticky caramelized Medjool dates and roasted hazelnuts glazed in dark amber sugar—sumptuous, dense, and cold-weather cozy.",
    smellsLikeEs:
      "Dátiles Medjool caramelizados y avellanas tostadas bañadas en azúcar ambarado oscuro: suntuoso, denso y perfecto para el frío.",
    roleNoteEn: "Drives Middle Eastern and winter gourmand hearts with rich, dessert-like luxury.",
    roleNoteEs: "Impulsa corazones gourmand invernales y de Medio Oriente con riqueza opulenta.",
    famousPerfumes: ["Lattafa Khamrah", "Givenchy Gentleman Reserve Privée", "Kilian Angels' Share"],
  },
  {
    id: "sage",
    name: "Clary Sage & Cypress",
    nameEs: "Salvia Esclarea y Ciprés",
    aliases: ["clary sage", "rosemary", "cypress", "bay leaf", "oregano", "basil", "geranium", "aromatic"],
    role: "Heart",
    familyEn: "Aromatic Green",
    familyEs: "Aromático Verde",
    smellsLikeEn:
      "Sun-warmed Mediterranean herbs crushed between your palms alongside crisp evergreen needles—dry, invigorating, and barbershop-sharp.",
    smellsLikeEs:
      "Hierbas mediterráneas tibias al sol frotadas entre las manos junto a agujas frescas de ciprés: seco, limpio y vigorizante.",
    roleNoteEn: "Keeps fresh and woody fragrances feeling natural, crisp, and tailored for daily wear.",
    roleNoteEs: "Mantiene las fragancias frescas y amaderadas con un aire natural, limpio y pulcro para uso diario.",
    famousPerfumes: ["YSL Y Eau de Parfum", "Giorgio Armani Acqua di Giò Parfum", "Lalique Encre Noire A L'Extreme"],
  },
  {
    id: "neroli",
    name: "Neroli & Orange Blossom",
    nameEs: "Neroli y Flor de Azahar",
    aliases: ["orange blossom", "tunisian orange blossom", "jasmine", "jasmine sambac", "rose", "white flowers"],
    role: "Heart",
    familyEn: "Luminous Floral",
    familyEs: "Floral Luminoso",
    smellsLikeEn:
      "Walking past blooming bitter-orange trees in warm spring sunlight—crisp, soapy-clean white petals with a zesty green stem.",
    smellsLikeEs:
      "Caminar junto a naranjos en flor bajo el sol de primavera: pétalos blancos limpios, jabonosos y chispeantes con tallo verde fresco.",
    roleNoteEn: "Adds bright, soap-clean radiance and Mediterranean polish to both citrus and amber perfumes.",
    roleNoteEs: "Aporta luminosidad limpia y elegancia mediterránea tanto a perfumes cítricos como ambarados.",
    famousPerfumes: ["Prada L'Homme L'Eau", "Tom Ford Neroli Portofino", "YSL MYSLF"],
  },
];

export function resolveScentNote(rawNote: string): ScentNoteInfo {
  const cleaned = rawNote.trim();
  const lower = cleaned.toLowerCase();

  // 1. Exact or alias match
  const exact = SCENT_NOTES.find(
    (n) =>
      n.name.toLowerCase() === lower ||
      n.nameEs.toLowerCase() === lower ||
      n.id === lower ||
      n.aliases?.some((a) => a.toLowerCase() === lower),
  );
  if (exact) return exact;

  // 2. Partial substring match (handles "Haitian Vetiver", "Sicilian Mandarin", "Bourbon Vanilla", etc.)
  const partial = SCENT_NOTES.find(
    (n) =>
      lower.includes(n.id.replace(/-/g, " ")) ||
      lower.includes(n.name.toLowerCase().split(" ")[0]) ||
      n.aliases?.some((a) => lower.includes(a.toLowerCase()) || a.toLowerCase().includes(lower)),
  );
  if (partial) {
    return {
      ...partial,
      name: cleaned,
      nameEs: `${cleaned} (${partial.nameEs})`,
    };
  }

  // 3. Sensible real-world fallback for any exotic note returned by AI
  return {
    id: lower.replace(/[^a-z0-9]+/g, "-"),
    name: cleaned,
    nameEs: cleaned,
    role: "Heart",
    familyEn: "Botanical / Accord",
    familyEs: "Botánico / Acorde",
    smellsLikeEn: `A distinctive perfumery nuance inspired by natural ${cleaned.toLowerCase()}—used by perfumers to add texture, contrast, and signature character to the blend.`,
    smellsLikeEs: `Un matiz distintivo de perfumería inspirado en ${cleaned.toLowerCase()} natural, usado por perfumistas para aportar textura, contraste y sello propio a la composición.`,
    roleNoteEn: "Shapes the personality of the fragrance as it evolves on skin over the first few hours.",
    roleNoteEs: "Define la personalidad de la fragancia mientras evoluciona en la piel durante las primeras horas.",
    famousPerfumes: ["Fine Designer & Niche Blends"],
  };
}
