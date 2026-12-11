"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site-config";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          Customer Support
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-[#665B68]">
          Answers about our home-stitched Khaddar outfits, sizing, Mystery Gift, and WhatsApp ordering.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl bg-white border border-[#EAE1D7] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FDFBF7] transition-colors"
              >
                <span className="font-serif-brand text-xl font-semibold text-[#2F2730]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#8A6AA4] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-sm text-[#4D424E] leading-relaxed border-t border-dashed border-[#EAE1D7]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
