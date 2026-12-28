import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) return {};
  return {
    title: collection.name,
    description: `${collection.name} outfits for little girls, home-stitched in Lahore. ${collection.description}.`,
  };
}

export default function CollectionDetailPage({ params }: CollectionPageProps) {
  return (
    <Suspense fallback={<div className="min-h-svh" aria-hidden />}>
      <Collection params={params} />
    </Suspense>
  );
}

async function Collection({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();

  const products = getCollectionProducts(slug);

  return (
    <>
      <PageHeader title={collection.name}>
        <p>{collection.description}</p>
      </PageHeader>

      {products.length > 0 ? (
        <ProductGrid products={products} eagerCount={3} />
      ) : (
        <EmptyState title="Coming soon">
          <Link href="/customize" className="btn btn-primary">
            Customize
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Shop outfits
          </Link>
        </EmptyState>
      )}
    </>
  );
}
