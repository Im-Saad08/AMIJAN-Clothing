import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FDF3D7] text-[#7D5E18]">
          Editable Draft Placeholder — Pending Store Owner Approval
        </span>
        <h1 className="font-serif-brand text-4xl font-semibold text-[#2F2730]">
          Privacy Policy
        </h1>
      </div>

      <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#4D424E] leading-relaxed">
        <p>
          This Privacy Policy is a draft placeholder awaiting final review by the AMIJAN store owner.
        </p>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Local Browser Storage
          </h2>
          <p>
            This prototype stores your Shopping Bag and Wishlist locally in your browser (<code>localStorage</code>) for convenience. No personal data is transmitted to a backend database from this storefront.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            WhatsApp Inquiries & Orders
          </h2>
          <p>
            When you choose to place an order or send an inquiry via WhatsApp, your message and any delivery details you enter are shared directly with AMIJAN via WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
}
