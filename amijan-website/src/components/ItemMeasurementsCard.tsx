import React from "react";
import type { ItemMeasurement } from "@/data/products";
import { DetailRow } from "@/components/DetailRow";

interface ItemMeasurementsCardProps {
  measurements: ItemMeasurement[];
  selectedSize: string;
  onSelectSize?: (size: string) => void;
  /** Only the age it fits, for use beside the size picker. */
  compact?: boolean;
}

export function ItemMeasurementsCard({
  measurements,
  selectedSize,
  onSelectSize,
  compact = false,
}: ItemMeasurementsCardProps) {
  const active = measurements.find((m) => m.size === selectedSize) ?? measurements[0];
  if (!active) return null;

  // The data holds either an estimate ("~8–9 yrs") or "To confirm".
  const age = active.approxAge?.startsWith("~")
    ? `About ${active.approxAge.slice(1).replace("yrs", "years")}`
    : `Age: ${active.approxAge?.toLowerCase() ?? "to confirm"}`;
  const fits = active.isConfirmed ? age : `${age} (draft)`;

  if (compact) {
    return <p className="text-sm text-muted">{fits}</p>;
  }

  const rows = [
    ["Trouser length", active.trouserLength],
    ["Shirt length", active.shirtLength],
    ["Chest", active.chest],
    ["Shoulder", active.shoulder],
    ["Armhole", active.armhole],
    ["Sleeves", active.sleeves],
  ];

  return (
    <div>
      <h2 className="font-display text-2xl text-orange-deep sm:text-3xl">
        Size {active.size}, in inches
      </h2>
      {!active.isConfirmed && <p className="mt-2 text-[0.9375rem] text-muted">Draft</p>}

      {measurements.length > 1 && (
        <div role="group" aria-label="Show measurements for" className="mt-4 flex flex-wrap gap-1.5">
          {measurements.map((m) => (
            <button
              key={m.size}
              type="button"
              aria-pressed={m.size === active.size}
              onClick={() => onSelectSize?.(m.size)}
              className="choice"
            >
              Size {m.size}
            </button>
          ))}
        </div>
      )}

      <dl className="mt-4 grid thread-t sm:grid-cols-2 sm:gap-x-10">
        {rows.map(([label, value]) => (
          <DetailRow key={label} label={label}>
            <span className="font-semibold tabular-nums">{value}</span>
          </DetailRow>
        ))}
      </dl>

      {active.note && (
        <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted">{active.note}</p>
      )}
    </div>
  );
}
