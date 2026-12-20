"use client";

import React from "react";
import { Ruler, CheckCircle2, Info } from "lucide-react";
import type { ItemMeasurement } from "@/data/products";

interface ItemMeasurementsCardProps {
  productName: string;
  measurements: ItemMeasurement[];
  selectedSize: string;
  onSelectSize?: (size: string) => void;
  compact?: boolean;
}

export function ItemMeasurementsCard({
  productName,
  measurements,
  selectedSize,
  onSelectSize,
  compact = false,
}: ItemMeasurementsCardProps) {
  const active =
    measurements.find((m) => m.size === selectedSize) ?? measurements[0];

  if (!active) return null;

  const stats = [
    { label: "Trouser Length", value: active.trouserLength },
    { label: "Shirt Length", value: active.shirtLength },
    { label: "Chest (flat)", value: active.chest },
    { label: "Shoulder", value: active.shoulder },
    { label: "Arm-hole", value: active.armhole },
    { label: "Sleeves", value: active.sleeves },
  ];

  if (compact) {
    return (
      <div className="rounded-xl bg-[#FDFBF7] border border-[#EAE1D7] p-3 text-xs space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#2F2730]">
            <Ruler className="w-3.5 h-3.5 text-[#8A6AA4]" />
            <span>Size {active.size} Measurements</span>
          </span>
          {active.approxAge && (
            <span className="text-[#665B68]">{active.approxAge}</span>
          )}
        </div>
        <div className="grid grid-cols-3 gap-x-3 gap-y-1 text-[#4D424E]">
          <span>Trouser: <strong className="text-[#2F2730]">{active.trouserLength}</strong></span>
          <span>Chest: <strong className="text-[#2F2730]">{active.chest}</strong></span>
          <span>Sleeves: <strong className="text-[#2F2730]">{active.sleeves}</strong></span>
        </div>
        {!active.isConfirmed && (
          <p className="text-[11px] text-[#7D5E18]">
            Draft from chart — confirm exact shirt length on WhatsApp before shipping.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-[#EAE1D7] overflow-hidden shadow-2xs">
      <div className="px-5 py-4 bg-gradient-to-r from-[#EFEAF6] via-[#FDFBF7] to-[#E3F2EC] border-b border-[#EAE1D7] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Ruler className="w-4 h-4 text-[#8A6AA4]" />
            <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              Exact Size for This Outfit
            </h2>
          </div>
          <p className="text-xs text-[#665B68]">
            {productName} · All measurements in inches
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {measurements.length > 1 &&
            measurements.map((m) => (
              <button
                key={m.size}
                type="button"
                onClick={() => onSelectSize?.(m.size)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  m.size === active.size
                    ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                    : "bg-white text-[#4D424E] border-[#EAE1D7] hover:border-[#8A6AA4]"
                }`}
              >
                Size {m.size}
              </button>
            ))}

          {active.isConfirmed ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#E3F2EC] text-[#2F5E44]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confirmed</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#FDF3D7] text-[#7D5E18]">
              <Info className="w-3.5 h-3.5" />
              <span>Draft — Pending Confirmation</span>
            </span>
          )}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dashed border-[#EAE1D7]">
          <span className="text-sm font-semibold text-[#2F2730]">
            Showing Size <span className="text-[#8A6AA4]">{active.size}</span>
          </span>
          {active.approxAge && (
            <span className="text-xs text-[#665B68] bg-[#F7F2EB] px-3 py-1 rounded-full">
              Approx. Age: <strong className="text-[#2F2730]">{active.approxAge}</strong>
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-[#FDFBF7] border border-[#EAE1D7] p-3.5 space-y-1"
            >
              <p className="text-xs text-[#665B68]">{stat.label}</p>
              <p className="text-sm sm:text-base font-semibold text-[#2F2730] break-words">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {active.note && (
          <p className="text-xs text-[#665B68] leading-relaxed bg-[#F7F2EB]/60 px-3.5 py-2.5 rounded-xl border border-dashed border-[#D6C8E4]">
            {active.note}
          </p>
        )}
      </div>
    </div>
  );
}
