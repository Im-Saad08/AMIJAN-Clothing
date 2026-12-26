import Image from "next/image";
import Link from "next/link";
import type { CollectionInfo } from "@/data/site-config";
import { getCollectionProducts } from "@/data/products";

interface CollectionTileProps {
  collection: CollectionInfo;
  sizes: string;
  className?: string;
}

export function CollectionTile({ collection, sizes, className = "" }: CollectionTileProps) {
  const count = getCollectionProducts(collection.slug).length;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={`photo-link group relative block overflow-hidden bg-plum-100 ${className}`}
    >
      <Image
        src={collection.coverImage}
        alt=""
        fill
        sizes={sizes}
        className="object-cover object-top transition-[scale] duration-700 ease-soft group-hover:scale-[1.03]"
      />
      <div className="photo-caption">
        <h2 className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
          {collection.name}
        </h2>
        <p className="mt-1 text-sm font-medium lg:text-base">
          {count > 0
            ? `${count} ${count === 1 ? "outfit" : "outfits"}`
            : "Coming soon, made to order for now"}
        </p>
      </div>
    </Link>
  );
}
