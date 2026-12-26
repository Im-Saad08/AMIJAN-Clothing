import { PRODUCTS } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader title="New arrivals">
        <p>
          Our newest home-stitched outfits for little girls, crafted with thoughtful
          comfort and detail.
        </p>
      </PageHeader>
      <ProductGrid products={PRODUCTS.filter((p) => p.isNew)} eagerCount={3} />
    </>
  );
}
