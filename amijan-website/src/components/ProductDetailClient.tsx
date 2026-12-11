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
} from "lucide-react";
import { Product, formatPkr, buildWhatsAppUrl } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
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
  const galleryImages = [...product.images, "/images/size chart.jpeg"];

  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const [selectedSize, setSelectedSize] = useState(
    product.availableSizes[0] || "Standard"
  );
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(product.pricePkr)}\n• Fabric: ${product.fabric}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#665B68]">
        <Link href="/shop" className="inline-flex items-center gap-1 hover:text-[#8A6AA4]">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </Link>
        <span>/</span>
        <span className="text-[#2F2730] font-medium truncate">{product.name}</span>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F7F2EB] border border-[#EAE1D7]">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-contain sm:object-cover object-top bg-white"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1">
            {galleryImages.map((img, idx) => {
              const isSizeChart = img.includes("size chart");
              return (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 bg-white transition-all ${
                    activeImage === img
                      ? "border-[#8A6AA4] shadow-xs"
                      : "border-[#EAE1D7] opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={isSizeChart ? "Size Chart Reference" : `${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                  {isSizeChart && (
                    <span className="absolute bottom-0 inset-x-0 bg-[#2F2730]/75 text-white text-[9px] text-center py-0.5">
                      Size Chart
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#EFEAF6] text-[#6E508A]">
                {product.fabric}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#E3F2EC] text-[#2F5E44]">
                {product.stitchingType}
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
              <span className="text-[#665B68]">Fabric</span>
              <span className="font-medium text-[#2F2730] text-right">{product.fabric}</span>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <span className="text-[#665B68]">Colour & Detail</span>
              <span className="font-medium text-[#2F2730] text-right">{product.colorDetails}</span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2F2730]">
                Available Size{product.isPlaceholderSize ? " (Confirm with store)" : ""}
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
              {product.availableSizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                    selectedSize === sz
                      ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                      : "bg-white text-[#4D424E] border-[#EAE1D7] hover:border-[#8A6AA4]"
                  }`}
                >
                  Size {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(product.id, selectedSize, 1)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] disabled:opacity-50 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#6BB36B] text-white text-sm font-semibold hover:bg-[#599d59] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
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
                  Every Order Comes with a Mystery Gift
                </p>
                <p className="mt-0.5">
                  A thoughtful little surprise for your child is tucked inside every AMIJAN parcel at no extra charge.
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-[#2F5E44] bg-[#E3F2EC]/60 px-3.5 py-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Home-stitched in Pakistan with attention to comfort and neat seam finishes.</span>
          </div>
        </div>
      </div>

      {/* Expandable Size Guide */}
      {showSizeGuide && (
        <div className="pt-2">
          <SizeGuideTable />
        </div>
      )}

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
    </div>
  );
}
