import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

export const metadata: Metadata = { title: "New arrivals" };

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader title="New arrivals" />
      <ProductGrid products={PRODUCTS.filter((p) => p.isNew)} eagerCount={3} />
    </>
  );
}
