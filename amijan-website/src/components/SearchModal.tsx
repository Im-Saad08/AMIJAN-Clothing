"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPkr } from "@/data/products";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.colorDetails.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.availableSizes.some((s) => s.includes(q))
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      <div
        className="fixed inset-0 bg-[#2F2730]/35 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FDFBF7] rounded-2xl border border-[#EAE1D7] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-[#EAE1D7]">
          <Search className="w-5 h-5 text-[#8A6AA4]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by dress name, colour, or size (e.g. 30, 32, mustard, mint)..."
            className="flex-1 bg-transparent text-sm text-[#2F2730] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-[#F7F2EB] text-[#4D424E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          <p className="text-xs font-medium text-[#665B68] px-1">
            {q ? `${results.length} matching outfit(s)` : "Suggested Khaddar Outfits"}
          </p>

          {results.length === 0 ? (
            <p className="text-sm text-[#665B68] py-8 text-center">
              No outfits matched “{query}”. Try searching for Khaddar, mint, mustard, or size 30.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#EAE1D7] hover:border-[#8A6AA4] transition-colors"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-14 h-18 object-cover object-top rounded-lg bg-[#F7F2EB] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif-brand text-base font-semibold text-[#2F2730] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#665B68]">
                      Size {product.availableSizes.join(", ")} · {product.fabric}
                    </p>
                    <p className="text-xs font-semibold text-[#8A6AA4] mt-0.5">
                      {formatPkr(product.pricePkr)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
