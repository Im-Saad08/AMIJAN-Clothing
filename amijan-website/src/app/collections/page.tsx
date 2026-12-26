import type { Metadata } from "next";
import { COLLECTIONS } from "@/data/site-config";
import { CollectionTile } from "@/components/CollectionTile";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Collections" />

      <div className="grid gap-0.5 sm:grid-cols-2 sm:gap-1 lg:grid-cols-3">
        {COLLECTIONS.map((collection) => (
          <CollectionTile
            key={collection.slug}
            collection={collection}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="aspect-[4/5]"
          />
        ))}
      </div>
    </>
  );
}
