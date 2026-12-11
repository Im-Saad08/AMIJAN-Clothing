import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/site-config";
import { PRODUCTS, type CollectionSlug } from "@/data/products";

export default function CollectionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          AMIJAN Categories
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Available Collections
        </h1>
        <p className="text-sm text-[#665B68]">
          Showing only collections backed by our current home-stitched Khaddar stock.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLLECTIONS.map((col) => {
          const count = PRODUCTS.filter((p) =>
            p.collections.includes(col.slug as CollectionSlug)
          ).length;

          return (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group rounded-2xl overflow-hidden bg-white border border-[#EAE1D7] hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#F7F2EB] overflow-hidden relative">
                <img
                  src={col.coverImage}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-[#2F2730] border border-[#EAE1D7]">
                  {count} {count === 1 ? "Outfit" : "Outfits"}
                </span>
              </div>

              <div className={`p-6 flex-1 flex flex-col justify-between ${col.accentBg}/40`}>
                <div>
                  <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730] group-hover:text-[#8A6AA4] transition-colors">
                    {col.name}
                  </h2>
                  <p className="text-sm text-[#665B68] mt-1.5 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6AA4]">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
