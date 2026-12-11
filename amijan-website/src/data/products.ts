export type CollectionSlug =
  | "new-arrivals"
  | "khaddar-collection"
  | "winter-collection"
  | "everyday-ethnic"
  | "festive-wear";

export interface Product {
  id: string;
  name: string;
  slug: string;
  pricePkr: number;
  isPlaceholderPrice: boolean;
  availableSizes: string[];
  isPlaceholderSize: boolean;
  fabric: string;
  stitchingType: string;
  pieces: string;
  colorDetails: string;
  tagline: string;
  description: string;
  careInstructions?: string[];
  images: string[];
  collections: CollectionSlug[];
  badge?: string;
  inStock: boolean;
}

// Each entry uses ONLY its own distinct supplied photograph(s) — never mixed across outfits.
export const PRODUCTS: Product[] = [
  {
    id: "amj-001",
    name: "Emerald Geometric Peplum & Wide-Leg Set",
    slug: "emerald-geometric-peplum-set",
    pricePkr: 3650,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Peplum Shirt + Wide-Leg Trouser)",
    colorDetails: "Bottle green geometric print with maroon lace trim and patterned hem border",
    tagline: "Flared peplum silhouette with delicate maroon lace edging on sleeves and trouser hems.",
    description:
      "A graceful deep green Khaddar 2-piece featuring a neat front button placket framed in maroon lace, matching cuff trims, and a patterned border along the flared hem.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg"],
    collections: ["new-arrivals", "khaddar-collection", "winter-collection", "festive-wear"],
    badge: "New Arrival",
    inStock: true,
  },
  {
    id: "amj-002",
    name: "Crimson Ivory-Buti Kurta & Trouser",
    slug: "crimson-ivory-buti-kurta-set",
    pricePkr: 3450,
    isPlaceholderPrice: true,
    availableSizes: ["28"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (A-Line Kurta + Straight Trouser)",
    colorDetails: "Crimson red base with cream floral motif print and rickrack trim accents",
    tagline: "Warm crimson Khaddar with gathered balloon-cuff sleeves and delicate cream zig-zag borders.",
    description:
      "Tailored in soft Khaddar for comfortable all-day wear, this crimson floral print kurta pairs gentle elasticated cuffs with coordinated trim detailing on the hem and trousers.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg"],
    collections: ["new-arrivals", "khaddar-collection", "winter-collection", "everyday-ethnic"],
    badge: "New Arrival",
    inStock: true,
  },
  {
    id: "amj-003",
    name: "Olive Botanical Yoke-Pleated Set",
    slug: "olive-botanical-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["28"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Gathered Yoke Kurta + Straight Trouser)",
    colorDetails: "Muted olive-charcoal floral print with sage chevron trim",
    tagline: "Softly gathered empire yoke with a notch neckline and coordinated chevron sleeve borders.",
    description:
      "An understated botanical Khaddar outfit featuring a comfortable notch neckline, gentle front gathers for easy movement, and matching border finishing on cuffs and trousers.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.32.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    inStock: true,
  },
  {
    id: "amj-004",
    name: "Earthy Vine Yoke-Pleated Kurta Set",
    slug: "earthy-vine-yoke-pleated-set",
    pricePkr: 3500,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Yoke Kurta + Straight Trouser)",
    colorDetails: "Deep olive-brown fine vine print with subtle sage border",
    tagline: "Delicate all-over vine print with fine pleated yoke and tailored trouser cuffs.",
    description:
      "Stitched from breathable winter Khaddar, this classic two-piece combines a soft notch-neck yoke with delicate vine motifs and neat border accents.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.32_1.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    inStock: true,
  },
  {
    id: "amj-005",
    name: "Mint Floral Frock & Cropped Jacket Set",
    slug: "mint-floral-frock-cropped-jacket",
    pricePkr: 3800,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: false, // Confirmed from filename 30_1
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "3-Piece Look (Sleeveless Frock + Cropped Jacket + Trouser)",
    colorDetails: "Soft mint-sage floral print with magenta & navy border trim",
    tagline: "Pleated sleeveless frock paired with a collared button-up cropped jacket and matching trouser.",
    description:
      "A boutique layered Khaddar ensemble featuring a sleeveless pleated frock edged in delicate dark lace, a collared cropped jacket with contrast buttons, and a matching patterned-hem trouser.",
    images: ["/images/30_1.jpeg"],
    collections: ["new-arrivals", "khaddar-collection", "winter-collection", "festive-wear"],
    badge: "Size 30",
    inStock: true,
  },
  {
    id: "amj-006",
    name: "Marigold & Midnight Floral Ruffle Frock",
    slug: "marigold-midnight-floral-ruffle-frock",
    pricePkr: 3600,
    isPlaceholderPrice: true,
    availableSizes: ["30"],
    isPlaceholderSize: false, // Confirmed from filename 30_2
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Ruffle-Collar Frock + Solid Marigold Trouser)",
    colorDetails: "Vibrant floral print on dark base paired with warm marigold yellow collar, sleeves & hem",
    tagline: "Playful ruffled collar and contrast marigold hem flounce finished with delicate black lace.",
    description:
      "Bright and cheerful home-stitched Khaddar dress pairing a vivid garden floral bodice and skirt with solid marigold sleeves, waistband, ruffled neckline, and matching trouser.",
    images: ["/images/30_2.jpeg"],
    collections: ["new-arrivals", "khaddar-collection", "winter-collection", "festive-wear"],
    badge: "Size 30",
    inStock: true,
  },
  {
    id: "amj-007",
    name: "Mustard Mirror-Trim Frill Collar Set",
    slug: "mustard-mirror-trim-frill-collar-set",
    pricePkr: 3950,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: false, // Confirmed from filename 32_1
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Box-Pleated Kurta + Straight Trouser)",
    colorDetails: "Warm mustard yellow with silver mirror-lace horizontal trim",
    tagline: "Ruffled mandarin collar and box-pleated front accented with delicate mirror-work borders.",
    description:
      "A festive-ready mustard Khaddar two-piece featuring a gathered frill neckline, neat chest pleats, and double-row mirror-trim detailing along the hemline and sleeve cuffs.",
    images: ["/images/32_1.jpeg"],
    collections: ["new-arrivals", "khaddar-collection", "winter-collection", "festive-wear"],
    badge: "Size 32",
    inStock: true,
  },
  {
    id: "amj-008",
    name: "Camel & Sage Collared Flared Frock",
    slug: "camel-sage-collared-flared-frock",
    pricePkr: 3700,
    isPlaceholderPrice: true,
    availableSizes: ["32"],
    isPlaceholderSize: false, // Confirmed from filename 32_2
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Kalidar Collared Frock + Straight Trouser)",
    colorDetails: "Warm ochre-camel floral print with soft mint-sage geometric border",
    tagline: "Pointed Peter-Pan style collar and wide flared skirt with mint-sage waistband and cuff borders.",
    description:
      "Cut for generous twirl and comfort, this warm camel Khaddar frock features a neat pointed collar, coordinated sage-mint waist band, and matching patterned trouser cuffs.",
    images: ["/images/32_2.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    badge: "Size 32",
    inStock: true,
  },
  {
    id: "amj-009",
    name: "Turquoise Koti-Overlay Floral Set",
    slug: "turquoise-koti-overlay-floral-set",
    pricePkr: 3550,
    isPlaceholderPrice: true,
    availableSizes: ["26"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Attached Koti-Style Frock + Straight Trouser)",
    colorDetails: "Sea-teal floral block print with deep navy scalloped edging",
    tagline: "Attached curved koti vest front trimmed in navy lace with matching patterned trouser cuffs.",
    description:
      "A charming turquoise Khaddar frock crafted with a curved vest-style front overlay, crisp navy lace piping, and coordinated floral borders along the hem and sleeves.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.30.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    inStock: true,
  },
  {
    id: "amj-010",
    name: "Plum & Teal Princess-Panel Kurta Set",
    slug: "plum-teal-princess-panel-kurta-set",
    pricePkr: 3400,
    isPlaceholderPrice: true,
    availableSizes: ["28"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (Paneled A-Line Kurta + Solid Plum Trouser)",
    colorDetails: "Deep plum base with teal motif print and teal lace panel seams",
    tagline: "Curved princess-panel seams highlighted with fine teal lace and solid plum trousers.",
    description:
      "Home-stitched in warm Khaddar, this plum outfit features graceful vertical lace-trimmed panels from yoke to hem, matched with scalloped sleeve and hem lace.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.30_1.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    inStock: true,
  },
  {
    id: "amj-011",
    name: "Cocoa & Teal Buti Lace Kurta Set",
    slug: "cocoa-teal-buti-lace-kurta-set",
    pricePkr: 3350,
    isPlaceholderPrice: true,
    availableSizes: ["24"],
    isPlaceholderSize: true,
    fabric: "Khaddar",
    stitchingType: "Handmade & Home-Stitched",
    pieces: "2-Piece (A-Line Lace-Edge Kurta + Solid Cocoa Trouser)",
    colorDetails: "Warm cocoa brown with teal floral buti print and teal crochet lace",
    tagline: "Clean A-line silhouette accented with teal crochet lace along the side slits, cuffs, and hem.",
    description:
      "An effortless everyday Khaddar two-piece featuring a gentle A-line cut, soft round neckline, and delicate teal crochet lace along the side chalks and bottom hem.",
    images: ["/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg"],
    collections: ["khaddar-collection", "winter-collection", "everyday-ethnic"],
    inStock: true,
  },
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
