"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageHeader title="Your wishlist" />

      {saved.length > 0 ? (
        <ProductGrid products={saved} />
      ) : (
        <div className="gutter bg-peach-soft py-20 text-center">
          <h2 className="font-display text-3xl text-orange-deep">No outfits saved yet</h2>
          <p className="mx-auto mt-3 max-w-[52ch] leading-relaxed text-muted">
            Tap the heart on an outfit to save it.
          </p>
          <Link href="/shop" className="btn btn-primary mt-7">
            Shop outfits
          </Link>
        </div>
      )}
    </>
  );
}
