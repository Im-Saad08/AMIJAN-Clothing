export const SITE_CONFIG = {
  brandName: "AMIJAN",
  tagline: "Home stitched, with a mother’s love.",
  heroHeading: "Little Dresses, Made with Love",
  heroSubheading:
    "Thoughtfully stitched for little moments and big memories.",
  aboutIntro:
    "At AMIJAN, we believe every little outfit deserves thoughtful attention. Inspired by the warmth of a mother’s love, we create home-stitched ethnic wear for little girls, with care given to the details that make each outfit special.",
  location: "Lahore, Pakistan",
  currency: "PKR",

  // Placeholder WhatsApp number as requested — update before launch
  whatsappNumber: "123456789",
  displayPhone: "+92 123 456789 (Placeholder)",
  email: "hello@amijan.example (Placeholder)",

  socials: {
    instagram: "", // Add Instagram URL when ready
    facebook: "", // Add Facebook URL when ready
  },

  // Mystery Gift feature (editable / toggleable)
  mysteryGift: {
    enabled: true,
    bannerText: "A Little Surprise with Every Order — Every AMIJAN parcel includes a complimentary Mystery Gift for your child.",
    shortBadge: "Includes a complimentary Mystery Gift",
    cartNote:
      "Every AMIJAN order comes with a complimentary Mystery Gift for your little girl — kept a surprise until unboxing.",
    costPkr: 0,
  },

  // Pakistan shipping & payment settings (configurable drafts)
  shipping: {
    isDraft: true,
    flatRatePkr: 250,
    freeShippingThresholdPkr: 6000,
    estimatedDays: "3–5 working days across Pakistan (Draft estimate)",
    serviceAreas: "Nationwide delivery across Pakistan",
    codEnabled: true,
    whatsappOrderingEnabled: true,
    onlinePaymentEnabled: false, // Enable only when a gateway is connected
  },
};

export interface SizeRow {
  trouserLength: number;
  shirtLength: string;
  chest: number;
  shoulder: number;
  armhole: number;
  sleeves: number;
}

// Recreated directly from client's size chart.jpeg (all measurements in inches)
export const SIZE_CHART: SizeRow[] = [
  { trouserLength: 20, shirtLength: "Depends on the style of the dress", chest: 12, shoulder: 10, armhole: 5, sleeves: 11 },
  { trouserLength: 22, shirtLength: "Depends on the style of the dress", chest: 12, shoulder: 10, armhole: 5, sleeves: 12 },
  { trouserLength: 24, shirtLength: "Depends on the style of the dress", chest: 14, shoulder: 11, armhole: 6, sleeves: 13 },
  { trouserLength: 26, shirtLength: "Depends on the style of the dress", chest: 14, shoulder: 11, armhole: 6, sleeves: 14 },
  { trouserLength: 28, shirtLength: "Depends on the style of the dress", chest: 16, shoulder: 12, armhole: 7, sleeves: 15 },
  { trouserLength: 30, shirtLength: "Depends on the style of the dress", chest: 16, shoulder: 12, armhole: 7, sleeves: 16 },
  { trouserLength: 32, shirtLength: "Depends on the style of the dress", chest: 18, shoulder: 13, armhole: 8, sleeves: 17 },
  { trouserLength: 34, shirtLength: "Depends on the style of the dress", chest: 18, shoulder: 13, armhole: 8, sleeves: 18 },
];

export interface CollectionInfo {
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  accentBg: string;
}

// Only collections backed by actual supplied Khaddar stock
export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "Our latest home-stitched Khaddar outfits, freshly finished for little girls.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg",
    accentBg: "bg-[#EFEAF6]",
  },
  {
    slug: "khaddar-collection",
    name: "Khaddar Collection",
    description: "Soft, breathable 2-piece Khaddar ensembles stitched with motherly care.",
    coverImage: "/images/30_1.jpeg",
    accentBg: "bg-[#E3F2EC]",
  },
  {
    slug: "winter-collection",
    name: "Winter Collection",
    description: "Warm, comfortable Khaddar silhouettes tailored for cooler Pakistani days.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.32.jpeg",
    accentBg: "bg-[#FCE8DD]",
  },
  {
    slug: "everyday-ethnic",
    name: "Everyday Ethnic Wear",
    description: "Effortless, comfortable prints and gentle cuts for daily wear and family visits.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg",
    accentBg: "bg-[#FDF3D7]",
  },
  {
    slug: "festive-wear",
    name: "Festive Wear",
    description: "Mirror-trim, lace, and ruffled details crafted for Eid and special gatherings.",
    coverImage: "/images/32_1.jpeg",
    accentBg: "bg-[#F7DCE0]",
  },
];

export const FAQS = [
  {
    q: "How do I place an order on AMIJAN?",
    a: "You can either click 'Order on WhatsApp' directly on any outfit page or add multiple outfits to your Shopping Bag and send your full order summary to us via WhatsApp. (Note: WhatsApp number is currently a placeholder until store launch.)",
  },
  {
    q: "What fabric are the current outfits made from?",
    a: "Our current stock consists of handmade, home-stitched Khaddar outfits tailored for comfort and durability.",
  },
  {
    q: "How do AMIJAN sizes work?",
    a: "Sizes are numbered by trouser length in inches (20, 22, 24, 26, 28, 30, 32, and 34). Please check our Size Guide for exact Chest, Shoulder, Arm-hole, and Sleeve measurements.",
  },
  {
    q: "What is the Mystery Gift with every order?",
    a: "Every AMIJAN order includes a complimentary surprise gift for your little girl—a thoughtful extra from our home-stitched brand. Contents remain a surprise until your parcel arrives.",
  },
  {
    q: "What are the delivery charges and timelines? (Draft)",
    a: "Draft placeholder: Delivery terms, flat shipping rates across Pakistan, and Cash on Delivery details are configurable and will be finalized by the store owner prior to launch.",
  },
];
