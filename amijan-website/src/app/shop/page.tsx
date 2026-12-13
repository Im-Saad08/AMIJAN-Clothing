"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ALL_STANDARD_SIZES } from "@/data/site-config";
import { ProductCard } from "@/components/ProductCard";

export default function ShopPage() {
  const [occasion, setOccasion] = useState<"all" | "casual" | "formal">("all");
  const [season, setSeason] = useState<"all" | "winter" | "summer">("all");
  const [craft, setCraft] = useState<"all" | "printed" | "hand-embroidered">("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (occasion !== "all") {
      list = list.filter((p) => p.occasion === occasion);
    }
    if (season !== "all") {
      list = list.filter((p) => p.season === season);
    }
    if (craft !== "all") {
      list = list.filter((p) => p.craft === craft);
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
  }, [occasion, season, craft, selectedSize, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          AMIJAN Little Girls’ Boutique
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Shop All Outfits
        </h1>
        <p className="text-sm text-[#665B68]">
          Filter by Casual or Formal, Summer or Winter, Hand-Embroidered or Printed (Home-Stitched), and Size.
        </p>
      </div>

      {/* Multi-tier Filters */}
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
            <option value="all">All Sizes (18–34)</option>
            {ALL_STANDARD_SIZES.map((sz) => (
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

        {/* Tiered Filter Pills */}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
          {/* Occasion */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-[#665B68] mr-1">Occasion:</span>
            {(["all", "casual", "formal"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setOccasion(opt)}
                className={`px-3 py-1 rounded-full font-medium capitalize transition-colors ${
                  occasion === opt
                    ? "bg-[#8A6AA4] text-white"
                    : "bg-[#F7F2EB] text-[#4D424E] hover:bg-[#EFEAF6]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Season */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-[#665B68] mr-1">Season:</span>
            {(["all", "winter", "summer"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSeason(opt)}
                className={`px-3 py-1 rounded-full font-medium capitalize transition-colors ${
                  season === opt
                    ? "bg-[#8A6AA4] text-white"
                    : "bg-[#F7F2EB] text-[#4D424E] hover:bg-[#EFEAF6]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Craft */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-[#665B68] mr-1">Style:</span>
            {(
              [
                { id: "all", label: "All" },
                { id: "printed", label: "Printed (Home-Stitched)" },
                { id: "hand-embroidered", label: "Hand-Embroidered" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCraft(opt.id)}
                className={`px-3 py-1 rounded-full font-medium transition-colors ${
                  craft === opt.id
                    ? "bg-[#8A6AA4] text-white"
                    : "bg-[#F7F2EB] text-[#4D424E] hover:bg-[#EFEAF6]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#EAE1D7] px-6 space-y-4">
          <p className="font-serif-brand text-2xl text-[#2F2730]">
            No ready-stock outfits in this combination yet
          </p>
          <p className="text-sm text-[#665B68] max-w-md mx-auto">
            New Summer & Hand-Embroidered pieces are added regularly—or you can request a custom-stitched outfit in this style today!
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setOccasion("all");
                setSeason("all");
                setCraft("all");
                setSelectedSize("all");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-full bg-[#EFEAF6] text-[#5F4578] text-xs font-semibold"
            >
              Show All Outfits
            </button>
            <Link
              href="/customize"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#8A6AA4] text-white text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Request Custom Stitch</span>
            </Link>
          </div>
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
