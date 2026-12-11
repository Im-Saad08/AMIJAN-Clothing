import React from "react";

export default function ReturnsPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FDF3D7] text-[#7D5E18]">
          Editable Draft Placeholder — Pending Store Owner Approval
        </span>
        <h1 className="font-serif-brand text-4xl font-semibold text-[#2F2730]">
          Returns & Exchange Policy
        </h1>
      </div>

      <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#4D424E] leading-relaxed">
        <p>
          This page is a structured draft placeholder. Final return, exchange, and size-swap windows will be published once approved by AMIJAN.
        </p>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Size Assistance Before Ordering
          </h2>
          <p>
            Because our outfits are home-stitched in specific sizes, we encourage parents to review our Children’s Size Guide (inches) or confirm measurements on WhatsApp before dispatch.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Exchange Conditions (Draft)
          </h2>
          <p>
            Unworn, unwashed outfits with original tags/packaging may be eligible for size exchange (subject to stock availability) within an approved timeframe set by the store owner.
          </p>
        </section>
      </div>
    </div>
  );
}
