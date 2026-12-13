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
    <article className="group bg-white rounded-2xl border border-[#EAE1D7] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Image Container — Girl wearing the outfit first */}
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

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {!product.inStock ? (
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F7DCE0] text-[#9E3B44] border border-[#EB6B73]/30 shadow-2xs">
              Sold Out
            </span>
          ) : (
            product.badge && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FDFBF7]/95 text-[#8A6AA4] border border-[#EAE1D7] shadow-2xs">
                {product.badge}
              </span>
            )
          )}
        </div>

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

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#665B68] mb-1">
            <span className="capitalize">
              {product.occasion} · {product.season} · {product.fabric}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#EFEAF6] text-[#6E508A] font-medium shrink-0">
              Size {product.availableSizes.join("/")}
              {product.isPlaceholderSize ? "*" : ""}
            </span>
          </div>

          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif-brand text-lg font-semibold text-[#2F2730] group-hover:text-[#8A6AA4] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#665B68] mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        <div className="pt-2 border-t border-dashed border-[#EAE1D7] space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-semibold text-[#2F2730]">
              {formatPkr(product.pricePkr)}
            </span>
            {product.isPlaceholderPrice && (
              <span className="text-[10px] text-[#8A6AA4] bg-[#EFEAF6]/70 px-2 py-0.5 rounded-full">
                Draft price
              </span>
            )}
          </div>

          {product.inStock ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => addToCart(product.id, defaultSize, 1)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#EFEAF6] text-[#5F4578] hover:bg-[#e3daf0] transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#E3F2EC] text-[#2F5E44] hover:bg-[#d2ebdf] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          ) : (
            <Link
              href="/customize"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#FCE8DD] text-[#8A4D2A] hover:bg-[#fadbc9] transition-colors"
            >
              <span>Sold Out · Request Custom Stitch</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
