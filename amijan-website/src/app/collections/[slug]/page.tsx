import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";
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
  return collection ? { title: collection.name, description: collection.description } : {};
}

export default async function CollectionDetailPage({ params }: CollectionPageProps) {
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
        <div className="gutter bg-peach-soft py-20 text-center">
          <h2 className="font-display text-3xl text-orange-deep">
            Nothing ready yet
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] leading-relaxed text-muted">
            We can stitch one for her.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/customize" className="btn btn-primary">
              Customize
            </Link>
            <Link href="/shop" className="btn btn-outline">
              Shop outfits
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
