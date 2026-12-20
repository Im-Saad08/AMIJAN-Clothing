import React from "react";
import { SIZE_CHART } from "@/data/site-config";

export function SizeGuideTable() {
  return (
    <div className="bg-white rounded-2xl border border-[#EAE1D7] overflow-hidden shadow-2xs">
      <div className="px-6 py-4 bg-gradient-to-r from-[#EFEAF6] via-[#FDFBF7] to-[#E3F2EC] border-b border-[#EAE1D7] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Children’s Size Chart
          </h3>
          <p className="text-xs text-[#665B68]">
            All measurements are in inches · Editable as sizing is finalised
          </p>
        </div>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white text-[#8A6AA4] border border-[#EAE1D7] self-start sm:self-auto">
          Sizes 20 – 34
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#EFEAF6]/70 text-[#2F2730] border-b border-[#EAE1D7]">
              <th className="py-3.5 px-4 font-semibold">Trouser Length</th>
              <th className="py-3.5 px-4 font-semibold">Approx. Age (Draft)</th>
              <th className="py-3.5 px-4 font-semibold">Shirt Length</th>
              <th className="py-3.5 px-4 font-semibold text-center">Chest</th>
              <th className="py-3.5 px-4 font-semibold text-center">Shoulder</th>
              <th className="py-3.5 px-4 font-semibold text-center">Arm-hole</th>
              <th className="py-3.5 px-4 font-semibold text-center">Sleeves</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE1D7]">
            {SIZE_CHART.map((row) => (
              <tr
                key={row.trouserLength}
                className="hover:bg-[#FDFBF7] transition-colors"
              >
                <td className="py-3 px-4 font-semibold text-[#8A6AA4]">
                  {row.trouserLength}&quot;
                </td>
                <td className="py-3 px-4 text-xs text-[#665B68] whitespace-nowrap">
                  {row.approxAgeDraft}
                </td>
                <td className="py-3 px-4 text-xs sm:text-sm text-[#665B68]">
                  {row.shirtLength}
                </td>
                <td className="py-3 px-4 text-center text-[#2F2730]">{row.chest}&quot;</td>
                <td className="py-3 px-4 text-center text-[#2F2730]">{row.shoulder}&quot;</td>
                <td className="py-3 px-4 text-center text-[#2F2730]">{row.armhole}&quot;</td>
                <td className="py-3 px-4 text-center text-[#2F2730]">{row.sleeves}&quot;</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 bg-[#F7F2EB]/60 border-t border-dashed border-[#D6C8E4] text-xs text-[#665B68] space-y-1">
        <p>
          Note: Shirt length depends on the style of the dress (peplum, A-line kurta, or kalidar frock).
        </p>
        <p>
          Size 18 measurements are pending confirmation from the store owner and are shown directly on Size 18 product pages once finalised.
        </p>
      </div>
    </div>
  );
}
