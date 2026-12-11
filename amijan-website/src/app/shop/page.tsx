"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PRODUCTS, type CollectionSlug } from "@/data/products";
import { COLLECTIONS } from "@/data/site-config";
import { ProductCard } from "@/components/ProductCard";

export default function ShopPage() {
  const [selectedCollection, setSelectedCollection] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => p.availableSizes.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCollection !== "all") {
      list = list.filter((p) =>
        p.collections.includes(selectedCollection as CollectionSlug)
      );
    }

    if (selectedSize !== "all") {
      list = list.filter((p) => p.availableSizes.includes(selectedSize));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.colorDetails.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePkr - b.pricePkr);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePkr - a.pricePkr);
    }

    return list;
  }, [selectedCollection, selectedSize, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          AMIJAN Boutique Catalogue
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Shop All Outfits
        </h1>
        <p className="text-sm text-[#665B68]">
          Handmade, home-stitched Khaddar outfits for little girls. Prices marked as draft are editable placeholders.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-[#EAE1D7] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#665B68] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dress name or colour..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
            />
          </div>

          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            aria-label="Filter by size"
            className="px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] text-[#2F2730] focus:outline-none focus:border-[#8A6AA4]"
          >
            <option value="all">All Sizes (20–34)</option>
            {allSizes.map((sz) => (
              <option key={sz} value={sz}>
                Size {sz}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "default" | "price-asc" | "price-desc")
            }
            aria-label="Sort outfits"
            className="px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] text-[#2F2730] focus:outline-none focus:border-[#8A6AA4]"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High (PKR)</option>
            <option value="price-desc">Price: High to Low (PKR)</option>
          </select>
        </div>

        {/* Collection Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedCollection("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedCollection === "all"
                ? "bg-[#8A6AA4] text-white"
                : "bg-[#F7F2EB] text-[#4D424E] hover:bg-[#EFEAF6]"
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => setSelectedCollection(col.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCollection === col.slug
                  ? "bg-[#8A6AA4] text-white"
                  : "bg-[#F7F2EB] text-[#4D424E] hover:bg-[#EFEAF6]"
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#EAE1D7]">
          <p className="font-serif-brand text-2xl text-[#2F2730]">
            No matching outfits found
          </p>
          <p className="text-sm text-[#665B68] mt-1">
            Try clearing your filters to view all available Khaddar outfits.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCollection("all");
              setSelectedSize("all");
              setSearchQuery("");
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#8A6AA4] text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
