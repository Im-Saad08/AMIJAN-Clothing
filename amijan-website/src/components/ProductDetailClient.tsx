"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Gift, Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { type Product, buildWhatsAppUrl, formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/context/StoreContext";
import { DetailRow } from "@/components/DetailRow";
import { ItemMeasurementsCard } from "@/components/ItemMeasurementsCard";
import { ProductGrid } from "@/components/ProductGrid";
import { SizeGuideTable } from "@/components/SizeGuideTable";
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
  const actionsRef = useRef<HTMLDivElement>(null);
  const [actionsVisible, setActionsVisible] = useState(true);

  const wishlisted = isWishlisted(product.id);
  const { shipping, mysteryGift, whatsappNumber } = SITE_CONFIG;

  // Small screens get a buying bar whenever the main buttons are scrolled away.
  useEffect(() => {
    const actions = actionsRef.current;
    if (!actions) return;
    const observer = new IntersectionObserver(([entry]) =>
      setActionsVisible(entry.isIntersecting)
    );
    observer.observe(actions);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    product.inStock
      ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(product.pricePkr)}\n• Fabric: ${product.fabric}`
      : `Assalam-o-Alaikum AMIJAN! I saw "${product.name}" (marked Sold Out) and would like to inquire about custom-stitching a similar outfit.`
  );

  const threePhotos = product.images.length > 2;

  return (
    <div>
      <div className="lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(22rem,1fr)] lg:grid-rows-[auto_1fr]">
        {/* Swipeable on phones, side by side from tablets up. This outfit's photos only. */}
        <div
          role="region"
          aria-label={`Photos of ${product.name}`}
          tabIndex={0}
          className={`flex snap-x snap-mandatory gap-0.5 overflow-x-auto [scrollbar-width:none] sm:gap-1 md:grid md:overflow-visible ${
            threePhotos ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-2"
          }`}
        >
          {product.images.map((src, index) => (
            <div
              key={src}
              className={`relative aspect-[3/4] shrink-0 snap-start bg-plum-100 md:w-auto ${
                product.images.length > 1 ? "w-[88%]" : "w-full"
              } ${threePhotos && index === 0 ? "md:row-span-2" : ""}`}
            >
              <Image
                src={src}
                alt={`${product.name}, ${(product.imageLabels[index] ?? `view ${index + 1}`).toLowerCase()}`}
                fill
                sizes={
                  threePhotos && index === 0
                    ? "(min-width: 1024px) 41vw, (min-width: 768px) 67vw, 88vw"
                    : "(min-width: 1024px) 31vw, (min-width: 768px) 50vw, 88vw"
                }
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="gutter pt-6 pb-12 lg:row-span-2 lg:px-10 lg:pt-10">
          <div className="lg:sticky lg:top-24">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex gap-2">
                <li>
                  <Link href="/shop" className="underline-offset-4 hover:underline">
                    Shop
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/collections/${product.occasion}`}
                    className="capitalize underline-offset-4 hover:underline"
                  >
                    {product.occasion}
                  </Link>
                </li>
              </ol>
            </nav>

            <h1 className="mt-3 font-display text-3xl leading-[1.12] text-plum-800 lg:text-[2.5rem]">
              {product.name}
            </h1>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 text-xl font-semibold tabular-nums">
              {formatPkr(product.pricePkr)}
              {!product.inStock && <span className="text-base text-berry">Sold out</span>}
              {product.isPlaceholderPrice && (
                <span className="text-sm font-normal text-muted">Draft price</span>
              )}
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-semibold">
                  Size
                  {product.isPlaceholderSize && (
                    <span className="font-normal text-muted"> (confirm with store)</span>
                  )}
                </h2>
                <a href="#item-measurements" className="text-link text-sm">
                  All measurements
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

            <div ref={actionsRef} className="mt-7 space-y-2.5">
              {product.inStock && product.quantityInStock === 1 && (
                <p className="text-sm font-semibold text-plum-700">One piece ready to send</p>
              )}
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
                    Request a custom stitch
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
              {whatsappNumber === "123456789" && (
                <p className="text-sm text-muted">
                  WhatsApp uses a placeholder number until launch.
                </p>
              )}
              {product.inStock && (
                <p className="pt-1 text-sm">
                  Need another size?{" "}
                  <Link href="/customize" className="text-link">
                    Request custom stitching
                  </Link>
                </p>
              )}
            </div>

            <p className="mt-8 max-w-[60ch] leading-relaxed">{product.description}</p>

            <dl className="mt-6 border-t border-line">
              <DetailRow label="Includes">{product.pieces}</DetailRow>
              <DetailRow label="Fabric">
                {product.fabric}, for {product.season}
              </DetailRow>
              <DetailRow label="Making">
                {product.stitchingType},{" "}
                {product.craft === "hand-embroidered" ? "hand-embroidered" : "printed"}
              </DetailRow>
              <DetailRow label="Colour">{product.colorDetails}</DetailRow>
              <DetailRow label="Delivery">
                {formatPkr(shipping.flatRatePkr)}, free from{" "}
                {formatPkr(shipping.freeShippingThresholdPkr)}. {shipping.estimatedDays}.{" "}
                <Link href="/policies/shipping" className="text-link whitespace-nowrap">
                  Delivery policy
                </Link>
              </DetailRow>
              {shipping.codEnabled && (
                <DetailRow label="Payment">
                  Cash on delivery. Orders are confirmed on WhatsApp.
                </DetailRow>
              )}
            </dl>

            {mysteryGift.enabled && (
              <p className="mt-5 flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                <Gift
                  className="mt-0.5 size-5 shrink-0 text-plum-600"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {mysteryGift.shortBadge}
              </p>
            )}
          </div>
        </div>

        <section
          id="item-measurements"
          className="gutter scroll-mt-20 pb-16 lg:pt-14 lg:pb-20"
        >
          <ItemMeasurementsCard
            measurements={product.measurements}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
          />

          <details className="group mt-6">
            <summary className="flex min-h-11 w-fit list-none items-center gap-2 font-semibold text-plum-700 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              Compare with the full size chart
              <ChevronDown
                className="size-5 transition-[rotate] duration-200 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="pt-4">
              <SizeGuideTable />
            </div>
          </details>
          <Link href="/size-guide" className="text-link mt-2 inline-block text-[0.9375rem]">
            How to measure your child
          </Link>
        </section>
      </div>

      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="gutter pb-6 font-display text-3xl text-plum-800 lg:text-4xl"
          >
            You may also like
          </h2>
          <ProductGrid products={relatedProducts} layout="row" headingAs="h3" />
        </section>
      )}

      <div
        inert={actionsVisible}
        className={`sticky bottom-0 z-30 flex items-center gap-2.5 border-t border-line bg-white px-4 py-2.5 transition-[translate,visibility] duration-300 ease-soft lg:hidden ${
          actionsVisible ? "invisible translate-y-full" : ""
        }`}
      >
        <p className="min-w-0 flex-1 text-sm leading-tight tabular-nums">
          <span className="block font-semibold">{formatPkr(product.pricePkr)}</span>
          <span className="text-muted">
            {product.inStock ? `Size ${selectedSize}` : "Sold out"}
          </span>
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={product.inStock ? "Order on WhatsApp" : "Ask on WhatsApp"}
          className="btn btn-outline w-12 px-0"
        >
          <MessageCircle className="size-5" aria-hidden />
        </a>
        {product.inStock ? (
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedSize, 1)}
            className="btn btn-primary"
          >
            Add to bag
          </button>
        ) : (
          <Link href="/customize" className="btn btn-primary">
            Custom stitch
          </Link>
        )}
      </div>
    </div>
  );
}
