import type { Metadata } from "next";
import { getCollectionProducts } from "@/data/products";
import { COLLECTIONS } from "@/data/site-config";
import { CollectionTile } from "@/components/CollectionTile";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Collections" };

/** Collections still waiting for their first outfit go last, after everything there is to see. */
const isEmpty = (slug: string) => Number(getCollectionProducts(slug).length === 0);
const IN_ORDER = COLLECTIONS.toSorted((a, b) => isEmpty(a.slug) - isEmpty(b.slug));

const PANELS = ["bg-orange", "bg-peach", "bg-yellow"];

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Collections" />

      <div className="gutter grid grid-cols-2 gap-x-5 gap-y-14 pt-6 pb-24 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-28 lg:pt-14 lg:pb-44">
        {IN_ORDER.map((collection, index) => (
          <CollectionTile
            key={collection.slug}
            collection={collection}
            className={PANELS[index % PANELS.length]}
          />
        ))}
      </div>
    </>
  );
}
