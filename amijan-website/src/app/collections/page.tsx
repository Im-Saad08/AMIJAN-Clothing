import type { Metadata } from "next";
import { getCollectionProducts } from "@/data/products";
import { COLLECTIONS } from "@/data/site-config";
import { CollectionTile } from "@/components/CollectionTile";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Collections" };

/** Collections still waiting for their first outfit go last, and so never get a large photo. */
const isEmpty = (slug: string) => Number(getCollectionProducts(slug).length === 0);
const IN_ORDER = COLLECTIONS.toSorted((a, b) => isEmpty(a.slug) - isEmpty(b.slug));

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Collections" />

      {/* One large, two small, one large, two small. Side by side on wide screens the two
          large ones fall on opposite sides, so six collections close into a full block. */}
      <div className="grid grid-cols-2 gap-0.5 sm:gap-1 lg:grid-cols-4">
        {IN_ORDER.map((collection, index) => {
          const large = index % 3 === 0;
          return (
            <CollectionTile
              key={collection.slug}
              collection={collection}
              large={large}
              sizes={
                large
                  ? "(min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1024px) 25vw, 50vw"
              }
              className={
                large
                  ? "col-span-2 aspect-square lg:row-span-2 lg:aspect-[4/5]"
                  : "aspect-[4/5]"
              }
            />
          );
        })}
      </div>
    </>
  );
}
