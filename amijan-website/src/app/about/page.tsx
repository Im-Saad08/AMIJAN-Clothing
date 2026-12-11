import React from "react";
import Link from "next/link";
import { Heart, Sparkles, Gift, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      {/* Header */}
      <div className="text-center space-y-4">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          Our Story & Promise
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          About AMIJAN
        </h1>
        <p className="font-serif-brand text-xl sm:text-2xl italic text-[#8A6AA4]">
          “{SITE_CONFIG.tagline}”
        </p>
      </div>

      {/* Main Story Card */}
      <div className="rounded-3xl bg-white border border-[#EAE1D7] p-8 sm:p-12 shadow-2xs space-y-6">
        <p className="text-base sm:text-lg text-[#2F2730] leading-relaxed">
          {SITE_CONFIG.aboutIntro}
        </p>
        <p className="text-sm sm:text-base text-[#665B68] leading-relaxed">
          Rooted in {SITE_CONFIG.location}, AMIJAN focuses on handmade, home-stitched Khaddar outfits designed specifically for little girls—combining breathable fabrics, neat lace and trim finishing, and comfortable silhouettes that let children move freely.
        </p>

        {/* Editable Founder Note Placeholder */}
        <div className="p-5 rounded-2xl bg-[#FDFBF7] border border-dashed border-[#D6C8E4] text-xs sm:text-sm text-[#665B68]">
          <p className="font-semibold text-[#8A6AA4] mb-1">
            Editable Brand Story Section (Draft Placeholder)
          </p>
          <p>
            Space reserved for the founder’s personal note or family sewing story once supplied and approved by the store owner.
          </p>
        </div>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-[#EFEAF6]/60 border border-[#EAE1D7] p-6 space-y-2.5">
          <Heart className="w-6 h-6 text-[#EB6B73]" />
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Motherly Care
          </h2>
          <p className="text-sm text-[#4D424E] leading-relaxed">
            Soft seams, thoughtful necklines, and comfortable fits chosen with little girls in mind.
          </p>
        </div>

        <div className="rounded-2xl bg-[#E3F2EC]/60 border border-[#EAE1D7] p-6 space-y-2.5">
          <Sparkles className="w-6 h-6 text-[#3A7D5C]" />
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            Quality Khaddar
          </h2>
          <p className="text-sm text-[#4D424E] leading-relaxed">
            Our current collection features pure, durable Khaddar suited for Pakistani weather and everyday warmth.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FCE8DD]/60 border border-[#EAE1D7] p-6 space-y-2.5">
          <Gift className="w-6 h-6 text-[#E59247]" />
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
            A Thoughtful Surprise
          </h2>
          <p className="text-sm text-[#4D424E] leading-relaxed">
            Every order arrives with a complimentary mystery gift to bring an extra smile to your child.
          </p>
        </div>
      </div>

      <div className="text-center flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors"
        >
          <span>Shop the Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/craftsmanship"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border border-[#EAE1D7] text-[#4D424E] text-sm font-semibold hover:border-[#8A6AA4] transition-colors"
        >
          <span>Explore Our Craftsmanship</span>
        </Link>
      </div>
    </div>
  );
}
