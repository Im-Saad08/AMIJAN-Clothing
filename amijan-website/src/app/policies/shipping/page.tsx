import React from "react";
import { SITE_CONFIG } from "@/data/site-config";

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FDF3D7] text-[#7D5E18]">
          Editable Draft Placeholder — Pending Store Owner Approval
        </span>
        <h1 className="font-serif-brand text-4xl font-semibold text-[#2F2730]">
          Shipping & Delivery Policy
        </h1>
      </div>

      <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#4D424E] leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Service Area
          </h2>
          <p>{SITE_CONFIG.shipping.serviceAreas} (dispatching from {SITE_CONFIG.location}).</p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Delivery Charges (Draft)
          </h2>
          <p>
            Configurable flat shipping rate: <strong>PKR {SITE_CONFIG.shipping.flatRatePkr}</strong>. Orders above{" "}
            <strong>PKR {SITE_CONFIG.shipping.freeShippingThresholdPkr.toLocaleString("en-PK")}</strong> qualify for free delivery (subject to final approval).
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Estimated Dispatch & Delivery Time
          </h2>
          <p>{SITE_CONFIG.shipping.estimatedDays}</p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Order Confirmation
          </h2>
          <p>
            Currently, orders are placed and confirmed directly via WhatsApp. No online payment gateway or automated courier integration is active yet.
          </p>
        </section>
      </div>
    </div>
  );
}
