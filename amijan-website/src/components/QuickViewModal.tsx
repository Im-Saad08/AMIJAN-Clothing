"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { ItemMeasurementsCard } from "@/components/ItemMeasurementsCard";
import { Overlay } from "@/components/Overlay";
import { SizePicker } from "@/components/SizePicker";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  // Keeps the last outfit on screen while the panel fades out.
  const [product, setProduct] = useState(quickViewProduct);
  const [selectedSize, setSelectedSize] = useState("");

  if (quickViewProduct && quickViewProduct !== product) {
    setProduct(quickViewProduct);
    setSelectedSize(quickViewProduct.availableSizes[0] || "Standard");
  }

  const close = () => setQuickViewProduct(null);

  const whatsappUrl =
    product &&
    buildWhatsAppUrl(
      SITE_CONFIG.whatsappNumber,
      product.inStock
        ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(product.pricePkr)}`
        : `Assalam-o-Alaikum AMIJAN! I saw "${product.name}" (Sold Out) and would like to inquire about custom-stitching it.`
    );

  return (
    <Overlay
      open={quickViewProduct !== null}
      onClose={close}
      label={product ? `Quick view of ${product.name}` : "Quick view"}
      placement="center"
    >
      {product && whatsappUrl && (
        <div className="relative grid md:grid-cols-2">
          <button
            type="button"
            onClick={close}
            aria-label="Close quick view"
            className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-plum-100"
          >
            <X className="size-5" aria-hidden />
          </button>

          <div className="relative aspect-[3/4] bg-plum-100 md:aspect-auto md:min-h-[34rem]">
            <Image
              src={product.images[0]}
              alt={product.colorDetails}
              fill
              sizes="(min-width: 768px) 28rem, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-5 p-5 md:p-8">
            <div className="md:pr-10">
              <h2 className="font-display text-2xl leading-tight text-plum-800 lg:text-3xl">
                {product.name}
              </h2>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-lg font-semibold tabular-nums">
                {formatPkr(product.pricePkr)}
                {!product.inStock && <span className="text-base text-berry">Sold out</span>}
                {product.isPlaceholderPrice && (
                  <span className="text-sm font-normal text-muted">Draft price</span>
                )}
              </p>
            </div>

            <p className="text-[0.9375rem] leading-relaxed">{product.description}</p>

            <div className="space-y-3">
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

            <div className="mt-auto space-y-2.5">
              {product.inStock ? (
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, selectedSize, 1);
                    close();
                  }}
                  className="btn btn-primary w-full"
                >
                  <ShoppingBag className="size-[1.125rem]" aria-hidden />
                  Add to bag
                </button>
              ) : (
                <Link href="/customize" onClick={close} className="btn btn-primary w-full">
                  Request a custom stitch
                </Link>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full"
              >
                <MessageCircle className="size-[1.125rem]" aria-hidden />
                {product.inStock ? "Order on WhatsApp" : "Ask on WhatsApp"}
              </a>
              <p className="pt-2 text-center text-[0.9375rem]">
                <Link href={`/products/${product.slug}`} onClick={close} className="text-link">
                  See all photos and details
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </Overlay>
  );
}
