import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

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

  const products = getCollectionProducts(slug);

  return (
    <>
      <PageHeader title={collection.name}>
        <p>{collection.description}</p>
      </PageHeader>

      {products.length > 0 ? (
        <ProductGrid products={products} eagerCount={3} />
      ) : (
        <div className="gutter bg-plum-50 py-20 text-center">
          <h2 className="font-display text-3xl text-plum-800">
            This collection is being stitched
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] leading-relaxed text-muted">
            Nothing is ready to buy here yet. You can ask us to stitch an outfit in this
            style now, or browse what is in stock.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/customize" className="btn btn-primary">
              Customize an outfit
            </Link>
            <Link href="/shop" className="btn btn-outline">
              Shop all outfits
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
