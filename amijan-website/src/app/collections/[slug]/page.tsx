import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { COLLECTIONS } from "@/data/site-config";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();

  const items = PRODUCTS.filter(
    (p) => p.occasion === slug || p.season === slug || p.craft === slug
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div>
        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6AA4] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Collections</span>
        </Link>

        <div className="relative isolate overflow-hidden rounded-2xl p-7 sm:p-10 border border-[#EAE1D7]">
          <div aria-hidden className={`absolute inset-0 -z-10 opacity-60 ${collection.accentBg}`} />
          <h1 className="font-serif-brand text-3xl sm:text-5xl font-semibold text-[#2F2730]">
            {collection.name}
          </h1>
          <p className="text-sm sm:text-base text-[#4D424E] mt-2 max-w-2xl">
            {collection.description}
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#EAE1D7] px-6 space-y-4">
          <p className="font-serif-brand text-2xl text-[#2F2730]">
            {collection.name} Stock Coming Soon
          </p>
          <p className="text-sm text-[#665B68] max-w-md mx-auto">
            We are preparing new home-stitched pieces for this collection. In the meantime, you can request a custom outfit tailored to your preference!
          </p>
          <Link
            href="/customize"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request Custom Stitch</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
