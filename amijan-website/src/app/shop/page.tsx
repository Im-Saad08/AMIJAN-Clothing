"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ALL_STANDARD_SIZES } from "@/data/site-config";
import { EmptyState } from "@/components/EmptyState";
import { Overlay } from "@/components/Overlay";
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

const SORTS: { id: SortOrder; label: string }[] = [
  { id: "default", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

const SIZES = [
  { id: "all", label: "All" },
  ...ALL_STANDARD_SIZES.map((size) => ({ id: size, label: size })),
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
  className = "flex flex-wrap gap-1.5",
}: {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={className}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className="choice shrink-0"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** A titled group inside the phone's filter sheet. */
function SheetGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="thread-b py-5 last:bg-none">
      <h3 className="mb-3 font-semibold">{title}</h3>
      {children}
    </section>
  );
}

export default function ShopPage() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sortBy, setSortBy] = useState<SortOrder>("default");
  const [showMore, setShowMore] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const setFilter = (key: keyof typeof NO_FILTERS) => (value: string) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const hiddenFilterCount = [
    filters.season !== "all",
    filters.craft !== "all",
    filters.query.trim() !== "",
  ].filter(Boolean).length;

  /** Everything the phone keeps inside the sheet, so its button can say what is in effect. */
  const sheetCount =
    hiddenFilterCount + Number(filters.size !== "all") + Number(sortBy !== "default");

  const clearAll = () => {
    setFilters(NO_FILTERS);
    setSortBy("default");
  };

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

  const countLabel = `${filtered.length} ${filtered.length === 1 ? "outfit" : "outfits"}`;

  return (
    <>
      <PageHeader
        title="All outfits"
        aside={
          <p role="status" className="shrink-0 text-sm text-muted tabular-nums lg:text-base">
            {countLabel}
          </p>
        }
      />

      {/* Phones and tablets: one row that stays in reach, with the rest in a sheet. */}
      <div className="under-header sticky top-(--header) z-30 bg-white lg:hidden">
        <div className="swipe-row gap-1.5 px-4 pt-1.5 pb-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            className={`choice shrink-0 gap-2 ${sheetCount > 0 ? "border-ink bg-peach" : ""}`}
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            Filter{sheetCount > 0 && ` (${sheetCount})`}
          </button>
          <span className="my-2 seam-y shrink-0 text-peach" aria-hidden />
          <ChoiceGroup
            label="Occasion"
            options={OCCASIONS}
            value={filters.occasion}
            onChange={setFilter("occasion")}
            className="flex shrink-0 gap-1.5"
          />
        </div>
      </div>

      <Overlay
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        label="Filter outfits"
        placement="right"
      >
        <div
          data-sheet-drag
          className="flex h-16 shrink-0 items-center justify-between thread-b px-5 max-md:h-13"
        >
          <h2 className="font-display text-2xl text-orange-deep">Filter</h2>
          <button
            type="button"
            onClick={() => setSheetOpen(false)}
            aria-label="Close filters"
            className="-mr-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-peach active:bg-peach"
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
          <SheetGroup title="Size">
            <ChoiceGroup
              label="Size"
              options={SIZES}
              value={filters.size}
              onChange={setFilter("size")}
              className="grid grid-cols-5 gap-1.5"
            />
          </SheetGroup>
          <SheetGroup title="Sort">
            <ChoiceGroup
              label="Sort"
              options={SORTS}
              value={sortBy}
              onChange={(id) => setSortBy(id as SortOrder)}
            />
          </SheetGroup>
          <SheetGroup title="Style">
            <ChoiceGroup
              label="Style"
              options={CRAFTS}
              value={filters.craft}
              onChange={setFilter("craft")}
            />
          </SheetGroup>
          <SheetGroup title="Season">
            <ChoiceGroup
              label="Season"
              options={SEASONS}
              value={filters.season}
              onChange={setFilter("season")}
            />
          </SheetGroup>
        </div>
        <div className="relative flex shrink-0 gap-2 bg-peach-soft px-5 pt-5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="seam-x absolute inset-x-0 top-1 text-orange" aria-hidden />
          <button type="button" onClick={clearAll} className="btn btn-outline">
            Clear
          </button>
          <button
            type="button"
            onClick={() => setSheetOpen(false)}
            className="btn btn-primary flex-1 tabular-nums"
          >
            Show {countLabel}
          </button>
        </div>
      </Overlay>

      <div className="gutter space-y-4 pb-5 max-lg:hidden">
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
              {SORTS.map((sort) => (
                <option key={sort.id} value={sort.id}>
                  {sort.label}
                </option>
              ))}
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
          className="rounded-xl bg-peach-soft p-4 sm:p-5"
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
      </div>

      {filtered.length > 0 ? (
        <ProductGrid products={filtered} eagerCount={3} />
      ) : (
        <EmptyState title="Nothing matches">
          <button
            type="button"
            onClick={clearAll}
            className="btn btn-primary"
          >
            Show all outfits
          </button>
          <Link href="/customize" className="btn btn-outline">
            Customize
          </Link>
        </EmptyState>
      )}
    </>
  );
}
