"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ALL_STANDARD_SIZES } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";

type SortOrder = "default" | "price-asc" | "price-desc";

const NO_FILTERS = {
  occasion: "all",
  season: "all",
  craft: "all",
  size: "all",
  query: "",
};

const OCCASIONS = [
  { id: "all", label: "All" },
  { id: "casual", label: "Casual" },
  { id: "formal", label: "Formal" },
];

const SEASONS = [
  { id: "all", label: "Any season" },
  { id: "winter", label: "Winter" },
  { id: "summer", label: "Summer" },
];

const CRAFTS = [
  { id: "all", label: "Any style" },
  { id: "printed", label: "Printed" },
  { id: "hand-embroidered", label: "Hand-embroidered" },
];

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className="choice"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function ShopPage() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sortBy, setSortBy] = useState<SortOrder>("default");
  const [showMore, setShowMore] = useState(false);

  const setFilter = (key: keyof typeof NO_FILTERS) => (value: string) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const hiddenFilterCount = [
    filters.season !== "all",
    filters.craft !== "all",
    filters.query.trim() !== "",
  ].filter(Boolean).length;

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) =>
        (filters.occasion === "all" || p.occasion === filters.occasion) &&
        (filters.season === "all" || p.season === filters.season) &&
        (filters.craft === "all" || p.craft === filters.craft) &&
        (filters.size === "all" || p.availableSizes.includes(filters.size)) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.colorDetails.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q))
    );

    if (sortBy === "price-asc") list.sort((a, b) => a.pricePkr - b.pricePkr);
    if (sortBy === "price-desc") list.sort((a, b) => b.pricePkr - a.pricePkr);
    return list;
  }, [filters, sortBy]);

  return (
    <>
      <PageHeader title="Shop all outfits" />

      <div className="gutter space-y-4 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <ChoiceGroup
            label="Occasion"
            options={OCCASIONS}
            value={filters.occasion}
            onChange={setFilter("occasion")}
          />

          <div className="flex w-full flex-wrap gap-1.5 sm:w-auto">
            <select
              value={filters.size}
              onChange={(e) => setFilter("size")(e.target.value)}
              aria-label="Filter by size"
              className="choice choice-select min-w-29 flex-1 sm:flex-none"
            >
              <option value="all">All sizes</option>
              {ALL_STANDARD_SIZES.map((size) => (
                <option key={size} value={size}>
                  Size {size}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOrder)}
              aria-label="Sort outfits"
              className="choice choice-select min-w-29 flex-1 sm:flex-none"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>

            <button
              type="button"
              aria-expanded={showMore}
              aria-controls="more-filters"
              onClick={() => setShowMore((open) => !open)}
              className="choice flex-auto gap-2 px-3 sm:flex-none sm:px-4"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              Filters{hiddenFilterCount > 0 && ` (${hiddenFilterCount})`}
            </button>
          </div>
        </div>

        <div
          id="more-filters"
          hidden={!showMore}
          className="rounded-xl bg-plum-50 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <input
              type="search"
              value={filters.query}
              onChange={(e) => setFilter("query")(e.target.value)}
              placeholder="Name or colour"
              aria-label="Search by name or colour"
              className="field sm:max-w-60"
            />
            <ChoiceGroup
              label="Season"
              options={SEASONS}
              value={filters.season}
              onChange={setFilter("season")}
            />
            <ChoiceGroup
              label="Style"
              options={CRAFTS}
              value={filters.craft}
              onChange={setFilter("craft")}
            />
          </div>
        </div>

        <p role="status" className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "outfit" : "outfits"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ProductGrid products={filtered} eagerCount={3} />
      ) : (
        <div className="gutter bg-plum-50 py-20 text-center">
          <h2 className="font-display text-3xl text-plum-800">
            Nothing ready in this combination yet
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] leading-relaxed text-muted">
            Clear the filters to see every outfit, or ask us to stitch one in this style.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setFilters(NO_FILTERS)}
              className="btn btn-primary"
            >
              Show all outfits
            </button>
            <Link href="/customize" className="btn btn-outline">
              Customize an outfit
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
