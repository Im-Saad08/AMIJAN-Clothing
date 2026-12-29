"use client";

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPkr, type ColourId } from "@/data/products";
import { COLOURS, SIZES_WE_HAVE, searchOutfits } from "@/lib/search";
import { Overlay } from "@/components/Overlay";

/** What there is to look at before anything has been asked for. */
const NEW_ARRIVALS = PRODUCTS.filter((p) => p.isNew && p.inStock).slice(0, 4);

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** The result above, below or beside this one, going by where they sit on the screen. */
function neighbour(links: HTMLElement[], from: number, key: string): HTMLElement | undefined {
  if (key === "ArrowRight") return links[from + 1];
  if (key === "ArrowLeft") return links[from - 1];
  const here = links[from].getBoundingClientRect();
  const inColumn = links.filter(
    (link) => Math.abs(link.getBoundingClientRect().left - here.left) < 4
  );
  return inColumn[inColumn.indexOf(links[from]) + (key === "ArrowDown" ? 1 : -1)];
}

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [colour, setColour] = useState<ColourId>();
  const [size, setSize] = useState<string>();
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const close = () => setIsSearchOpen(false);

  // A slash opens the search from anywhere, as long as nobody is writing something.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      setIsSearchOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setIsSearchOpen]);

  // Typing always comes first; the photos catch up a moment later on a slow phone.
  const asked = useDeferredValue(query.trim());
  const found = useMemo(() => searchOutfits(asked, { colour, size }), [asked, colour, size]);
  const isAsking = Boolean(asked || colour || size);
  const shown = isAsking ? found.products : NEW_ARRIVALS;

  const clear = () => {
    setQuery("");
    setColour(undefined);
    setSize(undefined);
    input.current?.focus();
  };

  const status = !isAsking
    ? "New arrivals"
    : shown.length === 0
      ? "Nothing matches"
      : found.exact
        ? `${shown.length} ${shown.length === 1 ? "outfit" : "outfits"}`
        : "Nothing fits all of that. These come close.";

  const onArrow = (e: React.KeyboardEvent) => {
    if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key)) return;
    const links = [...(results.current?.querySelectorAll<HTMLElement>("a") ?? [])];
    const from = links.indexOf(document.activeElement as HTMLElement);
    if (from === -1) {
      if (e.key !== "ArrowDown" || e.target !== input.current || !links[0]) return;
      e.preventDefault();
      links[0].focus();
      return;
    }
    e.preventDefault();
    const next = neighbour(links, from, e.key);
    if (next) next.focus();
    else if (e.key === "ArrowUp") input.current?.focus();
  };

  return (
    <Overlay open={isSearchOpen} onClose={close} label="Search outfits" placement="top">
      <div className="pt-[env(safe-area-inset-top)]" onKeyDown={onArrow}>
        <form
          role="search"
          className="gutter sticky top-0 z-10 flex items-center gap-3 rule-b bg-white lg:gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            // Straight to the best match, or on a phone just put the keyboard away to look.
            if (window.matchMedia("(hover: none)").matches) {
              input.current?.blur();
              return;
            }
            if (!isAsking || !shown[0]) return;
            close();
            router.push(`/products/${shown[0].slug}`);
          }}
        >
          <Search className="size-5 shrink-0 text-orange-deep lg:size-7" aria-hidden />
          <input
            ref={input}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search by name, colour, size or occasion"
            placeholder="Green, size 30, Eid"
            className="h-18 min-w-0 flex-1 bg-transparent font-display text-2xl outline-none lg:h-28 lg:text-5xl [&::-webkit-search-cancel-button]:hidden"
          />
          {isAsking && (
            <button type="button" onClick={clear} className="text-link shrink-0 text-[0.9375rem]">
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="-mr-2.5 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-peach"
          >
            <X className="size-6" aria-hidden />
          </button>
        </form>

        <div className="gutter grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 pt-7 pb-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-x-24 lg:pt-12 lg:pb-16">
          <div className="space-y-7 lg:space-y-11">
            <div role="group" aria-label="Colour">
              <h2 className="mb-3 font-semibold max-lg:sr-only">Colour</h2>
              <div className="swipe-row -mx-5 gap-4 px-5 py-1 sm:mx-0 sm:px-1 lg:grid lg:grid-cols-4 lg:gap-x-3 lg:gap-y-5 lg:overflow-visible lg:px-0">
                {COLOURS.map(({ id, label, swatch }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={colour === id}
                    onClick={() => setColour(colour === id ? undefined : id)}
                    className="group/swatch grid shrink-0 justify-items-center gap-2 text-[0.8125rem] aria-pressed:font-semibold"
                  >
                    <span
                      className="size-11 rounded-full outline-2 outline-offset-3 outline-transparent transition-[outline-color,scale] duration-200 group-hover/swatch:scale-106 group-aria-pressed/swatch:outline-ink"
                      style={{ backgroundColor: swatch }}
                    />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div role="group" aria-label="Size">
              <h2 className="mb-3 font-semibold max-lg:sr-only">Size</h2>
              <div className="swipe-row -mx-5 gap-2 px-5 sm:mx-0 sm:px-0 lg:flex-wrap">
                {SIZES_WE_HAVE.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-label={`Size ${option}`}
                    aria-pressed={size === option}
                    onClick={() => setSize(size === option ? undefined : option)}
                    className="choice shrink-0 tabular-nums"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:min-h-[26rem]">
            <p role="status" className="mb-5 font-semibold">
              {status}
            </p>
            {shown.length === 0 ? (
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/customize" onClick={close} className="btn btn-primary">
                  Customize
                </Link>
                <button type="button" onClick={clear} className="btn btn-outline">
                  Clear
                </button>
              </div>
            ) : (
              <ul
                ref={results}
                className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:gap-x-8 lg:gap-y-12 xl:grid-cols-4"
              >
                {shown.map((product) => (
                  <li key={product.id} className="found">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={close}
                      className="group block outline-offset-4"
                    >
                      <span className="relative block aspect-[3/4] overflow-hidden bg-peach">
                        <Image
                          src={product.images[0]}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 17vw, (min-width: 640px) 28vw, 46vw"
                          className="object-cover object-[50%_35%] transition-[scale] duration-700 ease-soft group-hover:scale-[1.03]"
                        />
                      </span>
                      <span className="mt-3 block font-display leading-snug text-balance lg:text-lg">
                        {product.name}
                      </span>
                      <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted tabular-nums">
                        <span className="text-ink">{formatPkr(product.pricePkr)}</span>
                        {product.inStock ? (
                          <span>Size {product.availableSizes.join(", ")}</span>
                        ) : (
                          <span className="font-medium text-berry">Sold out</span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Overlay>
  );
}
