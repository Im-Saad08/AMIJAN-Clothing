"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPkr } from "@/data/products";
import { Overlay } from "@/components/Overlay";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const close = () => setIsSearchOpen(false);

  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.colorDetails.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.availableSizes.some((s) => s.includes(q))
      )
    : PRODUCTS.slice(0, 4);

  return (
    <Overlay open={isSearchOpen} onClose={close} label="Search outfits" placement="top">
      <div className="mx-auto max-w-5xl px-4 pt-[env(safe-area-inset-top)] pb-8 sm:px-6">
        <div className="sticky top-0 z-10 flex items-center gap-3 bg-white">
          <Search className="size-5 shrink-0 text-orange-deep" aria-hidden />
          <input
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search by name, colour or size"
            placeholder="Name, colour or size"
            className="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="-mr-2.5 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-peach"
          >
            <X className="size-6" aria-hidden />
          </button>
          <div className="seam-x absolute inset-x-0 bottom-0 text-orange" aria-hidden />
        </div>

        <p role="status" className="pt-5 pb-3 text-sm text-muted">
          {q
            ? `${results.length} ${results.length === 1 ? "outfit" : "outfits"} found`
            : "Suggestions"}
        </p>

        {results.length === 0 ? (
          <p className="py-8 leading-relaxed">
            Nothing matches “{query}”. Try mint, mustard or 30.
          </p>
        ) : (
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={close}
                  className="group flex items-center gap-4 rounded-lg py-1.5"
                >
                  <span className="relative block h-24 w-18 shrink-0 overflow-hidden bg-peach">
                    <Image
                      src={product.images[0]}
                      alt=""
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg leading-tight underline-offset-4 group-hover:underline">
                      {product.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted tabular-nums">
                      {formatPkr(product.pricePkr)}, size {product.availableSizes.join(", ")}
                      {!product.inStock && ", sold out"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Overlay>
  );
}
