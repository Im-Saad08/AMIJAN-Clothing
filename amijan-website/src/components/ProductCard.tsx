"use client";

import React from "react";
import Link from "next/link";
import { Heart, Eye, ShoppingBag, MessageCircle } from "lucide-react";
import { Product, formatPkr, buildWhatsAppUrl } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, addToCart, setQuickViewProduct } =
    useStore();
  const wishlisted = isWishlisted(product.id);
  const defaultSize = product.availableSizes[0] || "Standard";

  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    product.inStock
      ? `Assalam-o-Alaikum AMIJAN! I would like to order:\n• Outfit: ${product.name}\n• Size: ${defaultSize}\n• Listed Price: ${formatPkr(product.pricePkr)}`
      : `Assalam-o-Alaikum AMIJAN! I saw "${product.name}" (marked Sold Out) and would like to inquire about custom-stitching a similar outfit.`
  );

  return (
    <article className="group bg-white rounded-2xl border border-[#EAE1D7] overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Clean Image Container — Girl wearing the outfit first */}
      <div className="relative aspect-[3/4] bg-[#F7F2EB] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover object-top transition-transform duration-500 ${
              product.inStock ? "group-hover:scale-[1.03]" : "opacity-80 grayscale-[15%]"
            }`}
          />
        </Link>

        {/* Minimal Status Badge */}
        {!product.inStock && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#F7DCE0] text-[#9E3B44] border border-[#EB6B73]/30 shadow-2xs">
            Sold Out
          </span>
        )}

        {/* Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`p-2 rounded-full backdrop-blur-xs border transition-colors ${
              wishlisted
                ? "bg-[#EB6B73] text-white border-[#EB6B73]"
                : "bg-white/90 text-[#4D424E] border-[#EAE1D7] hover:text-[#EB6B73]"
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="p-2 rounded-full bg-white/90 backdrop-blur-xs text-[#4D424E] border border-[#EAE1D7] hover:text-[#8A6AA4] transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calm, Scannable Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 text-xs text-[#665B68]">
            <span className="capitalize truncate">
              {product.occasion} · {product.fabric}
            </span>
            <span className="font-medium text-[#6E508A] shrink-0">
              Size {product.availableSizes.join("/")}
              {product.isPlaceholderSize ? "*" : ""}
            </span>
          </div>

          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-serif-brand text-lg font-semibold text-[#2F2730] group-hover:text-[#8A6AA4] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="text-base font-semibold text-[#2F2730]">
              {formatPkr(product.pricePkr)}
            </span>
            {product.isPlaceholderPrice && (
              <span className="text-[11px] text-[#7D5E18]">
                (Draft)
              </span>
            )}
          </div>
        </div>

        {/* Single Clear Primary Action + Subtle WhatsApp Icon */}
        {product.inStock ? (
          <div className="flex items-center gap-2 pt-2 border-t border-[#F0EAE2]">
            <button
              type="button"
              onClick={() => addToCart(product.id, defaultSize, 1)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#8A6AA4] text-white hover:bg-[#775890] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              title="Order on WhatsApp"
              className="p-2.5 rounded-xl bg-[#E3F2EC] text-[#2F5E44] hover:bg-[#d2ebdf] transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <div className="pt-2 border-t border-[#F0EAE2]">
            <Link
              href="/customize"
              className="w-full inline-flex items-center justify-center px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#FCE8DD] text-[#8A4D2A] hover:bg-[#fadbc9] transition-colors"
            >
              Request Custom Stitch
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
