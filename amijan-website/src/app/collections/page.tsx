import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { COLLECTIONS } from "@/data/site-config";
import { PRODUCTS, type Product } from "@/data/products";

function countMatching(slug: string, products: Product[]): number {
  return products.filter(
    (p) => p.occasion === slug || p.season === slug || p.craft === slug
  ).length;
}

export default function CollectionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          AMIJAN Categories
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Available Collections
        </h1>
        <p className="text-sm text-[#665B68]">
          Casual & Formal · Summer & Winter · Hand-Embroidered & Printed (Home-Stitched) — exclusively for little girls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLLECTIONS.map((col) => {
          const count = countMatching(col.slug, PRODUCTS);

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
                  className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                    count === 0
                      ? "opacity-55 grayscale-[35%] scale-[1.01]"
                      : "group-hover:scale-105"
                  }`}
                />
                {count === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#FDFBF7]/35 backdrop-blur-[1px]">
                    <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/95 text-[#6E508A] border border-[#D6C8E4] shadow-xs">
                      Coming Soon · Custom Orders Open
                    </span>
                  </div>
                )}
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-[#2F2730] border border-[#EAE1D7]">
                  {count > 0 ? `${count} ${count === 1 ? "Outfit" : "Outfits"}` : "Coming Soon"}
                </span>
              </div>

              <div className="relative isolate p-6 flex-1 flex flex-col justify-between">
                <div aria-hidden className={`absolute inset-0 -z-10 opacity-40 ${col.accentBg}`} />
                <div>
                  <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730] group-hover:text-[#8A6AA4] transition-colors">
                    {col.name}
                  </h2>
                  <p className="text-sm text-[#665B68] mt-1.5 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6AA4]">
                  <span>Explore {col.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Custom Stitching Banner */}
      <div className="rounded-3xl bg-[#EFEAF6]/70 border border-[#EAE1D7] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6AA4]">
            <Sparkles className="w-4 h-4 text-[#EB6B73]" />
            <span>Made to Order</span>
          </div>
          <h2 className="font-serif-brand text-3xl font-semibold text-[#2F2730]">
            Want a Custom Size, Colour, or Design?
          </h2>
          <p className="text-sm text-[#4D424E]">
            Request a custom home-stitched outfit for Casual or Formal wear in Summer or Winter fabrics, and attach your reference inspiration photos.
          </p>
        </div>

        <Link
          href="/customize"
          className="px-7 py-3.5 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors shrink-0"
        >
          Customize an Outfit
        </Link>
      </div>
    </div>
  );
}
