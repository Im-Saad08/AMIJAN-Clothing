import React from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function NewArrivalsPage() {
  const newArrivals = PRODUCTS.filter((p) => p.collections.includes("new-arrivals"));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#EB6B73] font-semibold">
          Freshly Home-Stitched
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          New Arrivals
        </h1>
        <p className="text-sm text-[#665B68]">
          Our newest Khaddar outfits for little girls, crafted with thoughtful comfort and detail.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {newArrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
