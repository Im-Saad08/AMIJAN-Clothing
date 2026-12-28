import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.description} Home-stitched ${product.fabric} for little girls.`,
  };
}

/** What a tap shows until the outfit itself arrives: its frame, in place. */
function OutfitFrame() {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1.9fr)_minmax(23rem,1fr)]" aria-hidden>
      <div className="h-[min(133vw,62svh)] bg-peach-soft md:aspect-[3/2] md:h-auto" />
      <div className="gutter min-h-svh pt-8 lg:px-10 lg:pt-14">
        <div className="h-9 w-3/4 rounded-full bg-peach-soft" />
        <div className="mt-4 h-6 w-1/3 rounded-full bg-peach-soft" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<OutfitFrame />}>
      <Outfit params={params} />
    </Suspense>
  );
}

async function Outfit({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.occasion === product.occasion
  ).slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
