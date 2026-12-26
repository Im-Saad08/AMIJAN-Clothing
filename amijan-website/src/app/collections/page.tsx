import Link from "next/link";
import { COLLECTIONS } from "@/data/site-config";
import { CollectionTile } from "@/components/CollectionTile";
import { PageHeader } from "@/components/PageHeader";

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Collections">
        <p>
          Casual and formal, summer and winter, printed and hand-embroidered. All for
          little girls. Can’t see what you had in mind?{" "}
          <Link href="/customize" className="text-link">
            Customize an outfit
          </Link>
          .
        </p>
      </PageHeader>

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
