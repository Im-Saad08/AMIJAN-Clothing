import Image from "next/image";
import Link from "next/link";
import type { CollectionInfo } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";

interface CollectionTileProps {
  collection: CollectionInfo;
  /** The colour she stands on. */
  className?: string;
}

/** A collection as one girl standing on a plain colour, with its name underneath. */
export function CollectionTile({ collection, className = "bg-peach" }: CollectionTileProps) {
  const count = getCollectionProducts(collection.slug).length;
  const { image, width, height, tall } = collection.girl;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      data-reveal
      className="collection-tile group block outline-offset-8"
    >
      <span className={`collection-panel ${className}`}>
        <Image
          src={image}
          alt=""
          width={width}
          height={height}
          unoptimized
          loading="eager"
          style={{ height: `${tall * 104}%` }}
          className="collection-girl"
        />
      </span>
      <span className="tile-words mt-4 block lg:mt-6">
        <h2 className="font-display text-xl leading-tight text-balance text-orange-deep sm:text-3xl lg:text-4xl">
          {collection.name}
        </h2>
        <span className="mt-1 block text-sm text-muted sm:text-base lg:mt-2 lg:text-lg">
          {count > 0 ? collection.description : "Coming soon"}
        </span>
      </span>
    </Link>
  );
}
