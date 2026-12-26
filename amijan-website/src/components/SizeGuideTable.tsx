import React from "react";
import { SIZE_CHART } from "@/data/site-config";

// Until the owner supplies real shirt lengths every row holds the same sentence,
// which the note below the table already covers.
const HAS_SHIRT_LENGTHS = new Set(SIZE_CHART.map((row) => row.shirtLength)).size > 1;

const HEADINGS = [
  "Trouser",
  "Age (draft)",
  ...(HAS_SHIRT_LENGTHS ? ["Shirt length"] : []),
  "Chest",
  "Shoulder",
  "Armhole",
  "Sleeves",
];

export function SizeGuideTable() {
  return (
    <div>
      {/* Too wide for a phone, so the first column stays put while the rest scroll. */}
      <div
        role="region"
        aria-label="Children’s size chart"
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className="w-full border-collapse text-left text-[0.9375rem] whitespace-nowrap">
          <thead>
            <tr className="bg-peach text-ink">
              {HEADINGS.map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-3 text-sm font-semibold first:sticky first:left-0 first:bg-peach"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {SIZE_CHART.map((row) => (
              <tr key={row.trouserLength} className="border-b border-line">
                <th
                  scope="row"
                  className="sticky left-0 bg-white px-4 py-3 font-semibold"
                >
                  {row.trouserLength}&quot;
                </th>
                <td className="px-4 py-3">{row.approxAgeDraft}</td>
                {HAS_SHIRT_LENGTHS && <td className="px-4 py-3">{row.shirtLength}</td>}
                <td className="px-4 py-3">{row.chest}&quot;</td>
                <td className="px-4 py-3">{row.shoulder}&quot;</td>
                <td className="px-4 py-3">{row.armhole}&quot;</td>
                <td className="px-4 py-3">{row.sleeves}&quot;</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-muted">
        In inches. Shirt length varies by style. Size 18 to be confirmed.
      </p>
    </div>
  );
}
