"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { CollectionInfo } from "@/data/site-config";

/** How long each girl stands in front before the next one comes round. */
const REST = 3800;

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface CircleCollection extends CollectionInfo {
  outfits: number;
}

/** Where a girl stands when the circle has turned by `at` places. The stylesheet does the rest. */
function standing(index: number, at: number, count: number) {
  const angle = ((index - at) / count) * 2 * Math.PI;
  return { sin: Math.sin(angle).toFixed(4), cos: Math.cos(angle).toFixed(4) };
}

const depth = (cos: string) => String(Math.round((Number(cos) + 1) * 50));

/**
 * One girl for each collection, standing in a circle that turns to bring the next one to the
 * front. It turns by itself while it is in view, until someone takes over with a swipe, a tap
 * or the arrows. With reduced motion it only moves when asked, and without turning.
 */
export function CollectionCircle({ collections }: { collections: CircleCollection[] }) {
  const count = collections.length;
  const stage = useRef<HTMLDivElement>(null);
  const girls = useRef<HTMLUListElement>(null);
  /** The turn of the circle, in places. It keeps counting past a full round either way. */
  const at = useRef(0);
  const spin = useRef({ target: 0, speed: 0, frame: 0 });
  const drag = useRef({ id: -1, startX: 0, startAt: 0, x: 0, time: 0, speed: 0, moved: false });

  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);

  const stand = useCallback(
    (place: number) => {
      at.current = place;
      [...(girls.current?.children ?? [])].forEach((girl, index) => {
        const { sin, cos } = standing(index, place, count);
        const { style } = girl as HTMLElement;
        style.setProperty("--sin", sin);
        style.setProperty("--cos", cos);
        style.zIndex = depth(cos);
      });
      setFront(((Math.round(place) % count) + count) % count);
    },
    [count]
  );

  /** Turns to a place on a soft spring, carrying on from whatever movement there already is. */
  const turnTo = useCallback(
    (target: number, speed = spin.current.speed) => {
      cancelAnimationFrame(spin.current.frame);
      spin.current.target = target;
      if (isCalm()) {
        spin.current.speed = 0;
        stand(target);
        return;
      }
      spin.current.speed = speed;
      let last: number | undefined;
      const step = (now: number) => {
        const s = Math.min((now - (last ?? now)) / 1000, 0.032);
        last = now;
        const pull = 34 * (target - at.current) - 11 * spin.current.speed;
        spin.current.speed += pull * s;
        const next = at.current + spin.current.speed * s;
        if (Math.abs(target - next) < 0.001 && Math.abs(spin.current.speed) < 0.01) {
          spin.current.speed = 0;
          stand(target);
          return;
        }
        stand(next);
        spin.current.frame = requestAnimationFrame(step);
      };
      spin.current.frame = requestAnimationFrame(step);
    },
    [stand]
  );

  useEffect(() => {
    const { current } = spin;
    return () => cancelAnimationFrame(current.frame);
  }, []);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.45,
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  // `front` is listed so that every arrival starts the wait again.
  useEffect(() => {
    if (!playing || !inView || held || isCalm()) return;
    const wait = window.setTimeout(() => turnTo(Math.round(spin.current.target) + 1), REST);
    return () => window.clearTimeout(wait);
  }, [playing, inView, held, front, turnTo]);

  /** Someone has taken over, so the circle stops turning by itself. */
  const turnBy = (places: number) => {
    setPlaying(false);
    turnTo(Math.round(spin.current.target) + places);
  };

  /** Brings a girl to the front the short way round. */
  const bringForward = (index: number) => {
    const now = Math.round(at.current);
    const ahead = (((index - now) % count) + count) % count;
    setPlaying(false);
    turnTo(now + (ahead > count / 2 ? ahead - count : ahead));
  };

  const letGo = (e: React.PointerEvent) => {
    const hand = drag.current;
    if (hand.id !== e.pointerId) return;
    hand.id = -1;
    setHeld(false);
    if (!hand.moved) return;
    // A hand that has come to rest before letting go should not fling the circle.
    const speed = e.timeStamp - hand.time > 80 ? 0 : hand.speed;
    // One swipe brings one girl, however fast it was. Only a long drag passes more of them.
    const moved = at.current - hand.startAt;
    const way = Math.sign(moved);
    const meant = Math.abs(moved) > 0.3 || speed * way > 0.8;
    const changedMind = speed * way < -0.8;
    const target =
      Math.abs(moved) > 1.2
        ? Math.round(at.current)
        : hand.startAt + (meant && !changedMind ? way : 0);
    turnTo(target, Math.max(-3, Math.min(3, speed)));
  };

  const shown = collections[front];

  return (
    <section
      aria-labelledby="collections-heading"
      className="circle"
      style={{ "--count": count } as React.CSSProperties}
    >
      <div className="circle-top gutter">
        <h2 id="collections-heading" className="heading">
          Collections
        </h2>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <Link href="/collections" className="text-link text-[0.9375rem]">
            View all
          </Link>
          <button
            type="button"
            aria-label={playing ? "Stop the circle turning" : "Let the circle turn"}
            onClick={() => setPlaying(!playing)}
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink motion-reduce:hidden"
          >
            {playing ? (
              <Pause className="size-4 fill-current" aria-hidden />
            ) : (
              <Play className="size-4 translate-x-px fill-current" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <div
        ref={stage}
        className="circle-stage"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHeld(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && drag.current.id === -1) setHeld(false);
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          cancelAnimationFrame(spin.current.frame);
          drag.current = {
            id: e.pointerId,
            startX: e.clientX,
            startAt: Math.round(spin.current.target),
            x: e.clientX,
            time: e.timeStamp,
            speed: 0,
            moved: false,
          };
          setHeld(true);
        }}
        onPointerMove={(e) => {
          const hand = drag.current;
          if (hand.id !== e.pointerId) return;
          if (!hand.moved) {
            if (Math.abs(e.clientX - hand.startX) < 6) return;
            hand.moved = true;
            hand.x = e.clientX;
            setPlaying(false);
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          // Half the stage is one place, which keeps the girl in front under the finger.
          const places = (hand.x - e.clientX) / (e.currentTarget.offsetWidth / 2);
          const seconds = Math.max(e.timeStamp - hand.time, 1) / 1000;
          hand.speed = hand.speed * 0.6 + (places / seconds) * 0.4;
          hand.x = e.clientX;
          hand.time = e.timeStamp;
          stand(at.current + places);
        }}
        onPointerUp={(e) => {
          const { id, moved } = drag.current;
          letGo(e);
          // A press can catch the circle mid-turn. If it was not a drag, let the turn finish.
          if (id === e.pointerId && !moved) turnTo(spin.current.target);
        }}
        onPointerCancel={(e) => {
          const { id, moved } = drag.current;
          letGo(e);
          if (id === e.pointerId && !moved) turnTo(spin.current.target);
        }}
        onClickCapture={(e) => {
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div className="circle-floor" aria-hidden />
        <ul ref={girls}>
          {collections.map((collection, index) => {
            const { sin, cos } = standing(index, 0, count);
            const { image, width, height, tall } = collection.girl;
            return (
              <li
                key={collection.slug}
                className="circle-girl"
                style={
                  {
                    "--sin": sin,
                    "--cos": cos,
                    "--tall": tall,
                    "--cutout": `url("${image}")`,
                    zIndex: depth(cos),
                  } as React.CSSProperties
                }
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  aria-label={collection.name}
                  draggable={false}
                  onClick={(e) => {
                    // The keyboard has already brought her to the front by the time Enter is pressed.
                    if (index === front || e.detail === 0) return;
                    e.preventDefault();
                    bringForward(index);
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) bringForward(index);
                  }}
                >
                  <Image
                    src={image}
                    alt=""
                    width={width}
                    height={height}
                    unoptimized
                    draggable={false}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="circle-caption gutter">
        <div aria-live={playing ? "off" : "polite"}>
          <div key={shown.slug} className="circle-name">
            <p className="font-display text-[clamp(2rem,1.3rem+3.2vw,4.25rem)] leading-[1.05] tracking-[-0.01em] text-orange-deep">
              {shown.name}
            </p>
            <p className="mt-1.5 text-muted lg:mt-2 lg:text-lg">{shown.description}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3 lg:gap-4">
          <button
            type="button"
            onClick={() => turnBy(-1)}
            aria-label="Previous collection"
            className="circle-arrow"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <Link
            href={`/collections/${shown.slug}`}
            aria-label={`See ${shown.outfits} ${shown.name} outfits`}
            className="btn btn-primary min-w-44 tabular-nums"
          >
            See {shown.outfits} outfits
          </Link>
          <button
            type="button"
            onClick={() => turnBy(1)}
            aria-label="Next collection"
            className="circle-arrow"
          >
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
