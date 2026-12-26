"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, formatPkr } from "@/data/products";

/** With a mouse and enough room the whole rail is in view; otherwise it swipes. */
const WHOLE_RAIL = "(hover: hover) and (min-width: 48rem)";

/**
 * Outfits hang edge-on along a brass rail and turn to face whoever reaches for them:
 * on hover or keyboard focus, or by being swiped to the middle on a touch screen.
 */
export function ClothesRail({ products }: { products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  /** The outfit in the middle of a swiped rail. Null while the whole rail is in view. */
  const middle = useRef<number | null>(null);
  const [facing, setFacing] = useState<number | null>(null);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const wholeRail = window.matchMedia(WHOLE_RAIL);
    const items = Array.from(list.children) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (!entry || wholeRail.matches) return;
        middle.current = items.indexOf(entry.target as HTMLElement);
        setFacing(middle.current);
      },
      { root: list, rootMargin: "0px -50%" }
    );

    const start = () => {
      observer.disconnect();
      middle.current = null;
      if (wholeRail.matches) return;
      const centre = items[Math.floor(items.length / 2)];
      list.scrollLeft =
        centre.offsetLeft + centre.offsetWidth / 2 - list.clientWidth / 2;
      items.forEach((item) => observer.observe(item));
    };
    const restart = () => {
      setFacing(null);
      start();
    };

    start();
    wholeRail.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      wholeRail.removeEventListener("change", restart);
    };
  }, []);

  return (
    <div className="rail">
      <div className="rail-rod" aria-hidden />
      <ul
        ref={track}
        className="rail-track"
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setFacing(middle.current);
        }}
      >
        {products.map((product, index) => {
          if (!product.hanging) return null;
          const side =
            facing === null || facing === index ? "" : index < facing ? "left" : "right";
          return (
            <li
              key={product.id}
              className="rail-item"
              data-facing={facing === index || undefined}
              data-aside={side || undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setFacing(index);
              }}
            >
              <Link
                href={`/products/${product.slug}`}
                draggable={false}
                className="rail-link"
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setFacing(index);
                }}
                onBlur={() => setFacing(middle.current)}
              >
                <span className="rail-outfit" aria-hidden>
                  <span className="rail-swing">
                    <Image
                      src={product.hanging.side}
                      alt=""
                      width={440}
                      height={1340}
                      sizes="(min-width: 48rem) 13vw, 36vw"
                      draggable={false}
                      className="rail-side"
                    />
                    <Image
                      src={product.hanging.front}
                      alt=""
                      width={1000}
                      height={1340}
                      sizes="(min-width: 48rem) 28vw, 80vw"
                      draggable={false}
                      className="rail-front"
                    />
                  </span>
                  <span className="rail-tag">{formatPkr(product.pricePkr)}</span>
                </span>
                <span className="rail-caption">
                  <span className="block font-display text-lg leading-[1.2] text-orange-deep lg:text-xl">
                    {product.name}
                  </span>
                  <span className="mt-1.5 block font-medium tabular-nums">
                    {formatPkr(product.pricePkr)}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
