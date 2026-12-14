export const SITE_CONFIG = {
  brandName: "AMIJAN",
  tagline: "Home stitched, with a mother’s love.",
  heroHeading: "Little Dresses, Made with Love",
  heroSubheading:
    "Handmade and home-stitched ethnic wear crafted exclusively for little girls—combining comfort, care, and thoughtful details.",
  aboutIntro:
    "At AMIJAN, we believe every little outfit deserves thoughtful attention. Inspired by the warmth of a mother’s love, we create home-stitched ethnic wear exclusively for little girls, with care given to the details that make each outfit special.",
  location: "Lahore, Pakistan",
  currency: "PKR",

  // Placeholder WhatsApp number — update before launch
  whatsappNumber: "123456789",
  displayPhone: "+92 123 456789 (Placeholder)",
  email: "hello@amijan.example (Placeholder)",

  socials: {
    instagram: "",
    facebook: "",
  },

  // Scrolling right-to-left boutique rail items
  marqueeItems: [
    "Custom Home-Stitched Outfits — Share Your Size & Design Inspiration",
    "Little Surprise Gift in Every Parcel (Cute Hair Bands, Pins & Sweet Treats)",
    "Casual & Formal · Summer & Winter · Hand-Embroidered & Printed",
    "Stitched by Hand in Pakistan · Exclusively for Little Girls",
  ],

  // Mystery Gift feature (editable / toggleable)
  mysteryGift: {
    enabled: true,
    bannerText:
      "A Little Surprise with Your Order — Cute hair bands, pins, or sweet treats tucked inside for your little girl.",
    shortBadge:
      "Includes a little surprise gift (hair accessory or sweet treat)",
    cartNote:
      "Every AMIJAN parcel includes a complimentary surprise gift for your little girl—such as cute hair bands, hair pins, or candies—kept a surprise until unboxing.",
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
    onlinePaymentEnabled: false,
  },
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
  accentBg: string;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "casual",
    name: "Casual Wear",
    description:
      "Comfortable home-stitched outfits for little girls—available across Summer & Winter in Printed and Hand-Embroidered styles.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg",
    accentBg: "bg-[#E3F2EC]",
  },
  {
    slug: "formal",
    name: "Formal Wear",
    description:
      "Mirror-work, appliqué, and lace-trimmed little girls’ ensembles for Eid, birthdays, and family gatherings.",
    coverImage: "/images/24 (sold already but put in website and mark it sold).jpeg",
    accentBg: "bg-[#F7DCE0]",
  },
  {
    slug: "winter",
    name: "Winter Collection",
    description:
      "Warm, breathable home-stitched Khaddar outfits tailored for cozy Pakistani winter days.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg",
    accentBg: "bg-[#FCE8DD]",
  },
  {
    slug: "summer",
    name: "Summer Collection",
    description:
      "Breezy lawn and cotton home-stitched outfits—available soon or via Custom Order.",
    coverImage: "/images/22-1.jpeg",
    accentBg: "bg-[#FDF3D7]",
  },
  {
    slug: "printed",
    name: "Printed (Home-Stitched)",
    description:
      "Thoughtfully cut and home-stitched printed outfits with neat lace, piping, and collar finishes.",
    coverImage: "/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg",
    accentBg: "bg-[#EFEAF6]",
  },
  {
    slug: "hand-embroidered",
    name: "Hand-Embroidered",
    description:
      "Delicate hand-embroidered and mirror-accented little girls’ dresses—expanding with new pieces soon.",
    coverImage: "/images/size 18.jpeg",
    accentBg: "bg-[#F7DCE0]",
  },
];

export const FAQS = [
  {
    q: "Who are AMIJAN clothes made for?",
    a: "AMIJAN is dedicated exclusively to little girls’ home-stitched ethnic wear—crafted with care for comfort, softness, and neat finishing.",
  },
  {
    q: "Can I request a custom size or custom design?",
    a: "Yes! Visit our Customize page to share your child’s measurements, occasion (Casual or Formal), season (Summer or Winter), style (Hand-Embroidered or Printed), and reference inspiration photos directly via WhatsApp.",
  },
  {
    q: "Why does each outfit show only one available size?",
    a: "Because our outfits are stitched by hand in small home batches, each piece currently listed is a single ready piece in its marked size. If you love a design in another size, you can request a custom stitch on our Customize page.",
  },
  {
    q: "What is the Mystery Gift inside every parcel?",
    a: "Every AMIJAN order includes a complimentary surprise for your little girl—such as cute hair bands, hair pins, or sweet treats—tucked in as a thoughtful extra.",
  },
  {
    q: "How do I place an order?",
    a: "Tap 'Order on WhatsApp' on any outfit page or add outfits to your Shopping Bag and send your order summary via WhatsApp. (WhatsApp number is currently a placeholder until store launch.)",
  },
];
