"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  MessageCircle,
  Gift,
  Ruler,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Product, formatPkr, buildWhatsAppUrl } from "@/data/products";
import { ALL_STANDARD_SIZES, SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { SizeGuideTable } from "@/components/SizeGuideTable";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  // Ordered: Model image(s) -> Carpet/Hanger image(s) -> Size Chart reference
  const galleryImages = [...product.images, "/images/size chart.jpeg"];

  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  // Default to the carpet/flat-lay view if available or model view with instant thumbnail switching
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const [selectedSize, setSelectedSize] = useState(
    product.availableSizes[0] || "Standard"
  );
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    product.inStock
      ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(product.pricePkr)}\n• Fabric: ${product.fabric}`
      : `Assalam-o-Alaikum AMIJAN! I saw "${product.name}" (marked Sold Out) and would like to inquire about custom-stitching a similar outfit.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 md:pb-12 space-y-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#665B68]">
        <Link href="/shop" className="inline-flex items-center gap-1 hover:text-[#8A6AA4]">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </Link>
        <span>/</span>
        <span className="capitalize">{product.occasion}</span>
        <span>/</span>
        <span className="text-[#2F2730] font-medium truncate">{product.name}</span>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery: Model + Carpet/Hanger + Size Chart */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F7F2EB] border border-[#EAE1D7]">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-contain sm:object-cover object-top bg-white"
            />
            {!product.inStock && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F7DCE0] text-[#9E3B44] border border-[#EB6B73]/30">
                Sold Out
              </span>
            )}
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1">
            {galleryImages.map((img, idx) => {
              const isSizeChart = img.includes("size chart");
              const label = isSizeChart
                ? "Size Chart"
                : idx === 0
                ? "Model View"
                : "Carpet View";
              return (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative w-22 h-26 rounded-xl overflow-hidden border-2 shrink-0 bg-white transition-all ${
                    activeImage === img
                      ? "border-[#8A6AA4] shadow-xs"
                      : "border-[#EAE1D7] opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} - ${label}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-[#2F2730]/75 text-white text-[9px] text-center py-0.5">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#EFEAF6] text-[#6E508A] capitalize">
                {product.occasion} · {product.season}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#E3F2EC] text-[#2F5E44] capitalize">
                {product.craft === "hand-embroidered"
                  ? "Hand-Embroidered"
                  : "Printed (Home-Stitched)"}
              </span>
            </div>

            <h1 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#2F2730]">
              {product.name}
            </h1>

            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold text-[#2F2730]">
                {formatPkr(product.pricePkr)}
              </span>
              {product.isPlaceholderPrice && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#FDF3D7] text-[#7D5E18]">
                  Editable draft price
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#4D424E] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications */}
          <div className="rounded-2xl bg-white border border-[#EAE1D7] p-4 space-y-2.5 text-sm">
            <div className="flex justify-between gap-4 py-1 border-b border-dashed border-[#EAE1D7]">
              <span className="text-[#665B68]">Includes</span>
              <span className="font-medium text-[#2F2730] text-right">{product.pieces}</span>
            </div>
            <div className="flex justify-between gap-4 py-1 border-b border-dashed border-[#EAE1D7]">
              <span className="text-[#665B68]">Fabric & Craft</span>
              <span className="font-medium text-[#2F2730] text-right">
                {product.fabric} · {product.stitchingType}
              </span>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <span className="text-[#665B68]">Colour & Detail</span>
              <span className="font-medium text-[#2F2730] text-right">{product.colorDetails}</span>
            </div>
          </div>

          {/* Size Selector with crossed-out unavailable sizes (per client 15_audio.ogg) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2F2730]">
                Ready Stock Size{product.isPlaceholderSize ? " (Confirm with store)" : ""}
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6AA4] hover:underline"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>{showSizeGuide ? "Hide Size Guide" : "View Size Guide"}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALL_STANDARD_SIZES.map((sz) => {
                const isAvailable = product.inStock && product.availableSizes.includes(sz);
                const isSelected = isAvailable && selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => isAvailable && setSelectedSize(sz)}
                    title={isAvailable ? `Size ${sz} available` : `Size ${sz} not in ready stock`}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      isSelected
                        ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                        : isAvailable
                        ? "bg-white text-[#2F2730] border-[#8A6AA4]/50 hover:border-[#8A6AA4]"
                        : "bg-[#F7F2EB]/60 text-[#9B8F9D] border-[#EAE1D7] line-through opacity-55 cursor-not-allowed"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            <Link
              href="/customize"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6AA4] hover:underline pt-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#EB6B73]" />
              <span>Need a different size or custom design? Request Custom Stitching →</span>
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
              {product.inStock ? (
                <button
                  type="button"
                  onClick={() => addToCart(product.id, selectedSize, 1)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Shopping Bag</span>
                </button>
              ) : (
                <Link
                  href="/customize"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FCE8DD] text-[#8A4D2A] text-sm font-semibold hover:bg-[#fadbc9] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Sold Out · Request Custom Stitch</span>
                </Link>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#6BB36B] text-white text-sm font-semibold hover:bg-[#599d59] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{product.inStock ? "Order on WhatsApp" : "Inquire on WhatsApp"}</span>
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`p-3.5 rounded-full border transition-colors ${
                  wishlisted
                    ? "bg-[#EB6B73] text-white border-[#EB6B73]"
                    : "bg-white text-[#4D424E] border-[#EAE1D7] hover:border-[#EB6B73]"
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <p className="text-[11px] text-[#665B68]">
              WhatsApp placeholder number: <span className="font-medium">{SITE_CONFIG.whatsappNumber}</span> (editable in site config).
            </p>
          </div>

          {/* Mystery Gift Callout */}
          {SITE_CONFIG.mysteryGift.enabled && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#EFEAF6] to-[#FCE8DD] border border-[#EAE1D7] flex items-start gap-3">
              <Gift className="w-5 h-5 text-[#EB6B73] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#4D424E]">
                <p className="font-semibold text-[#2F2730]">
                  A Little Surprise with Every Order
                </p>
                <p className="mt-0.5">
                  Cute hair bands, hair pins, or sweet treats are tucked inside every parcel for your little girl at no extra charge.
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-[#2F5E44] bg-[#E3F2EC]/60 px-3.5 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Home-stitched in Pakistan exclusively for little girls.</span>
          </div>
        </div>
      </div>

      {/* Always-accessible Size Guide section */}
      <div className="pt-2 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Size Chart for This Outfit
          </h2>
          {!showSizeGuide && (
            <button
              type="button"
              onClick={() => setShowSizeGuide(true)}
              className="text-xs font-medium text-[#8A6AA4] underline"
            >
              Expand Full Chart
            </button>
          )}
        </div>
        <SizeGuideTable />
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-dashed border-[#D6C8E4]">
          <h2 className="font-serif-brand text-3xl font-semibold text-[#2F2730]">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#EAE1D7] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#2F2730] truncate">{product.name}</p>
          <p className="text-xs text-[#8A6AA4] font-semibold">
            {formatPkr(product.pricePkr)} · Size {selectedSize}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {product.inStock ? (
            <button
              type="button"
              onClick={() => addToCart(product.id, selectedSize, 1)}
              className="px-4 py-2 rounded-full bg-[#8A6AA4] text-white text-xs font-semibold"
            >
              Add to Bag
            </button>
          ) : (
            <Link
              href="/customize"
              className="px-4 py-2 rounded-full bg-[#FCE8DD] text-[#8A4D2A] text-xs font-semibold"
            >
              Custom Stitch
            </Link>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#6BB36B] text-white text-xs font-semibold"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
