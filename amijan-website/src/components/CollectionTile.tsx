import Image from "next/image";
import Link from "next/link";
import type { CollectionInfo } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";

interface CollectionTileProps {
  collection: CollectionInfo;
  sizes: string;
  headingAs?: "h2" | "h3";
  tabIndex?: number;
  loading?: "lazy" | "eager";
  /** Bigger type for a tile that spans two columns. */
  large?: boolean;
  className?: string;
}

export function CollectionTile({
  collection,
  sizes,
  headingAs: Heading = "h2",
  tabIndex,
  loading = "lazy",
  large = false,
  className = "",
}: CollectionTileProps) {
  const isEmpty = getCollectionProducts(collection.slug).length === 0;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      tabIndex={tabIndex}
      draggable={false}
      className={`photo-link group relative block overflow-hidden bg-peach ${className}`}
    >
      <Image
        src={collection.coverImage}
        alt=""
        fill
        sizes={sizes}
        loading={loading}
        draggable={false}
        className="object-cover object-top transition-[scale] duration-700 ease-soft group-hover:scale-[1.03] group-active:scale-[1.03]"
      />
      <div className="photo-caption">
        <Heading
          className={`font-display leading-[1.1] ${
            large ? "text-4xl sm:text-5xl lg:text-7xl" : "text-xl sm:text-3xl lg:text-4xl"
          }`}
        >
          {collection.name}
        </Heading>
        {isEmpty && <p className="mt-1 text-sm font-medium lg:text-base">Coming soon</p>}
      </div>
    </Link>
  );
}
