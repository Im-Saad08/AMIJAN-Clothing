"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import type { CollectionInfo } from "@/data/site-config";
import { CollectionTile } from "@/components/CollectionTile";

/** The row is repeated so it can loop without a gap, even on very wide screens. */
const COPIES = [0, 1, 2];

/**
 * Collection photographs that drift past in a loop. The drift itself is the CSS animation
 * on `.strip-track`; this component only pauses it, or winds it on and back when dragged.
 * With reduced motion there is no animation and the row is an ordinary swipeable list.
 */
export function CollectionStrip({ collections }: { collections: CollectionInfo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [stopped, setStopped] = useState(false);
  /** True once the strip is about to scroll into view. */
  const [near, setNear] = useState(false);
  /** Everything currently holding the strip still. It moves again once this is empty. */
  const holds = useRef(new Set<"button" | "hover" | "focus" | "drag">());
  const drag = useRef({ id: -1, startX: 0, x: 0, time: 0, speed: 0, moved: false });
  const glide = useRef(0);

  useEffect(() => () => cancelAnimationFrame(glide.current), []);

  // A lazy photo waits until it has drifted into view, and would arrive blank. So the
  // whole row loads together, shortly before anyone reaches it.
  useEffect(() => {
    if (!track.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  const drift = () => track.current?.getAnimations()[0];

  const hold = (reason: "button" | "hover" | "focus" | "drag", on: boolean) => {
    if (on) holds.current.add(reason);
    else holds.current.delete(reason);
    const animation = drift();
    if (holds.current.size > 0) animation?.pause();
    else animation?.play();
  };

  /** Moves the row to a distance, in pixels, from the start of its loop. */
  const moveTo = (distance: number) => {
    const animation = drift();
    const duration = Number(animation?.effect?.getTiming().duration);
    const loop = (track.current?.scrollWidth ?? 0) / COPIES.length;
    if (!animation || !duration || !loop) return;
    animation.currentTime = ((((distance % loop) + loop) % loop) / loop) * duration;
  };

  const distance = () => {
    const animation = drift();
    const duration = Number(animation?.effect?.getTiming().duration);
    const loop = (track.current?.scrollWidth ?? 0) / COPIES.length;
    return duration ? ((Number(animation?.currentTime ?? 0) % duration) / duration) * loop : 0;
  };

  const release = () => {
    if (drag.current.id === -1) return;
    drag.current.id = -1;
    // Carry on with the speed of the hand, easing off over about half a second.
    let last: number | undefined;
    const step = (now: number) => {
      const elapsed = Math.min(now - (last ?? now), 32);
      last = now;
      moveTo(distance() - drag.current.speed * elapsed);
      drag.current.speed *= Math.exp(-elapsed / 180);
      if (Math.abs(drag.current.speed) > 0.03) glide.current = requestAnimationFrame(step);
      else hold("drag", false);
    };
    glide.current = requestAnimationFrame(step);
  };

  return (
    <section aria-labelledby="collections-heading">
      <div className="gutter flex items-end justify-between gap-3 pt-16 pb-7 lg:pt-24 lg:pb-9">
        <h2
          id="collections-heading"
          className="font-display text-3xl leading-tight text-orange-deep sm:text-4xl lg:text-5xl"
        >
          Collections
        </h2>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Link href="/collections" className="text-link text-[0.9375rem]">
            View all
          </Link>
          <button
            type="button"
            aria-label={stopped ? "Play the moving photos" : "Pause the moving photos"}
            onClick={() => {
              setStopped(!stopped);
              hold("button", !stopped);
            }}
            className="strip-button grid size-11 place-items-center rounded-full border border-edge text-ink transition-colors hover:border-ink hover:bg-peach-soft"
          >
            {stopped ? (
              <Play className="size-4 translate-x-px fill-current" aria-hidden />
            ) : (
              <Pause className="size-4 fill-current" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <div
        className="strip"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hold("hover", true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") hold("hover", false);
        }}
        onPointerDown={(e) => {
          if (e.button !== 0 || !drift()) return;
          cancelAnimationFrame(glide.current);
          drag.current = {
            id: e.pointerId,
            startX: e.clientX,
            x: e.clientX,
            time: e.timeStamp,
            speed: 0,
            moved: false,
          };
          hold("drag", true);
        }}
        onPointerMove={(e) => {
          const hand = drag.current;
          if (hand.id !== e.pointerId) return;
          if (!hand.moved) {
            if (Math.abs(e.clientX - hand.startX) < 6) return;
            hand.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          const step = e.clientX - hand.x;
          const elapsed = Math.max(e.timeStamp - hand.time, 1);
          moveTo(distance() - step);
          hand.speed = hand.speed * 0.6 + (step / elapsed) * 0.4;
          hand.x = e.clientX;
          hand.time = e.timeStamp;
        }}
        onPointerUp={(e) => {
          // A hand that has come to rest before letting go should not fling the row.
          if (e.timeStamp - drag.current.time > 80) drag.current.speed = 0;
          release();
        }}
        onPointerCancel={release}
        onClickCapture={(e) => {
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <ul ref={track} className="strip-track">
          {COPIES.flatMap((copy) =>
            collections.map((collection) => (
              <li
                key={`${copy}-${collection.slug}`}
                className={`strip-item ${copy > 0 ? "strip-copy" : ""}`}
                aria-hidden={copy > 0 || undefined}
                onFocus={(e) => {
                  if (!(e.target as HTMLElement).matches(":focus-visible")) return;
                  hold("focus", true);
                  moveTo(Math.max(0, e.currentTarget.offsetLeft - 40));
                }}
                onBlur={() => hold("focus", false)}
              >
                <CollectionTile
                  collection={collection}
                  headingAs="h3"
                  tabIndex={copy > 0 ? -1 : undefined}
                  loading={near ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 40vw, 62vw"
                  className="aspect-[4/5]"
                />
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
