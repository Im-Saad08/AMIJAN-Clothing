import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { HOMEPAGE } from "@/data/site-config";
import { ProductTile } from "@/components/ProductTile";

const LAYOUT = {
  catalogue: {
    grid: "grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
    sizes: "(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, 50vw",
  },
  row: {
    grid: "grid-cols-2 lg:grid-cols-4",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
} as const;

/**
 * Columns left over in the last catalogue row, indexed by `count % columns`.
 * Written out in full because Tailwind only generates classes it can read.
 */
const REMAINING = {
  two: ["col-span-2", "col-span-1"],
  three: ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"],
  four: ["2xl:col-span-4", "2xl:col-span-3", "2xl:col-span-2", "2xl:col-span-1"],
};

interface ProductGridProps {
  products: Product[];
  layout?: keyof typeof LAYOUT;
  headingAs?: "h2" | "h3";
  /** How many tiles are on screen at first paint and should skip lazy loading. */
  eagerCount?: number;
}

/**
 * Edge-to-edge photographs with a hairline between them. Each outfit is stitched
 * in one size, so the catalogue ends by offering custom stitching in whatever
 * space the last row leaves.
 */
export function ProductGrid({
  products,
  layout = "catalogue",
  headingAs = "h2",
  eagerCount = 0,
}: ProductGridProps) {
  const { grid, sizes } = LAYOUT[layout];
  const count = products.length;

  return (
    <div className={`grid gap-0.5 sm:gap-1 ${grid}`}>
      {products.map((product, index) => (
        <ProductTile
          key={product.id}
          product={product}
          sizes={sizes}
          headingAs={headingAs}
          eager={index < eagerCount}
        />
      ))}

      {layout === "catalogue" && (
        <Link
          href="/customize"
          className={`photo-link group @container flex min-h-60 bg-yellow text-ink transition-colors hover:bg-orange ${REMAINING.two[count % 2]} ${REMAINING.three[count % 3]} ${REMAINING.four[count % 4]}`}
        >
          <div className="flex flex-1 flex-col justify-end p-3.5 lg:p-6">
            <p className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
              Another size?
            </p>
            <p className="mt-2 font-semibold underline decoration-dashed underline-offset-[0.35em]">Customize</p>
          </div>
          {/* Only when the tile is wide enough to need more than words. */}
          <div className="hidden seam-y @2xl:block" aria-hidden />
          <div className="relative hidden flex-1 overflow-hidden @2xl:block">
            <Image
              src={HOMEPAGE.customizeImage}
              alt=""
              fill
              sizes="50vw"
              className="object-cover object-[50%_30%] transition-[scale] duration-700 ease-soft group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      )}
    </div>
  );
}
