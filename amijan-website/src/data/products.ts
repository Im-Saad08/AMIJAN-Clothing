import { SIZE_CHART } from "@/data/site-config";

export type OccasionType = "casual" | "formal";
export type ColourId = "red" | "yellow" | "green" | "blue" | "purple" | "brown" | "black";
export type SeasonType = "summer" | "winter";
export type CraftType = "hand-embroidered" | "printed";

export interface ItemMeasurement {
  size: string;
  approxAge?: string;
  trouserLength: string;
  shirtLength: string;
  chest: string;
  shoulder: string;
  armhole: string;
  sleeves: string;
  isConfirmed: boolean;
  note?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  pricePkr: number;
  isPlaceholderPrice: boolean;
  availableSizes: string[];
  isPlaceholderSize: boolean;
  /** Ready-stock units available per selected size (default 1 for single stitched pieces, 0 when sold out). */
  quantityInStock: number;
  /**
   * Per-item size & measurement overrides.
   * Pre-populated from the standard chart as drafts (`isConfirmed: false`).
   * Once the client confirms exact measurements for an outfit, replace the entry
   * below with confirmed inches (e.g. `shirtLength: '25"'`) and set `isConfirmed: true`.
   */
  measurements: ItemMeasurement[];
  fabric: string;
  stitchingType: string;
  pieces: string;
  /** Print and colours, for searching and for describing the photos. */
  colorDetails: string;
  /** Only used by the search box. */
  tagline: string;
  /** The colours it is found under in search, the main one first. */
  colours: ColourId[];
  /** One short sentence, shown under the price. Say what a parent can see. */
  description: string;
  /** Verified images for this exact outfit only (Model first, then Flat-Lay / Hanger). */
  images: string[];
  /** Cut-out pictures for the homepage rail: edge-on, and turned to face us. */
  hanging?: { side: string; front: string };
  /** Human-readable label matching each image in `images`. */
  imageLabels: string[];
  occasion: OccasionType;
  season: SeasonType;
  craft: CraftType;
  badge?: string;
  isNew?: boolean;
  inStock: boolean;
}

function draftMeasurements(
  sizes: string[],
  overrides?: Partial<Record<string, Partial<ItemMeasurement>>>
): ItemMeasurement[] {
  return sizes.map((size) => {
    const row = SIZE_CHART.find((r) => String(r.trouserLength) === size);
    const base: ItemMeasurement = row
      ? {
          size,
          approxAge: row.approxAgeDraft,
          trouserLength: `${row.trouserLength}"`,
          shirtLength: "To confirm",
          chest: `${row.chest}"`,
          shoulder: `${row.shoulder}"`,
          armhole: `${row.armhole}"`,
          sleeves: `${row.sleeves}"`,
          isConfirmed: false,
        }
      : {
          size,
          approxAge: "To confirm",
          trouserLength: "To confirm",
          shirtLength: "To confirm",
          chest: "To confirm",
          shoulder: "To confirm",
          armhole: "To confirm",
          sleeves: "To confirm",
          isConfirmed: false,
        };

    return {
      ...base,
      ...(overrides?.[size] ?? {}),
    };
  });
}

