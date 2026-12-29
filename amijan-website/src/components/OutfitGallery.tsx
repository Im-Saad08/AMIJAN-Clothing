"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { OutfitPhoto, TILE_SIZES } from "@/components/OutfitPhoto";

/** Keeps the point under the mouse still while the photo around it grows. */
function followPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
  e.currentTarget.style.setProperty("--y", `${((e.clientY - box.top) / box.height) * 100}%`);
}

/**
 * This outfit's photos only. Phones swipe through them full width, and the line below shows how
 * far you have come. From tablets up they stand side by side, and a mouse looks closer
 * at the print and lace.
 */
export function OutfitGallery({ product }: { product: Product }) {
  const { images, imageLabels, name } = product;
  const threePhotos = images.length > 2;

  return (
    <div className="gallery relative" style={{ "--photos": images.length } as React.CSSProperties}>
      <div
        role="region"
        aria-label={`Photos of ${name}`}
        tabIndex={0}
        className={`gallery-reel swipe-row snap-x snap-mandatory gap-0.5 sm:gap-1 md:grid md:overflow-visible ${
          threePhotos ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-2"
        }`}
      >
        {images.map((src, index) => (
          <div
            key={src}
            onPointerMove={followPointer}
            className={`look-closer relative h-[min(133vw,62svh)] w-full shrink-0 snap-start overflow-hidden bg-peach md:aspect-[3/4] md:h-auto ${
              threePhotos && index === 0 ? "md:row-span-2" : ""
            }`}
          >
            <OutfitPhoto id={index === 0 ? product.id : undefined}>
              {/* The copy she was tapped on in the shop is already here, so it holds the place
                  while the larger one arrives. */}
              {index === 0 && (
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes={TILE_SIZES}
                  loading="eager"
                  decoding="sync"
                  className="object-cover object-[50%_30%]"
                />
              )}
              <Image
                src={src}
                alt={`${name}, ${(imageLabels[index] ?? `view ${index + 1}`).toLowerCase()}`}
                fill
                sizes={
                  threePhotos && index === 0
                    ? "(min-width: 768px) 75vw, 100vw"
                    : "(min-width: 768px) 60vw, 100vw"
                }
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                className="object-cover object-[50%_30%]"
              />
            </OutfitPhoto>
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="gutter pt-4 md:hidden" aria-hidden>
          <div className="mx-auto h-0.5 w-24 bg-peach">
            <div className="gallery-progress h-full bg-orange-deep" />
          </div>
        </div>
      )}
    </div>
  );
}
