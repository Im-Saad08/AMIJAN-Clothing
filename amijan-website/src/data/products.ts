import { SIZE_CHART } from "@/data/site-config";

export type OccasionType = "casual" | "formal";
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
  colorDetails: string;
  tagline: string;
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
    name: "Marigold & Midnight Floral Ruffle Frock",
    slug: "marigold-midnight-floral-ruffle-frock",
    pricePkr: 3600,
    isPlaceholderPrice: true,
    availableSizes: ["22"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["22"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Ruffle-Collar Frock + Solid Marigold Trouser)",
    colorDetails: "Midnight floral print paired with marigold collar, sleeves & hem lace",
    tagline: "Playful ruffled collar and contrast marigold hem flounce finished with black lace.",
    description:
      "Bright and cheerful home-stitched Khaddar dress pairing a vivid floral bodice and skirt with solid marigold sleeves, waistband, ruffled neckline, and matching trouser.",
    images: [
      "/images/22.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.30_1.jpeg",
    ],
    hanging: {
      side: "/images/rail/marigold-midnight-side.webp",
      front: "/images/rail/marigold-midnight-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 22",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-002",
    name: "Emerald Botanical Vine Yoke Frock",
    slug: "emerald-botanical-vine-yoke-frock",
    pricePkr: 3550,
    isPlaceholderPrice: true,
    availableSizes: ["22"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["22"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Gathered Yoke Frock + Printed Trouser)",
    colorDetails: "Emerald green botanical vine print with crochet lace placket & hem",
    tagline: "Softly gathered emerald yoke frock paired with a contrasting green motif trouser.",
    description:
      "Home-stitched in warm Khaddar, this emerald green frock features a neat front button placket framed in delicate lace, gathered skirt flair, and matching patterned trousers.",
    images: [
      "/images/22-1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.2.jpeg",
    ],
    hanging: {
      side: "/images/rail/emerald-botanical-side.webp",
      front: "/images/rail/emerald-botanical-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 22",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-003",
    name: "Sage Geometric & Black Collar Kurta",
    slug: "sage-geometric-black-collar-kurta",
    pricePkr: 3450,
    isPlaceholderPrice: true,
    availableSizes: ["24"],
    isPlaceholderSize: false,
    quantityInStock: 0,
    measurements: draftMeasurements(["24"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Mandarin Collar Kurta + Solid Black Trouser)",
    colorDetails: "Sage geometric print with solid black collar, cuff bands & trouser",
    tagline: "Crisp mandarin collar and contrast black sleeve cuffs with fine hem lace.",
    description:
      "A smart everyday Khaddar two-piece featuring a soft sage geometric print balanced with solid black collar, wide cuff bands, side-slit lace, and straight black trousers.",
    images: [
      "/images/24.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.35.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 24",
    inStock: false, // Sold already — marked Sold Out per client request
  },
  {
    id: "amj-004",
    name: "Mustard Mirror-Work Frill Collar Set",
    slug: "mustard-mirror-work-frill-collar-set",
    pricePkr: 3950,
    isPlaceholderPrice: true,
    availableSizes: ["24"],
    isPlaceholderSize: false,
    quantityInStock: 0,
    measurements: draftMeasurements(["24"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Box-Pleated Kurta + Straight Trouser)",
    colorDetails: "Warm mustard yellow with silver mirror-lace horizontal trim",
    tagline: "Ruffled mandarin collar and box-pleated front accented with delicate mirror-work borders.",
    description:
      "A festive mustard Khaddar two-piece featuring a gathered frill neckline, neat chest pleats, and double-row mirror-trim detailing along the hemline and sleeve cuffs.",
    images: [
      "/images/24-1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "formal",
    season: "winter",
    craft: "hand-embroidered",
    badge: "Size 24",
    inStock: false, // Sold already — marked Sold Out per client request
  },
  {
    id: "amj-005",
    name: "Sage Geometric Circle-Lace Kurta Set",
    slug: "sage-geometric-circle-lace-kurta-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["26"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Frill-Collar Kurta + Straight Trouser)",
    colorDetails: "Sage geometric print with cream & maroon circle-lace trim",
    tagline: "Delicate frill collar and matching cream-maroon circle lace across placket, cuffs & hem.",
    description:
      "Tailored in breathable winter Khaddar, this sage geometric ensemble is elevated with coordinated circle-lace borders along the front placket, sleeves, hem, and trouser cuffs.",
    images: [
      "/images/26.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.34.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 26",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-006",
    name: "Midnight & Gold Appliqué Kurta Set",
    slug: "midnight-gold-applique-kurta-set",
    pricePkr: 4100,
    isPlaceholderPrice: true,
    availableSizes: ["18", "26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["18", "26"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Square-Neck Kurta + Straight Trouser)",
    colorDetails: "Jet black base with antique gold round motifs & gold rickrack trim",
    tagline: "Festive square-neck kurta adorned with gold rosette motifs and wave-lace edging.",
    description:
      "A formal home-stitched outfit featuring a neat square neckline, scattered antique-gold circular motifs, and delicate gold rickrack borders on sleeves, hem, and trousers.",
    images: [
      "/images/size 18.jpeg",
      "/images/size 26.jpeg",
    ],
    hanging: {
      side: "/images/rail/midnight-gold-side.webp",
      front: "/images/rail/midnight-gold-front.webp",
    },
    imageLabels: ["Model View (Size 18)", "Hanger View (Size 26)"],
    occasion: "formal",
    season: "winter",
    craft: "hand-embroidered",
    badge: "Formal",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-007",
    name: "Olive & Teal Floral Cropped Jacket Frock",
    slug: "olive-teal-floral-cropped-jacket-frock",
    pricePkr: 3850,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["26"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "3-Piece Look (Olive Frock + Floral Teal Jacket + Trouser)",
    colorDetails: "Warm olive-mustard solid frock with teal floral collared jacket & black lace",
    tagline: "Three-piece layered styling with a sleeveless flared frock and collared floral jacket.",
    description:
      "A boutique layered Khaddar ensemble combining a gathered olive-mustard frock edged in black lace, a collared floral-print cropped jacket, and matching solid trousers.",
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
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 26 · 3 Views",
    isNew: true,
    inStock: true,
  },
  {
    id: "amj-008",
    name: "Mint Floral Frock & Cropped Jacket Set",
    slug: "mint-floral-frock-cropped-jacket",
    pricePkr: 3800,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "3-Piece Look (Sleeveless Frock + Cropped Jacket + Trouser)",
    colorDetails: "Soft mint-sage floral print with magenta & navy border trim",
    tagline: "Pleated sleeveless frock paired with a collared button-up cropped jacket and trouser.",
    description:
      "A layered Khaddar ensemble featuring a sleeveless pleated frock edged in dark lace, a collared cropped jacket with contrast buttons, and a matching patterned-hem trouser.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.30.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "formal",
    season: "winter",
    craft: "printed",
    badge: "Size 30",
    inStock: true,
  },
  {
    id: "amj-009",
    name: "Emerald Geometric Peplum & Wide-Leg Set",
    slug: "emerald-geometric-peplum-set",
    pricePkr: 3650,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Peplum Shirt + Wide-Leg Trouser)",
    colorDetails: "Bottle green geometric print with maroon lace trim and patterned hem border",
    tagline: "Flared peplum silhouette with delicate maroon lace edging on sleeves and trouser hems.",
    description:
      "A graceful deep green Khaddar 2-piece featuring a neat front button placket framed in maroon lace, matching cuff trims, and a patterned border along the flared hem.",
    images: [
      "/images/30_1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-010",
    name: "Crimson Ivory-Buti Kurta & Trouser",
    slug: "crimson-ivory-buti-kurta-set",
    pricePkr: 3450,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (A-Line Kurta + Straight Trouser)",
    colorDetails: "Crimson red base with cream floral motif print and rickrack trim accents",
    tagline: "Warm crimson Khaddar with gathered balloon-cuff sleeves and cream zig-zag borders.",
    description:
      "Tailored in soft Khaddar for comfortable all-day wear, this crimson floral print kurta pairs gentle elasticated cuffs with coordinated trim detailing on the hem and trousers.",
    images: [
      "/images/30_2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.34.1.jpeg",
    ],
    hanging: {
      side: "/images/rail/crimson-ivory-side.webp",
      front: "/images/rail/crimson-ivory-front.webp",
    },
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-011",
    name: "Olive Botanical Yoke-Pleated Set",
    slug: "olive-botanical-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true, // Note: model photo filename is 32_1.jpeg — confirm whether Size 30 or 32
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Gathered Yoke Kurta + Straight Trouser)",
    colorDetails: "Muted olive-charcoal floral print with sage chevron trim",
    tagline: "Softly gathered empire yoke with a notch neckline and coordinated chevron sleeve borders.",
    description:
      "An understated botanical Khaddar outfit featuring a comfortable notch neckline, gentle front gathers for easy movement, and matching border finishing on cuffs and trousers.",
    images: [
      "/images/32_1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.36.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-012",
    name: "Earthy Vine Yoke-Pleated Kurta Set",
    slug: "earthy-vine-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true, // Note: model photo filename is 32_2.jpeg — confirm whether Size 30 or 32
    quantityInStock: 1,
    measurements: draftMeasurements(["30"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Yoke Kurta + Straight Trouser)",
    colorDetails: "Deep olive-brown fine vine print with subtle sage picot lace",
    tagline: "Delicate all-over vine print with fine pleated yoke and tailored trouser cuffs.",
    description:
      "Stitched from breathable winter Khaddar, this classic two-piece combines a soft notch-neck yoke with delicate vine motifs and neat border accents.",
    images: [
      "/images/32_2.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.35.1.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-013",
    name: "Camel & Sage Collared Flared Frock",
    slug: "camel-sage-collared-flared-frock",
    pricePkr: 3700,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Kalidar Collared Frock + Straight Trouser)",
    colorDetails: "Warm ochre-camel floral print with soft mint-sage geometric border",
    tagline: "Notch neckline and wide flared skirt with mint-sage waistband and cuff borders.",
    description:
      "Cut for generous twirl and comfort, this warm camel Khaddar frock features a neat notch neckline, coordinated sage-mint waist band, and matching patterned trouser cuffs.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    badge: "Size 32",
    inStock: true,
  },
  {
    id: "amj-014",
    name: "Turquoise Koti-Overlay Floral Set",
    slug: "turquoise-koti-overlay-floral-set",
    pricePkr: 3550,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Attached Koti-Style Frock + Straight Trouser)",
    colorDetails: "Sea-teal floral block print with deep navy scalloped edging",
    tagline: "Attached curved koti vest front trimmed in navy lace with matching trouser cuffs.",
    description:
      "A charming turquoise Khaddar frock crafted with a curved vest-style front overlay, crisp navy lace piping, and coordinated floral borders along the hem and sleeves.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.49.1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-015",
    name: "Plum & Teal Princess-Panel Kurta Set",
    slug: "plum-teal-princess-panel-kurta-set",
    pricePkr: 3400,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Paneled A-Line Kurta + Solid Plum Trouser)",
    colorDetails: "Deep plum base with teal motif print and teal lace panel seams",
    tagline: "Curved princess-panel seams highlighted with fine teal lace and solid plum trousers.",
    description:
      "Home-stitched in warm Khaddar, this plum outfit features graceful vertical lace-trimmed panels from yoke to hem, matched with scalloped sleeve and hem lace.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.48.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.32.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-016",
    name: "Cocoa & Teal Buti Lace Kurta Set",
    slug: "cocoa-teal-buti-lace-kurta-set",
    pricePkr: 3350,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: true,
    quantityInStock: 1,
    measurements: draftMeasurements(["32"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (A-Line Lace-Edge Kurta + Solid Cocoa Trouser)",
    colorDetails: "Warm cocoa brown with teal floral buti print and teal crochet lace",
    tagline: "Clean A-line silhouette accented with teal crochet lace along side slits, cuffs & hem.",
    description:
      "An effortless everyday Khaddar two-piece featuring a gentle A-line cut, soft round neckline, and delicate teal crochet lace along the side chalks and bottom hem.",
    images: [
      "/images/WhatsApp Image 2026-11-24 at 19.23.48.1.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.32_1.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
    occasion: "casual",
    season: "winter",
    craft: "printed",
    inStock: true,
  },
  {
    id: "amj-017",
    name: "Emerald Botanical A-Line Kurta Set",
    slug: "emerald-botanical-aline-kurta-set",
    pricePkr: 3650,
    isPlaceholderPrice: true,
    availableSizes: ["34"],
    isPlaceholderSize: false,
    quantityInStock: 1,
    measurements: draftMeasurements(["34"]),
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (A-Line Long Kurta + Printed Trouser)",
    colorDetails: "Rich emerald green botanical leaf print with delicate green lace trim",
    tagline: "Graceful A-line silhouette with vertical sleeve border panels and patterned trousers.",
    description:
      "Designed for older girls in Size 34, this emerald green Khaddar two-piece pairs a flowing A-line kurta with fine green lace edging and contrasting patterned trousers.",
    images: [
      "/images/34.jpeg",
      "/images/WhatsApp Image 2026-11-24 at 19.23.33.1.jpeg",
    ],
    imageLabels: ["Model View", "Flat-Lay View"],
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

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
