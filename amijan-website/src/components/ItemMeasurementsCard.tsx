import React from "react";
import type { ItemMeasurement } from "@/data/products";
import { DetailRow } from "@/components/DetailRow";

interface ItemMeasurementsCardProps {
  measurements: ItemMeasurement[];
  selectedSize: string;
  onSelectSize?: (size: string) => void;
  /** Three key measurements only, for use beside the size picker. */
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

  // The data holds either an estimate ("~8–9 yrs") or "Pending confirmation".
  const age = active.approxAge?.replace("~", "about ").toLowerCase();

  if (compact) {
    return (
      <div className="space-y-1 text-sm leading-relaxed">
        <p>
          <span className="font-semibold">Size {active.size}</span>
          {age && `, age ${age}`}
        </p>
        <p className="text-muted">
          Trouser {active.trouserLength}, chest {active.chest}, sleeves {active.sleeves}
        </p>
        {!active.isConfirmed && (
          <p className="text-muted">
            Draft from our chart. Please confirm the shirt length on WhatsApp.
          </p>
        )}
      </div>
    );
  }

  const rows = [
    ["Trouser length", active.trouserLength],
    ["Shirt length", active.shirtLength],
    ["Chest (flat)", active.chest],
    ["Shoulder", active.shoulder],
    ["Arm-hole", active.armhole],
    ["Sleeves", active.sleeves],
  ];

  return (
    <div>
      <h2 className="font-display text-2xl text-plum-800 sm:text-3xl">
        Measurements for size {active.size}
      </h2>
      <p className="mt-2 text-[0.9375rem] text-muted">
        In inches.
        {age && ` Age: ${age}.`}{" "}
        {active.isConfirmed ? "Confirmed for this outfit." : "Draft, pending confirmation."}
      </p>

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

      <dl className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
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
