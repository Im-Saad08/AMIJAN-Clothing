import { PRODUCTS, type ColourId, type Product } from "@/data/products";

/** The colours a parent can pick from, in the shades of our own clothes. */
export const COLOURS: { id: ColourId; label: string; swatch: string }[] = [
  { id: "red", label: "Red", swatch: "#c3272f" },
  { id: "yellow", label: "Yellow", swatch: "#d99208" },
  { id: "green", label: "Green", swatch: "#1c6a55" },
  { id: "blue", label: "Blue", swatch: "#2b9ba6" },
  { id: "purple", label: "Plum", swatch: "#5a2a3a" },
  { id: "brown", label: "Brown", swatch: "#6b3a22" },
  { id: "black", label: "Black", swatch: "#1a1614" },
];

/** Other words people type for a colour, Roman Urdu included. */
const COLOUR_WORDS: Record<ColourId, string[]> = {
  red: ["red", "crimson", "scarlet", "lal", "laal", "surkh"],
  yellow: ["yellow", "mustard", "marigold", "ochre", "golden", "peela", "pila", "zard"],
  green: ["green", "emerald", "olive", "sage", "mint", "hara", "sabz"],
  blue: ["blue", "teal", "turquoise", "firozi", "ferozi", "neela", "nila"],
  purple: ["purple", "plum", "violet", "jamni", "jamuni"],
  brown: ["brown", "cocoa", "camel", "chocolate", "bhura"],
  black: ["black", "midnight", "charcoal", "kala", "kaala", "siyah"],
};

type Test = (product: Product) => boolean;

/** Words that stand for a kind of outfit rather than something written about it. */
const MEANINGS: [words: string[], test: Test][] = [
  [
    ["formal", "eid", "party", "birthday", "festive", "fancy"],
    (p) => p.occasion === "formal",
  ],
  [["casual", "everyday", "daily"], (p) => p.occasion === "casual"],
  [["winter", "warm", "khaddar"], (p) => p.season === "winter"],
  [["summer", "lawn", "cotton"], (p) => p.season === "summer"],
  [
    ["embroidered", "embroidery", "handwork", "applique"],
    (p) => p.craft === "hand-embroidered",
  ],
  [["printed", "print"], (p) => p.craft === "printed"],
  [["new", "latest"], (p) => Boolean(p.isNew)],
];

/** Words that describe everything here, or join the others up. */
const FILLER = new Set(
  "a an and for in of the with her girl girls size sizes colour color rs pkr rupees outfit outfits dress dresses clothes suit suits".split(
    " "
  )
);

const wordsIn = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g) ?? [];

const INDEX = new Map(
  PRODUCTS.map((p) => [
    p.id,
    {
      name: wordsIn(p.name),
      rest: wordsIn(`${p.colorDetails} ${p.tagline} ${p.pieces} ${p.fabric}`),
    },
  ])
);

/** How many letters must change to turn one word into another, giving up past `limit`. */
function slips(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    row = next;
  }
  return row[b.length];
}

/** 3 for the word itself, 2 for its beginning, 1 for a likely misspelling, 0 for no match. */
function closeness(typed: string, word: string): number {
  if (typed === word) return 3;
  if (typed.length >= 2 && word.startsWith(typed)) return 2;
  const allowed = typed.length >= 7 ? 2 : typed.length >= 4 ? 1 : 0;
  return allowed > 0 && slips(typed, word, allowed) <= allowed ? 1 : 0;
}

const closest = (typed: string, words: string[]) =>
  Math.max(0, ...words.map((word) => closeness(typed, word)));

/** How well one typed word fits an outfit. */
function score(typed: string, product: Product): number {
  if (/^\d+$/.test(typed)) return product.availableSizes.includes(typed) ? 8 : 0;
  const { name, rest } = INDEX.get(product.id)!;
  const colour = Math.max(
    0,
    ...product.colours.map((id, place) => closest(typed, COLOUR_WORDS[id]) * (place === 0 ? 2 : 1))
  );
  const meaning = Math.max(
    0,
    ...MEANINGS.map(([words, test]) => (test(product) ? closest(typed, words) : 0))
  );
  return Math.max(closest(typed, name) * 3, colour, meaning, closest(typed, rest));
}

export interface SearchPicks {
  colour?: ColourId;
  size?: string;
}

export interface SearchResult {
  products: Product[];
  /** False when nothing fits every word, and these only fit some of them. */
  exact: boolean;
}

/**
 * Finds outfits by name, colour, size, occasion or price ("under 3500"), best match first and
 * sold-out ones last. Misspellings are forgiven. When no outfit fits everything typed, it
 * offers the ones that come closest.
 */
export function searchOutfits(query: string, { colour, size }: SearchPicks = {}): SearchResult {
  const upTo = query.match(/\b(?:under|below|upto|up to|less than)\s*(?:rs\.?|pkr)?\s*([\d,]{3,})/i);
  const most = upTo ? Number(upTo[1].replaceAll(",", "")) : Infinity;
  const typed = wordsIn(upTo ? query.replace(upTo[0], " ") : query).filter((w) => !FILLER.has(w));

  const ranked = PRODUCTS.filter(
    (p) =>
      p.pricePkr <= most &&
      (!colour || p.colours.includes(colour)) &&
      (!size || p.availableSizes.includes(size))
  ).map((product) => {
    const scores = typed.map((word) => score(word, product));
    return {
      product,
      fits: scores.filter((s) => s > 0).length,
      total:
        scores.reduce((sum, s) => sum + s, 0) +
        (colour && product.colours[0] === colour ? 1 : 0),
    };
  });

  const best = Math.max(0, ...ranked.map((r) => r.fits));
  const exact = best === typed.length;
  return {
    exact,
    products: ranked
      .filter((r) => r.fits === best && (typed.length === 0 || best > 0))
      .sort(
        (a, b) =>
          Number(b.product.inStock) - Number(a.product.inStock) || b.total - a.total
      )
      .map((r) => r.product),
  };
}

/** Sizes we have an outfit in, smallest first. */
export const SIZES_WE_HAVE = [
  ...new Set(PRODUCTS.filter((p) => p.inStock).flatMap((p) => p.availableSizes)),
].sort((a, b) => Number(a) - Number(b));
