"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageHeader title="Wishlist" />

      {saved.length > 0 ? (
        <ProductGrid products={saved} />
      ) : (
        <EmptyState title="Tap the heart to save an outfit">
          <Link href="/shop" className="btn btn-primary">
            Shop outfits
          </Link>
        </EmptyState>
      )}
    </>
  );
}
