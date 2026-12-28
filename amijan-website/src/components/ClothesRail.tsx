"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, formatPkr } from "@/data/products";

/** With a mouse and enough room the whole rail is in view; otherwise it swipes. */
const WHOLE_RAIL = "(hover: hover) and (min-width: 48rem)";

/** How many outfits either side of the one facing you have their front picture fetched. */
const NEARBY = 2;

/**
 * Every outfit hangs edge-on along a brass rail, packed close like a shop's, and turns to face
 * whoever reaches for it: on hover or keyboard focus, or by being swiped to the middle on a
 * touch screen. The rest slide along the rail to make room. The middle one turns by itself as
 * the rail comes into view, so there is always one to see.
 */
export function ClothesRail({ products }: { products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  /** The outfit that faces you when nobody is reaching for another. */
  const middle = useRef<number | null>(null);
  const [facing, setFacing] = useState<number | null>(null);
  /** Fronts are large, so each is fetched only once it might be turned to. */
  const [wanted, setWanted] = useState<ReadonlySet<number>>(new Set());
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());
  const count = products.length;

  const turnTo = useCallback(
    (index: number | null) => {
      setFacing(index);
      if (index === null) return;
      setWanted((current) => {
        const next = new Set(current);
        for (let i = index - NEARBY; i <= index + NEARBY; i++) {
          if (i >= 0 && i < count) next.add(i);
        }
        return next.size === current.size ? current : next;
      });
    },
    [count]
  );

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
        turnTo(middle.current);
      },
      { root: list, rootMargin: "0px -50%" }
    );

    // With the whole rail in view, the middle outfit waits to turn until someone is there to see.
    const arrival = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        arrival.disconnect();
        middle.current = Math.floor(items.length / 2);
        turnTo(middle.current);
      },
      { threshold: 0.55 }
    );

    const start = () => {
      observer.disconnect();
      arrival.disconnect();
      middle.current = null;
      if (wholeRail.matches) {
        arrival.observe(list);
        return;
      }
      const centre = items[Math.floor(items.length / 2)];
      list.scrollLeft =
        centre.offsetLeft + centre.offsetWidth / 2 - list.clientWidth / 2;
      items.forEach((item) => observer.observe(item));
    };
    const restart = () => {
      turnTo(null);
      start();
    };

    start();
    wholeRail.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      arrival.disconnect();
      wholeRail.removeEventListener("change", restart);
    };
  }, [turnTo]);

  /**
   * On a touch screen a tap beside the outfit facing you brings that one to the middle, and a
   * tap on the one facing you opens it. The room made around it hides about one slot each side.
   */
  const reachFor = (event: React.MouseEvent, index: number) => {
    const list = track.current;
    const fromKeyboard = event.detail === 0;
    if (!list || facing === null || facing === index || fromKeyboard) return;
    if (window.matchMedia(WHOLE_RAIL).matches) return;
    event.preventDefault();
    const steps = Math.max(1, Math.abs(index - facing) - 1);
    const next = list.children[facing + Math.sign(index - facing) * steps] as HTMLElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: next.offsetLeft + next.offsetWidth / 2 - list.clientWidth / 2,
      behavior: calm ? "instant" : "smooth",
    });
  };

  return (
    <div className="rail">
      <div className="rail-rod" aria-hidden />
      <ul
        ref={track}
        className="rail-track"
        style={{ "--count": count, "--facing": facing ?? 0 } as React.CSSProperties}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") turnTo(middle.current);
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
              style={{ "--index": index } as React.CSSProperties}
              data-facing={facing === index || undefined}
              data-turned={(facing === index && loaded.has(index)) || undefined}
              data-aside={side || undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") turnTo(index);
              }}
            >
              <Link
                href={`/products/${product.slug}`}
                draggable={false}
                className="rail-link"
                onClick={(e) => reachFor(e, index)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) turnTo(index);
                }}
                onBlur={() => turnTo(middle.current)}
              >
                <span className="rail-outfit" aria-hidden>
                  <span className="rail-swing">
                    <Image
                      src={product.hanging.side}
                      alt=""
                      width={440}
                      height={1340}
                      sizes="(min-width: 48rem) 14vw, 40vw"
                      draggable={false}
                      className="rail-side"
                    />
                    {wanted.has(index) && (
                      <Image
                        src={product.hanging.front}
                        alt=""
                        width={1000}
                        height={1340}
                        sizes="(min-width: 48rem) 32vw, 80vw"
                        loading="eager"
                        fetchPriority="low"
                        draggable={false}
                        onLoad={() => setLoaded((current) => new Set(current).add(index))}
                        className="rail-front"
                      />
                    )}
                  </span>
                </span>
                <span className="rail-caption">
                  <span className="block font-display text-xl leading-[1.2] text-orange-deep lg:text-2xl">
                    {product.name}
                  </span>
                  <span className="mt-1.5 block font-medium tabular-nums">
                    {formatPkr(product.pricePkr)}
                    {!product.inStock && ", sold out"}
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
