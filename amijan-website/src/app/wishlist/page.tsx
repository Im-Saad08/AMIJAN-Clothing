"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#EB6B73] font-semibold">
          Saved Favourites
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Your Wishlist
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#EAE1D7] space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F7DCE0]/60 flex items-center justify-center text-[#EB6B73]">
            <Heart className="w-6 h-6" />
          </div>
          <p className="font-serif-brand text-2xl text-[#2F2730]">
            No outfits saved yet
          </p>
          <p className="text-sm text-[#665B68]">
            Tap the heart icon on any dress to save it here for later.
          </p>
          <Link
            href="/shop"
            className="inline-block px-6 py-2.5 rounded-full bg-[#8A6AA4] text-white text-sm font-medium hover:bg-[#775890] transition-colors"
          >
            Explore Outfits
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
