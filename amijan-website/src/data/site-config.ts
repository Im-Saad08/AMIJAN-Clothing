export const SITE_CONFIG = {
  brandName: "AMIJAN",
  tagline: "Home stitched, with a mother’s love.",
  heroHeading: "Little Dresses, Made with Love",
  heroSubheading: "Home-stitched ethnic wear for little girls.",
  aboutIntro:
    "Home-stitched ethnic wear for little girls, inspired by a mother’s love.",
  location: "Lahore, Pakistan",
  currency: "PKR",

  // International form without "+" or the leading 0, as wa.me links need it
  whatsappNumber: "923151621131",
  displayPhone: "0315 1621131",
  email: "amijasclothing@gmail.com",

  // Without a url the name shows as plain text and the footer icon stays hidden.
  socials: {
    instagram: {
      handle: "@amijan_clothing",
      url: "https://www.instagram.com/amijan_clothing/",
    },
    // facebook.com/amijan_clothing does not open; add the page's real address here
    facebook: { handle: "amijan_clothing", url: "" },
  },

  // Calm boutique announcement strip (replaces fast scrolling marquee)
  announcementText: "A surprise gift in every order · Custom sizes available",

  // Mystery Gift feature (editable / toggleable)
  mysteryGift: {
    enabled: true,
    note: "A little surprise gift in every order",
    costPkr: 0,
  },

  // Pakistan shipping & payment settings (configurable drafts)
  shipping: {
    isDraft: true,
    flatRatePkr: 250,
    freeShippingThresholdPkr: 6000,
    estimatedDays: "3–5 working days (draft)",
    serviceAreas: "Nationwide delivery across Pakistan",
    codEnabled: true,
    whatsappOrderingEnabled: true,
    onlinePaymentEnabled: false,
  },
};

/**
 * Homepage curation, by product id (see `products.ts`). Swap ids to change what
 * visitors see first. Sold-out outfits are skipped and replaced automatically.
 */
export const HOMEPAGE = {
  /** Two tall photographs beside the opening headline. */
  heroProductIds: ["amj-001", "amj-010"],
  /** Outfits hanging on the rail, left to right. Each needs `hanging` pictures. */
  railProductIds: ["amj-006", "amj-002", "amj-001", "amj-010", "amj-007"],
  /** The first id gets the large tile, the other four sit beside it. */
  featuredProductIds: ["amj-002", "amj-013", "amj-005", "amj-009", "amj-015"],
  /** Collections in the moving strip, in order. Any without outfits yet are left out. */
  collectionSlugs: ["casual", "hand-embroidered", "printed", "formal", "winter", "summer"],
  /** Photograph beside the custom-stitching invitations, here and in the shop. */
  customizeImage: "/images/size 26.2.0.jpeg",
};

export interface SizeRow {
  trouserLength: number;
  approxAgeDraft: string;
  shirtLength: string;
  chest: number;
  shoulder: number;
  armhole: number;
  sleeves: number;
}

// Recreated directly from client's size chart.jpeg (all measurements in inches)
// approxAgeDraft is an editable draft reference for parents until finalised by the store owner
export const SIZE_CHART: SizeRow[] = [
  { trouserLength: 20, approxAgeDraft: "~2–3 yrs", shirtLength: "Depends on the style of the dress", chest: 12, shoulder: 10, armhole: 5, sleeves: 11 },
  { trouserLength: 22, approxAgeDraft: "~3–4 yrs", shirtLength: "Depends on the style of the dress", chest: 12, shoulder: 10, armhole: 5, sleeves: 12 },
  { trouserLength: 24, approxAgeDraft: "~4–5 yrs", shirtLength: "Depends on the style of the dress", chest: 14, shoulder: 11, armhole: 6, sleeves: 13 },
  { trouserLength: 26, approxAgeDraft: "~5–6 yrs", shirtLength: "Depends on the style of the dress", chest: 14, shoulder: 11, armhole: 6, sleeves: 14 },
  { trouserLength: 28, approxAgeDraft: "~7–8 yrs", shirtLength: "Depends on the style of the dress", chest: 16, shoulder: 12, armhole: 7, sleeves: 15 },
  { trouserLength: 30, approxAgeDraft: "~8–9 yrs", shirtLength: "Depends on the style of the dress", chest: 16, shoulder: 12, armhole: 7, sleeves: 16 },
  { trouserLength: 32, approxAgeDraft: "~10–11 yrs", shirtLength: "Depends on the style of the dress", chest: 18, shoulder: 13, armhole: 8, sleeves: 17 },
  { trouserLength: 34, approxAgeDraft: "~11–12 yrs", shirtLength: "Depends on the style of the dress", chest: 18, shoulder: 13, armhole: 8, sleeves: 18 },
];

export const ALL_STANDARD_SIZES = ["18", "20", "22", "24", "26", "28", "30", "32", "34"];

export interface CollectionInfo {
  slug: string;
  name: string;
  description: string;
  coverImage: string;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "casual",
    name: "Casual",
    description: "Comfortable outfits for every day.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.49.1.jpeg",
  },
  {
    slug: "formal",
    name: "Formal",
    description: "For Eid, birthdays and family gatherings.",
    coverImage: "/images/size 18.jpeg",
  },
  {
    slug: "winter",
    name: "Winter",
    description: "Warm, breathable Khaddar.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg",
  },
  {
    slug: "summer",
    name: "Summer",
    description: "Lawn and cotton, coming soon.",
    coverImage: "/images/22-1.jpeg",
  },
  {
    slug: "printed",
    name: "Printed",
    description: "Finished with lace, piping and neat collars.",
    coverImage: "/images/30_1.jpeg",
  },
  {
    slug: "hand-embroidered",
    name: "Hand-embroidered",
    description: "Embroidery, appliqué and mirror-work.",
    coverImage: "/images/size 26.jpeg",
  },
];

export const FAQS = [
  {
    q: "Can I get a custom size or design?",
    a: "Yes. Send us her measurements and your ideas from the Customize page.",
  },
  {
    q: "Why does each outfit come in one size?",
    a: "Each one is a single piece, stitched by hand. If you need another size, request a custom stitch.",
  },
  {
    q: "How do I order?",
    a: "Add outfits to your bag, then send the order on WhatsApp.",
  },
  {
    q: "What is the surprise gift?",
    a: "Something small for her, such as hair bands, pins or sweets.",
  },
];
