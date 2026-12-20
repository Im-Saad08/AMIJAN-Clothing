import React from "react";
import Link from "next/link";
import { Scissors, Sparkles, CheckCircle2, Camera } from "lucide-react";

const CRAFT_PILLARS = [
  {
    title: "Thoughtful Fabric Selection",
    desc: "We work with soft, comfortable Khaddar suited for children’s skin, ensuring warmth without stiffness.",
  },
  {
    title: "Home-Stitched Precision",
    desc: "Each outfit is cut and stitched in small batches at home, with clean inner seams, reinforced plackets, and gentle gathers.",
  },
  {
    title: "Refined Finishing Touches",
    desc: "From scalloped crochet lace and mirror-work borders to fabric-covered buttons and contrast piping, every detail is balanced.",
  },
];

export default function CraftsmanshipPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-widest text-[#3A7D5C] font-semibold">
          Handmade in Pakistan
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Every Stitch, Made with Care
        </h1>
        <p className="text-sm sm:text-base text-[#665B68] leading-relaxed">
          Behind every AMIJAN dress is patience, neat tailoring, and attention to the small details that make a child’s outfit feel special.
        </p>
      </div>

      {/* Three Craftsmanship Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CRAFT_PILLARS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-3 shadow-2xs"
          >
            <Scissors className="w-5 h-5 text-[#8A6AA4]" />
            <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              {item.title}
            </h2>
            <p className="text-sm text-[#665B68] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Real Finished Outfit Detail Showcase */}
      <div className="rounded-3xl bg-[#F7F2EB] border border-[#EAE1D7] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-medium text-[#8A6AA4] border border-[#EAE1D7]">
            <Sparkles className="w-3.5 h-3.5 text-[#EB6B73]" />
            <span>Crafted for Comfort</span>
          </div>
          <h2 className="font-serif-brand text-3xl font-semibold text-[#2F2730]">
            Finished Outfits from Our Current Batch
          </h2>
          <ul className="space-y-2.5 text-sm text-[#4D424E]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#6BB36B] shrink-0 mt-0.5" />
              <span>Scalloped lace trims along hems, sleeves, and side slits</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#6BB36B] shrink-0 mt-0.5" />
              <span>Soft gathered yokes, ruffled collars, and collared cropped jackets</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#6BB36B] shrink-0 mt-0.5" />
              <span>Easy-wear elasticated trousers tailored to match each shirt</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block px-6 py-2.5 rounded-full bg-[#8A6AA4] text-white text-sm font-medium hover:bg-[#775890] transition-colors"
            >
              View Finished Outfits
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg"
            alt="Mirror trim and pleated detailing on AMIJAN mustard Khaddar outfit"
            className="rounded-2xl border-4 border-white shadow-sm aspect-[3/4] object-cover"
          />
          <img
            src="/images/WhatsApp Image 2026-11-24 at 19.23.30.jpeg"
            alt="Cropped jacket and lace border detailing on AMIJAN mint Khaddar outfit"
            className="rounded-2xl border-4 border-white shadow-sm aspect-[3/4] object-cover"
          />
        </div>
      </div>

      {/* Behind-the-Scenes Photo Placeholder (No fake stock photos) */}
      <div className="rounded-2xl bg-white border border-dashed border-[#D6C8E4] p-8 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#EFEAF6] flex items-center justify-center text-[#8A6AA4]">
          <Camera className="w-5 h-5" />
        </div>
        <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
          Behind-the-Scenes Gallery (Placeholder)
        </h3>
        <p className="text-sm text-[#665B68] max-w-xl mx-auto">
          This section is ready for authentic AMIJAN cutting, sewing, and finishing photographs once supplied by the store owner. No stock imagery is used.
        </p>
      </div>
    </div>
  );
}
