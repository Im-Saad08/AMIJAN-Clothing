"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart } from "lucide-react";
import { type Product, formatPkr } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { OutfitPhoto } from "@/components/OutfitPhoto";

/** A small mark inside a full 44px touch target, so it never crowds the photo. */
const ACTION_ICON =
  "grid size-8 place-items-center rounded-full transition-colors group-hover/action:bg-white group-hover/action:text-orange-deep lg:size-11";

const NAME = {
  regular: "text-base leading-snug sm:text-xl lg:text-2xl",
  lead: "text-2xl leading-tight sm:text-3xl lg:text-4xl",
} as const;

interface ProductTileProps {
  product: Product;
  /** `sizes` hint for the browser: how wide the tile is at each breakpoint. */
  sizes: string;
  headingAs?: "h2" | "h3";
  /** Larger type for the outfit that leads a section. */
  scale?: keyof typeof NAME;
  /** Wishlist and quick view. Off on the homepage, where the photo does the work. */
  actions?: boolean;
  /** Load straight away because the tile is on screen at first paint. */
  eager?: boolean;
  className?: string;
}

/** One outfit: its photo with nothing on it, and its name and price in the space below. */
export function ProductTile({
  product,
  sizes,
  headingAs: Heading = "h3",
  scale = "regular",
  actions = true,
  eager = false,
  className = "",
}: ProductTileProps) {
  const { toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  // The second photograph is only fetched once a mouse actually arrives.
  const [wantsAlternate, setWantsAlternate] = useState(false);
  const [alternateReady, setAlternateReady] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const [photo, alternate] = product.images;

  return (
    <article
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setWantsAlternate(true);
      }}
      data-reveal
      className={`group relative ${className}`}
    >
      <Link href={`/products/${product.slug}`} prefetch className="block outline-offset-4">
        <span className="tile-photo">
          <OutfitPhoto id={product.id}>
            <Image
              src={photo}
              alt={product.colorDetails}
              fill
              sizes={sizes}
              loading={eager ? "eager" : "lazy"}
              className="object-cover object-[50%_35%] group-hover:scale-[1.03] group-active:scale-[1.03]"
            />
          </OutfitPhoto>
          {wantsAlternate && alternate && (
            <Image
              src={alternate}
              alt=""
              fill
              sizes={sizes}
              onLoad={() => setAlternateReady(true)}
              className={`object-cover opacity-0 ${
                alternateReady ? "group-hover:opacity-100" : ""
              }`}
            />
          )}
        </span>

        <span className="tile-words mt-4 block lg:mt-5">
          <Heading
            className={`font-display text-balance underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-colors group-hover:decoration-orange ${NAME[scale]}`}
          >
            {product.name}
          </Heading>
          {/* Each outfit comes in one size, so a parent can rule it in or out from here. */}
          <span className="mt-1.5 flex flex-wrap gap-x-4 text-sm text-muted tabular-nums sm:text-[0.9375rem] lg:mt-2 lg:text-base">
            <span className="text-ink">{formatPkr(product.pricePkr)}</span>
            {product.inStock ? (
              <span>Size {product.availableSizes.join(", ")}</span>
            ) : (
              <span className="font-medium text-berry">Sold out</span>
            )}
          </span>
        </span>
      </Link>

      {actions && (
        <div
          className={`absolute top-0.5 right-0.5 flex flex-col transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 lg:top-2.5 lg:right-2.5 lg:gap-1.5 ${
            wishlisted ? "" : "[@media(hover:hover)]:opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={wishlisted}
            aria-label={`Save ${product.name} to wishlist`}
            className="group/action grid size-11 place-items-center"
          >
            <span
              className={`${ACTION_ICON} ${
                wishlisted ? "bg-white text-orange-deep" : "bg-white/85 text-ink"
              }`}
            >
              <Heart
                className={`size-4 lg:size-5 ${wishlisted ? "fill-current" : ""}`}
                aria-hidden
              />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view of ${product.name}`}
            className="group/action hidden size-11 place-items-center [@media(hover:hover)]:grid"
          >
            <span className={`${ACTION_ICON} bg-white/85 text-ink`}>
              <Eye className="size-4 lg:size-5" aria-hidden />
            </span>
          </button>
        </div>
      )}
    </article>
  );
}
