"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ShoppingBag, MessageCircle, Gift, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPkr, buildWhatsAppUrl } from "@/data/products";
import { ALL_STANDARD_SIZES, SITE_CONFIG } from "@/data/site-config";
import { ItemMeasurementsCard } from "@/components/ItemMeasurementsCard";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.availableSizes[0] || "Standard");
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    quickViewProduct.inStock
      ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${quickViewProduct.name}\n• Size: ${selectedSize}\n• Listed Price: ${formatPkr(quickViewProduct.pricePkr)}`
      : `Assalam-o-Alaikum AMIJAN! I saw "${quickViewProduct.name}" (Sold Out) and would like to inquire about custom-stitching it.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2F2730]/40 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FDFBF7] rounded-2xl border border-[#EAE1D7] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 border border-[#EAE1D7] text-[#4D424E] hover:text-[#2F2730]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#F7F2EB] aspect-[3/4] md:aspect-auto md:h-full overflow-hidden relative">
          <img
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover object-top"
          />
          {!quickViewProduct.inStock && (
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#F7DCE0] text-[#9E3B44]">
              Sold Out
            </span>
          )}
        </div>

        <div className="p-6 overflow-y-auto flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#EFEAF6] text-[#6E508A] capitalize">
              {quickViewProduct.occasion} · {quickViewProduct.season} · {quickViewProduct.fabric}
            </span>

            <h2 className="font-serif-brand text-2xl sm:text-3xl font-semibold text-[#2F2730]">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold text-[#2F2730]">
                {formatPkr(quickViewProduct.pricePkr)}
              </span>
              {quickViewProduct.isPlaceholderPrice && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#FDF3D7] text-[#7D5E18]">
                  Editable draft price
                </span>
              )}
            </div>

            <p className="text-sm text-[#4D424E] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Size Selection (with crossed-out unavailable sizes) */}
            <div className="pt-1 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#2F2730]">
                  Available Size{quickViewProduct.isPlaceholderSize ? " (Draft)" : ""}
                </span>
                <Link
                  href="/size-guide"
                  onClick={() => setQuickViewProduct(null)}
                  className="text-[#8A6AA4] underline"
                >
                  Full Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_STANDARD_SIZES.map((sz) => {
                  const isAvailable =
                    quickViewProduct.inStock &&
                    quickViewProduct.availableSizes.includes(sz);
                  const isSelected = isAvailable && selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => isAvailable && setSelectedSize(sz)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        isSelected
                          ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                          : isAvailable
                          ? "bg-white text-[#2F2730] border-[#8A6AA4]/50 hover:border-[#8A6AA4]"
                          : "bg-[#F7F2EB]/60 text-[#8B7E8D] border-[#EAE1D7] line-through opacity-60 cursor-not-allowed"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              <ItemMeasurementsCard
                productName={quickViewProduct.name}
                measurements={quickViewProduct.measurements}
                selectedSize={selectedSize}
                compact
              />
            </div>

            {SITE_CONFIG.mysteryGift.enabled && (
              <div className="p-3 rounded-xl bg-[#FCE8DD]/60 border border-[#EAE1D7] flex items-center gap-2.5 text-xs text-[#4D424E]">
                <Gift className="w-4 h-4 text-[#EB6B73] shrink-0" />
                <span>{SITE_CONFIG.mysteryGift.shortBadge}</span>
              </div>
            )}
          </div>

          <div className="space-y-2.5 pt-3 border-t border-dashed border-[#EAE1D7]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {quickViewProduct.inStock ? (
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, selectedSize, 1);
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#8A6AA4] text-white text-sm font-medium hover:bg-[#775890] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              ) : (
                <Link
                  href="/customize"
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FCE8DD] text-[#8A4D2A] text-sm font-medium hover:bg-[#fadbc9] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Custom Stitch</span>
                </Link>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#6BB36B] text-white text-sm font-medium hover:bg-[#599d59] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <Link
              href={`/products/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#8A6AA4] hover:underline"
            >
              <span>View All Photos & Exact Measurements</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
