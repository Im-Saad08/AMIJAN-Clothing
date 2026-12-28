"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Gift, Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { type Product, buildWhatsAppUrl, formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/context/StoreContext";
import { DetailRow } from "@/components/DetailRow";
import { ItemMeasurementsCard } from "@/components/ItemMeasurementsCard";
import { OutfitGallery } from "@/components/OutfitGallery";
import { ProductGrid } from "@/components/ProductGrid";
import { SizePicker } from "@/components/SizePicker";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(
    product.availableSizes[0] || "Standard"
  );

  const wishlisted = isWishlisted(product.id);
  const { shipping, mysteryGift, whatsappNumber } = SITE_CONFIG;

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    product.inStock
      ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(product.pricePkr)}\n• Fabric: ${product.fabric}`
      : `Assalam-o-Alaikum AMIJAN! I saw "${product.name}" (marked Sold Out) and would like to inquire about custom-stitching a similar outfit.`
  );

  return (
    <div>
      <div className="lg:grid lg:grid-cols-[minmax(0,1.9fr)_minmax(23rem,1fr)] lg:grid-rows-[auto_1fr]">
        <div className="relative">
          <OutfitGallery product={product} />
          {/* On phones the heart sits on the photo, as it does on every tile. */}
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={wishlisted}
            aria-label={`Save ${product.name} to wishlist`}
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-white text-orange-deep transition-[scale] active:scale-90 lg:hidden"
          >
            <Heart className={`size-5 ${wishlisted ? "fill-current" : ""}`} aria-hidden />
          </button>
        </div>

        <div className="gutter pt-5 pb-10 lg:row-span-2 lg:px-10 lg:pt-10 lg:pb-12">
          <div className="lg:sticky lg:top-24">
            {/* Small screens have a back arrow in the header instead. */}
            <nav aria-label="Breadcrumb" className="text-sm text-muted max-lg:hidden">
              <ol className="-my-3 flex items-center gap-2">
                <li>
                  <Link href="/shop" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    Shop
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/collections/${product.occasion}`}
                    className="inline-flex min-h-11 items-center capitalize underline-offset-4 hover:underline"
                  >
                    {product.occasion}
                  </Link>
                </li>
              </ol>
            </nav>

            <h1 className="font-display text-3xl leading-[1.08] text-orange-deep sm:text-4xl lg:mt-4 lg:text-[clamp(2.5rem,3.6vw,3.75rem)]">
              {product.name}
            </h1>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-xl font-semibold tabular-nums lg:mt-4">
              {formatPkr(product.pricePkr)}
              {!product.inStock && <span className="text-base text-berry">Sold out</span>}
              {product.isPlaceholderPrice && (
                <span className="text-sm font-normal text-muted">Draft price</span>
              )}
            </p>
            <p className="mt-3 max-w-[42ch] text-lg leading-snug lg:mt-4">{product.description}</p>

            <div className="mt-6 space-y-3 lg:mt-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-semibold">
                  Size
                  {product.isPlaceholderSize && (
                    <span className="font-normal text-muted"> (to confirm)</span>
                  )}
                </h2>
                <a href="#item-measurements" className="text-link text-sm">
                  Measurements
                </a>
              </div>
              <SizePicker
                product={product}
                value={selectedSize}
                onChange={setSelectedSize}
              />
              <ItemMeasurementsCard
                measurements={product.measurements}
                selectedSize={selectedSize}
                compact
              />
            </div>

            {product.inStock && product.quantityInStock === 1 && (
              <p className="mt-4 text-sm font-semibold lg:mt-7">Only one piece</p>
            )}

            {/* Small screens have these in the bar along the bottom edge instead. */}
            <div className="mt-2.5 space-y-2.5 max-lg:hidden">
              <div className="flex gap-2.5">
                {product.inStock ? (
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, selectedSize, 1)}
                    className="btn btn-primary flex-1"
                  >
                    <ShoppingBag className="size-[1.125rem]" aria-hidden />
                    Add to bag
                  </button>
                ) : (
                  <Link href="/customize" className="btn btn-primary flex-1">
                    Customize
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={wishlisted}
                  aria-label={`Save ${product.name} to wishlist`}
                  className="btn btn-outline w-12 shrink-0 px-0"
                >
                  <Heart
                    className={`size-5 ${wishlisted ? "fill-current" : ""}`}
                    aria-hidden
                  />
                </button>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full"
              >
                <MessageCircle className="size-[1.125rem]" aria-hidden />
                {product.inStock ? "Order on WhatsApp" : "Ask on WhatsApp"}
              </a>
            </div>

            <dl className="mt-7 thread-t lg:mt-8">
              <DetailRow label="Includes">{product.pieces}</DetailRow>
              <DetailRow label="Fabric">
                {product.fabric}, for {product.season}
              </DetailRow>
              <DetailRow label="Made">{product.stitchingType}</DetailRow>
              <DetailRow label="Delivery">
                {formatPkr(shipping.flatRatePkr)}, free from{" "}
                {formatPkr(shipping.freeShippingThresholdPkr)}
                <span className="block text-muted">{shipping.estimatedDays}</span>
              </DetailRow>
              {shipping.codEnabled && (
                <DetailRow label="Payment">Cash on delivery</DetailRow>
              )}
            </dl>

            {mysteryGift.enabled && (
              <p className="mt-5 flex items-center gap-3 text-[0.9375rem]">
                <Gift
                  className="size-5 shrink-0 text-orange-deep"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {mysteryGift.note}
              </p>
            )}
          </div>
        </div>

        <section
          id="item-measurements"
          className="gutter pb-14 lg:pt-14 lg:pb-20"
        >
          <ItemMeasurementsCard
            measurements={product.measurements}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
          />

          <Link href="/size-guide" className="text-link mt-5 inline-block text-[0.9375rem]">
            Size guide
          </Link>
        </section>
      </div>

      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="heading gutter pb-6 lg:pt-10 lg:pb-10"
          >
            You may also like
          </h2>
          <ProductGrid products={relatedProducts} layout="row" headingAs="h3" />
        </section>
      )}

      {/* The buying bar: always under the thumb, and gone once the footer takes over. */}
      <div className="buy-dock sticky bottom-0 z-30 flex gap-2 bg-white px-4 pt-3.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-6 lg:hidden">
        <div className="seam-x absolute inset-x-0 top-0 text-orange" aria-hidden />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={product.inStock ? "Order on WhatsApp" : "Ask on WhatsApp"}
          className="btn btn-outline min-h-13 px-4"
        >
          <MessageCircle className="size-5" aria-hidden />
          WhatsApp
        </a>
        {product.inStock ? (
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedSize, 1)}
            className="btn btn-primary min-h-13 flex-1 flex-col gap-0 px-4 py-1.5"
          >
            Add to bag
            <span className="text-[0.8125rem] font-medium tabular-nums">
              Size {selectedSize}, {formatPkr(product.pricePkr)}
            </span>
          </button>
        ) : (
          <Link href="/customize" className="btn btn-primary min-h-13 flex-1 px-4">
            Customize
          </Link>
        )}
      </div>
    </div>
  );
}
