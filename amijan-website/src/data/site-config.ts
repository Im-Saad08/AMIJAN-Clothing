export const SITE_CONFIG = {
  brandName: "AMIJAN",
  tagline: "Home stitched, with a mother’s love.",
  heroHeading: "Little Dresses, Made with Love",
  heroSubheading: "Home-stitched ethnic wear for little girls.",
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

  // One message in the strip above the menu
  announcementText: "A surprise gift in every order",

  // Mystery Gift feature (editable / toggleable)
  mysteryGift: {
    enabled: true,
    note: "A surprise gift in every order",
    costPkr: 0,
  },

  // Pakistan shipping & payment settings (configurable drafts)
  shipping: {
    isDraft: true,
    flatRatePkr: 250,
    freeShippingThresholdPkr: 6000,
    estimatedDays: "3–5 working days (draft)",
    serviceAreas: "Across Pakistan",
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
  /** Opening photographs. Phones swipe through all of them; wide screens show the first. */
  heroProductIds: ["amj-001", "amj-010", "amj-014", "amj-017"],
  /**
   * The order outfits hang on the rail, left to right, running from dark to warm to green.
   * Every outfit with `hanging` pictures hangs, listed or not. The middle one faces you first.
   */
  railProductIds: [
    "amj-015",
    "amj-016",
    "amj-006",
    "amj-012",
    "amj-011",
    "amj-007",
    "amj-013",
    "amj-004",
    "amj-001",
    "amj-010",
    "amj-003",
    "amj-005",
    "amj-008",
    "amj-014",
    "amj-002",
    "amj-017",
    "amj-009",
  ],
  /** Three outfits, so each has room. The first one is large and stays while the others pass. */
  featuredProductIds: ["amj-002", "amj-013", "amj-005"],
  /** The circle of girls, in the order they come round. Any without outfits yet are left out. */
  collectionSlugs: ["casual", "hand-embroidered", "printed", "formal", "winter", "summer"],
  /** Photograph beside the custom-stitching invitations in the shop and on Customize. */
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
  /** A girl cut out of her photo, standing, for the homepage circle and the Collections page. */
  girl: {
    image: string;
    /** Size of the picture in pixels, trimmed to her outline */
    width: number;
    height: number;
    /** Her height beside the others, where 1 is the tallest */
    tall: number;
  };
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "casual",
    name: "Casual",
    description: "For every day",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.49.1.jpeg",
    girl: { image: "/images/girls/turquoise-koti.webp", width: 558, height: 1200, tall: 1 },
  },
  {
    slug: "formal",
    name: "Formal",
    description: "For Eid and birthdays",
    coverImage: "/images/size 18.jpeg",
    girl: { image: "/images/girls/olive-jacket.webp", width: 641, height: 1200, tall: 0.94 },
  },
  {
    slug: "winter",
    name: "Winter",
    description: "Warm Khaddar",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg",
    girl: { image: "/images/girls/mint-jacket.webp", width: 574, height: 1200, tall: 0.99 },
  },
  {
    slug: "summer",
    name: "Summer",
    description: "Lawn and cotton",
    coverImage: "/images/22-1.jpeg",
    girl: { image: "/images/girls/emerald-vine.webp", width: 605, height: 1200, tall: 0.82 },
  },
  {
    slug: "printed",
    name: "Printed",
    description: "With lace and piping",
    coverImage: "/images/30_1.jpeg",
    girl: { image: "/images/girls/emerald-peplum.webp", width: 557, height: 1200, tall: 1 },
  },
  {
    slug: "hand-embroidered",
    name: "Hand-embroidered",
    description: "Appliqué and mirror-work",
    coverImage: "/images/size 26.jpeg",
    girl: { image: "/images/girls/midnight-gold.webp", width: 393, height: 1200, tall: 0.82 },
  },
];

export const FAQS = [
  {
    q: "Can you stitch another size?",
    a: "Yes. Send her measurements from the Customize page.",
  },
  {
    q: "Why only one size?",
    a: "Each outfit is a single piece, stitched by hand.",
  },
  {
    q: "How do I order?",
    a: "Fill your bag, then send it to us on WhatsApp.",
  },
  {
    // The owner wants the contents kept secret, so never name them here.
    q: "What is the gift?",
    a: "A surprise, for her to open.",
  },
];
