import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { HOMEPAGE } from "@/data/site-config";
import { TILE_SIZES } from "@/components/OutfitPhoto";
import { ProductTile } from "@/components/ProductTile";

/**
 * Columns left over in the last catalogue row, indexed by `count % columns`.
 * Written out in full because Tailwind only generates classes it can read.
 */
const REMAINING = {
  two: ["col-span-2", "col-span-1"],
  three: ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"],
};

interface ProductGridProps {
  products: Product[];
  /** A catalogue ends with the offer of custom stitching; a row is just the outfits. */
  layout?: "catalogue" | "row";
  headingAs?: "h2" | "h3";
  /** How many tiles are on screen at first paint and should skip lazy loading. */
  eagerCount?: number;
}

/**
 * Outfits with room around each one. Each is stitched in one size, so the catalogue
 * ends by offering custom stitching in whatever space the last row leaves.
 */
export function ProductGrid({
  products,
  layout = "catalogue",
  headingAs = "h2",
  eagerCount = 0,
}: ProductGridProps) {
  const count = products.length;

  return (
    <div className={`outfit-grid gutter pb-24 lg:pb-44 ${
        // Four make two rows on a phone, three make one on a wide screen.
        layout === "row" ? "lg:[&>:nth-child(n+4)]:hidden" : ""
      }`}>
      {products.map((product, index) => (
        <ProductTile
          key={product.id}
          product={product}
          sizes={TILE_SIZES}
          headingAs={headingAs}
          eager={index < eagerCount}
        />
      ))}

      {layout === "catalogue" && (
        <Link
          href="/customize"
          className={`photo-link group @container relative flex min-w-0 self-start bg-yellow text-ink transition-colors hover:bg-orange max-lg:aspect-[3/4] lg:h-[calc(100%-5.5rem)] lg:min-h-60 ${
            count % 2 === 0 ? "max-lg:aspect-[2/1]" : ""
          } ${REMAINING.two[count % 2]} ${REMAINING.three[count % 3]}`}
        >
          <div className="flex flex-1 flex-col justify-end p-5 lg:p-9">
            <p className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
              Another size?
            </p>
            <p className="mt-2 font-semibold underline underline-offset-[0.35em]">Customize</p>
          </div>
          {/* Only when the tile is wide enough to need more than words. */}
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