export const PRODUCTS: Product[] = [
  {
    id: "amj-001",
    name: "Marigold Ruffle Frock",
    slug: "marigold-midnight-floral-ruffle-frock",
    pricePkr: 3600,
    isPlaceholderPrice: true,
    availableSizes: ["22"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["22"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock and trouser",
    colorDetails: "Midnight floral print paired with marigold collar, sleeves & hem lace",
    tagline: "Playful ruffled collar and contrast marigold hem flounce finished with black lace.",
    description:
      "Dark floral print with marigold sleeves, a ruffled neck and a black lace hem.",
    images: [
      "/images/22.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.30_1.jpeg",
    ],
    hanging: {
      side: "/images/rail/marigold-midnight-side.webp",
      front: "/images/rail/marigold-midnight-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["yellow", "black"],
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 22",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-002",
    name: "Emerald Vine Frock",
    slug: "emerald-botanical-vine-yoke-frock",
    pricePkr: 3550,
    isPlaceholderPrice: true,
    availableSizes: ["22"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["22"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock and trouser",
    colorDetails: "Emerald green botanical vine print with crochet lace placket & hem",
    tagline: "Softly gathered emerald yoke frock paired with a contrasting green motif trouser.",
    description:
      "Gathered vine-print frock with a lace-edged button front.",
    images: [
      "/images/22-1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.2.jpeg",
    ],
    hanging: {
      side: "/images/rail/emerald-botanical-side.webp",
      front: "/images/rail/emerald-botanical-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 22",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-003",
    name: "Sage Black-Collar Kurta",
    slug: "sage-geometric-black-collar-kurta",
    pricePkr: 3450,
    isPlaceholderPrice: true,
    availableSizes: ["24"],
    isPlaceholderSize: false,
    quantityInStock: 0,
    measurements: draftMeasurements(["24"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Sage geometric print with solid black collar, cuff bands & trouser",
    tagline: "Crisp mandarin collar and contrast black sleeve cuffs with fine hem lace.",
    description:
      "Sage print with a black collar, black cuffs and a plain black trouser.",
    images: [
      "/images/24.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.35.jpeg",
    ],
    hanging: {
      side: "/images/rail/sage-black-collar-side.webp",
      front: "/images/rail/sage-black-collar-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green", "black"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 24",
    inStock: false, // Sold already — marked Sold Out per client request
  },
  {
    id: "amj-004",
    name: "Mustard Mirror-Work Set",
    slug: "mustard-mirror-work-frill-collar-set",
    pricePkr: 3950,
    isPlaceholderPrice: true,
    availableSizes: ["24"],
    isPlaceholderSize: false,
    quantityInStock: 0,
    measurements: draftMeasurements(["24"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Warm mustard yellow with silver mirror-lace horizontal trim",
    tagline: "Ruffled mandarin collar and box-pleated front accented with delicate mirror-work borders.",
    description:
      "Frilled neck, pleated front and two rows of mirror-work at the hem.",
    images: [
      "/images/24-1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg",
    ],
    hanging: {
      side: "/images/rail/mustard-mirror-side.webp",
      front: "/images/rail/mustard-mirror-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["yellow"],
    occasion: "formal",
    season: "winter",
    craft: "hand-embroidered",
    badge: "Size 24",
    inStock: false, // Sold already — marked Sold Out per client request
  },
  {
    id: "amj-005",
    name: "Sage Circle-Lace Kurta",
    slug: "sage-geometric-circle-lace-kurta-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["26"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Sage geometric print with cream & maroon circle-lace trim",
    tagline: "Delicate frill collar and matching cream-maroon circle lace across placket, cuffs & hem.",
    description:
      "Frilled collar, with cream and maroon circle lace on the front, cuffs and hem.",
    images: [
      "/images/26.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.34.jpeg",
    ],
    hanging: {
      side: "/images/rail/sage-circle-lace-side.webp",
      front: "/images/rail/sage-circle-lace-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 26",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-006",
    name: "Midnight & Gold Kurta",
    slug: "midnight-gold-applique-kurta-set",
    pricePkr: 4100,
    isPlaceholderPrice: true,
    availableSizes: ["18", "26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["18", "26"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Jet black base with antique gold round motifs & gold rickrack trim",
    tagline: "Festive square-neck kurta adorned with gold rosette motifs and wave-lace edging.",
    description:
      "Square neck, gold motifs and wavy gold trim on the sleeves, hem and trouser.",
    images: [
      "/images/size 18.jpeg",
      "/images/size 26.jpeg",
    ],
    hanging: {
      side: "/images/rail/midnight-gold-side.webp",
      front: "/images/rail/midnight-gold-front.webp",
    },
    imageLabels: ["Model View (Size 18)", "Hanger View (Size 26)"],
    colours: ["black"],
    occasion: "formal",
    season: "winter",
    craft: "hand-embroidered",
    badge: "Formal",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-007",
    name: "Olive Jacket Frock",
    slug: "olive-teal-floral-cropped-jacket-frock",
    pricePkr: 3850,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["26"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock, jacket and trouser",
    colorDetails: "Warm olive-mustard solid frock with teal floral collared jacket & black lace",
    tagline: "Three-piece layered styling with a sleeveless flared frock and collared floral jacket.",
    description:
      "Olive frock edged in black lace, under a short floral jacket.",
    images: [
      "/images/size 26.2.jpeg",
      "/images/size 26.2.0.jpeg",
      "/images/size 26.2.1.jpeg",
    ],
    hanging: {
      side: "/images/rail/olive-teal-side.webp",
      front: "/images/rail/olive-teal-front.webp",
    },
    imageLabels: ["Model View", "Hanger View", "Flat-Lay View"],
    colours: ["green", "blue"],
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 26 · 3 Views",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-008",
    name: "Mint Jacket Frock",
    slug: "mint-floral-frock-cropped-jacket",
    pricePkr: 3800,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock, jacket and trouser",
    colorDetails: "Soft mint-sage floral print with magenta & navy border trim",
    tagline: "Pleated sleeveless frock paired with a collared button-up cropped jacket and trouser.",
    description:
      "Sleeveless pleated frock, under a short collared jacket.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.30.jpeg",
    ],
    hanging: {
      side: "/images/rail/mint-jacket-side.webp",
      front: "/images/rail/mint-jacket-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green"],
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 30",
    inStock: true,
  },
  {
    id: "amj-009",
    name: "Emerald Peplum Set",
    slug: "emerald-geometric-peplum-set",
    pricePkr: 3650,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Peplum and wide-leg trouser",
    colorDetails: "Bottle green geometric print with maroon lace trim and patterned hem border",
    tagline: "Flared peplum silhouette with delicate maroon lace edging on sleeves and trouser hems.",
    description:
      "Flared peplum with maroon lace, over a wide-leg trouser.",
    images: [
      "/images/30_1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.jpeg",
    ],
    hanging: {
      side: "/images/rail/emerald-peplum-side.webp",
      front: "/images/rail/emerald-peplum-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-010",
    name: "Crimson Buti Kurta",
    slug: "crimson-ivory-buti-kurta-set",
    pricePkr: 3450,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Crimson red base with cream floral motif print and rickrack trim accents",
    tagline: "Warm crimson Khaddar with gathered balloon-cuff sleeves and cream zig-zag borders.",
    description:
      "Cream motifs on crimson, with soft gathered cuffs and zig-zag trim.",
    images: [
      "/images/30_2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.34.1.jpeg",
    ],
    hanging: {
      side: "/images/rail/crimson-ivory-side.webp",
      front: "/images/rail/crimson-ivory-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["red"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-011",
    name: "Olive Botanical Kurta",
    slug: "olive-botanical-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true, // Note: model photo filename is 32_1.jpeg — confirm whether Size 30 or 32
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Muted olive-charcoal floral print with sage chevron trim",
    tagline: "Softly gathered empire yoke with a notch neckline and coordinated chevron sleeve borders.",
    description:
      "Notch neck and gathered front, with chevron trim at the cuffs.",
    images: [
      "/images/32_1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.36.jpeg",
    ],
    hanging: {
      side: "/images/rail/olive-botanical-side.webp",
      front: "/images/rail/olive-botanical-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green", "black"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-012",
    name: "Earthy Vine Kurta",
    slug: "earthy-vine-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true, // Note: model photo filename is 32_2.jpeg — confirm whether Size 30 or 32
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Deep olive-brown fine vine print with subtle sage picot lace",
    tagline: "Delicate all-over vine print with fine pleated yoke and tailored trouser cuffs.",
    description:
      "Fine vine print with a pleated yoke and narrow lace.",
    images: [
      "/images/32_2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.35.1.jpeg",
    ],
    hanging: {
      side: "/images/rail/earthy-vine-side.webp",
      front: "/images/rail/earthy-vine-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["brown", "green"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-013",
    name: "Camel Collared Frock",
    slug: "camel-sage-collared-flared-frock",
    pricePkr: 3700,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock and trouser",
    colorDetails: "Warm ochre-camel floral print with soft mint-sage geometric border",
    tagline: "Notch neckline and wide flared skirt with mint-sage waistband and cuff borders.",
    description:
      "Wide twirling skirt with a mint waistband and printed cuffs.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg",
    ],
    hanging: {
      side: "/images/rail/camel-collared-side.webp",
      front: "/images/rail/camel-collared-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["brown", "yellow"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 32",
    inStock: true,
  },
  {
    id: "amj-014",
    name: "Turquoise Koti Frock",
    slug: "turquoise-koti-overlay-floral-set",
    pricePkr: 3550,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Frock and trouser",
    colorDetails: "Sea-teal floral block print with deep navy scalloped edging",
    tagline: "Attached curved koti vest front trimmed in navy lace with matching trouser cuffs.",
    description:
      "A curved waistcoat front, stitched on and trimmed in navy lace.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg",
    ],
    hanging: {
      side: "/images/rail/turquoise-koti-side.webp",
      front: "/images/rail/turquoise-koti-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["blue"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-015",
    name: "Plum Panel Kurta",
    slug: "plum-teal-princess-panel-kurta-set",
    pricePkr: 3400,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Deep plum base with teal motif print and teal lace panel seams",
    tagline: "Curved princess-panel seams highlighted with fine teal lace and solid plum trousers.",
    description:
      "Long curved panels edged in teal lace, with a plain plum trouser.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.48.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.32.jpeg",
    ],
    hanging: {
      side: "/images/rail/plum-panel-side.webp",
      front: "/images/rail/plum-panel-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["purple"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-016",
    name: "Cocoa Lace Kurta",
    slug: "cocoa-teal-buti-lace-kurta-set",
    pricePkr: 3350,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Warm cocoa brown with teal floral buti print and teal crochet lace",
    tagline: "Clean A-line silhouette accented with teal crochet lace along side slits, cuffs & hem.",
    description:
      "Simple A-line cut with teal crochet lace at the sides, cuffs and hem.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.48.1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.32_1.jpeg",
    ],
    hanging: {
      side: "/images/rail/cocoa-lace-side.webp",
      front: "/images/rail/cocoa-lace-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["brown"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-017",
    name: "Emerald Leaf Kurta",
    slug: "emerald-botanical-aline-kurta-set",
    pricePkr: 3650,
    isPlaceholderPrice: true,
    availableSizes: ["34"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["34"]),
    fabric: "Khaddar",
    stitchingType: "By hand, at home",
    pieces: "Kurta and trouser",
    colorDetails: "Rich emerald green botanical leaf print with delicate green lace trim",
    tagline: "Graceful A-line silhouette with vertical sleeve border panels and patterned trousers.",
    description:
      "Long A-line kurta with green lace, over a patterned trouser.",
    images: [
      "/images/34.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.1.jpeg",
    ],
    hanging: {
      side: "/images/rail/emerald-leaf-side.webp",
      front: "/images/rail/emerald-leaf-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    colours: ["green"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 34",
    isNew: true,
    inStock: true,
  },
];

/** Outfits in a collection. A slug can match an occasion, a season or a craft. */
export function getCollectionProducts(slug: string): Product[] {
  return PRODUCTS.filter(
    (p) => p.occasion === slug || p.season === slug || p.craft === slug
  );
}

/** The requested outfits that are in stock, topped up from the rest of the catalogue. */
export function pickInStock(ids: string[], count = ids.length): Product[] {
  const inStock = PRODUCTS.filter((p) => p.inStock);
  const chosen = ids.flatMap((id) => inStock.find((p) => p.id === id) ?? []);
  const rest = inStock.filter((p) => !chosen.includes(p));
  return [...chosen, ...rest].slice(0, count);
}

/** Every outfit with hanger pictures: the chosen order first, then any that were not listed. */
export function hangOnRail(order: string[]): Product[] {
  const hangable = PRODUCTS.filter((p) => p.hanging);
  const chosen = order.flatMap((id) => hangable.find((p) => p.id === id) ?? []);
  return [...chosen, ...hangable.filter((p) => !chosen.includes(p))];
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
