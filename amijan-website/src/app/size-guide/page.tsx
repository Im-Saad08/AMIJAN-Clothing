import React from "react";
import { SizeGuideTable } from "@/components/SizeGuideTable";

export default function SizeGuidePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          Fit & Measurements
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Children’s Size Guide
        </h1>
        <p className="text-sm text-[#665B68]">
          Compare your child’s current comfortable outfit against our inch-based chart below.
        </p>
      </div>

      <SizeGuideTable />

      {/* Measuring Tips & Original Chart Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-3">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            How to Measure
          </h2>
          <ul className="space-y-2.5 text-sm text-[#4D424E] leading-relaxed">
            <li>
              <strong>Trouser Length:</strong> Measure from the top of the waistband down to the ankle hem.
            </li>
            <li>
              <strong>Chest:</strong> Measure flat across the garment just under the armholes (front width).
            </li>
            <li>
              <strong>Shoulder:</strong> Measure straight across from one shoulder seam to the other.
            </li>
            <li>
              <strong>Sleeves:</strong> Measure from the shoulder seam down to the cuff edge.
            </li>
          </ul>
          <p className="text-xs text-[#665B68] pt-2 border-t border-dashed border-[#EAE1D7]">
            Need help choosing a size? Message us on WhatsApp with your child’s measurements.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#EAE1D7] p-4 space-y-2">
          <p className="text-xs font-medium text-[#665B68] px-1">
            Supplied Reference Chart Image
          </p>
          <img
            src="/images/size chart.jpeg"
            alt="AMIJAN Size Chart Reference"
            className="w-full rounded-xl border border-[#EAE1D7]"
          />
        </div>
      </div>
    </div>
  );
}
