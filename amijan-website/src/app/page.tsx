import React from "react";
import Link from "next/link";
import { ArrowRight, Gift, Sparkles, Scissors, Ruler } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDFBF7] via-[#EFEAF6]/55 to-[#FCE8DD]/45 border-b border-[#EAE1D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE1D7] text-xs font-medium text-[#8A6AA4] shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#EB6B73]" />
                <span>{SITE_CONFIG.tagline}</span>
              </div>

              <h1 className="font-serif-brand text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2F2730] leading-[1.1]">
                {SITE_CONFIG.heroHeading}
              </h1>

              <p className="text-base sm:text-lg text-[#665B68] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {SITE_CONFIG.heroSubheading}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors shadow-xs"
                >
                  <span>Shop the Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/customize"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#4D424E] text-sm font-semibold border border-[#EAE1D7] hover:border-[#8A6AA4] hover:text-[#8A6AA4] transition-colors"
                >
                  <span>Customize an Outfit</span>
                </Link>
              </div>

              {/* Craft Pills */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-[#665B68]">
                <span className="px-3 py-1 rounded-full bg-[#E3F2EC] text-[#2F5E44] font-medium">
                  Exclusively for Little Girls
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FDF3D7] text-[#7D5E18] font-medium">
                  Stitched by Hand at Home
                </span>
              </div>
            </div>

            {/* Right Editorial Photo Collage (AMIJAN's Actual Girl-Model Outfits) */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto">
                <div className="space-y-3 sm:space-y-4">
                  <Link
                    href="/products/emerald-geometric-peplum-set"
                    className="block aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-[#F7F2EB]"
                  >
                    <img
                      src="/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg"
                      alt="Emerald Geometric Peplum Khaddar Dress"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link
                    href="/products/marigold-midnight-floral-ruffle-frock"
                    className="block aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-sm bg-[#F7F2EB]"
                  >
                    <img
                      src="/images/22.jpeg"
                      alt="Marigold and Midnight Floral Ruffle Frock"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </div>

                <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-10">
                  <Link
                    href="/products/mint-floral-frock-cropped-jacket"
                    className="block aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-sm bg-[#F7F2EB]"
                  >
                    <img
                      src="/images/WhatsApp Image 2026-11-24 at 19.23.49.2.jpeg"
                      alt="Mint Floral Frock and Cropped Jacket"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link
                    href="/products/crimson-ivory-buti-kurta-set"
                    className="block aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-[#F7F2EB]"
                  >
                    <img
                      src="/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg"
                      alt="Crimson Ivory-Buti Kurta Set"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Main Pillars: Casual · Formal · Customize */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
            Explore AMIJAN
          </p>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#2F2730]">
            Casual, Formal & Custom Stitching
          </h2>
          <p className="text-sm text-[#665B68]">
            Browse Summer & Winter styles in Printed (Home-Stitched) and Hand-Embroidered designs, or request a custom fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/collections/casual"
            className="group rounded-2xl overflow-hidden bg-white border border-[#EAE1D7] hover:shadow-md transition-all flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F7F2EB] overflow-hidden">
              <img
                src="/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg"
                alt="Casual Little Girls Wear"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 bg-[#E3F2EC]/45 flex-1">
              <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730] group-hover:text-[#2F5E44] transition-colors">
                Casual Wear
              </h3>
              <p className="text-xs sm:text-sm text-[#665B68] mt-1">
                Summer & Winter · Printed & Hand-Embroidered everyday comfort.
              </p>
            </div>
          </Link>

          <Link
            href="/collections/formal"
            className="group rounded-2xl overflow-hidden bg-white border border-[#EAE1D7] hover:shadow-md transition-all flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F7F2EB] overflow-hidden">
              <img
                src="/images/size 18.jpeg"
                alt="Formal Little Girls Wear"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 bg-[#F7DCE0]/45 flex-1">
              <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730] group-hover:text-[#9E3B44] transition-colors">
                Formal Wear
              </h3>
              <p className="text-xs sm:text-sm text-[#665B68] mt-1">
                Mirror-work, appliqué & layered frocks for special occasions.
              </p>
            </div>
          </Link>

          <Link
            href="/customize"
            className="group rounded-2xl overflow-hidden bg-white border border-[#EAE1D7] hover:shadow-md transition-all flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F7F2EB] overflow-hidden">
              <img
                src="/images/size 26.2.jpeg"
                alt="Custom Home-Stitched Outfits"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 bg-[#EFEAF6]/55 flex-1">
              <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730] group-hover:text-[#8A6AA4] transition-colors">
                Customize an Outfit
              </h3>
              <p className="text-xs sm:text-sm text-[#665B68] mt-1">
                Share your girl’s size, design notes, and inspiration photos.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Featured Outfits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dashed border-[#D6C8E4] pb-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
              Home-Stitched Little Girls’ Wear
            </p>
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#2F2730] mt-1">
              Our Current Outfits
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8A6AA4] hover:text-[#6E508A]"
          >
            <span>View all {PRODUCTS.length} outfits</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Tasteful Mystery Gift Highlight */}
      {SITE_CONFIG.mysteryGift.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#EFEAF6] via-[#FDF3D7]/70 to-[#F7DCE0]/60 border border-[#EAE1D7] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#EAE1D7] flex items-center justify-center text-[#EB6B73] shrink-0 shadow-2xs">
                <Gift className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
                  A Thoughtful Extra
                </p>
                <h2 className="font-serif-brand text-2xl sm:text-3xl font-semibold text-[#2F2730]">
                  A Little Surprise with Every Order
                </h2>
                <p className="text-sm text-[#4D424E] leading-relaxed">
                  Every AMIJAN parcel includes a little surprise for your girl—such as cute hair bands, hair pins, or sweet treats—tucked inside with love.
                </p>
              </div>
            </div>

            <Link
              href="/shop"
              className="px-6 py-3 rounded-full bg-white text-[#2F2730] text-sm font-semibold border border-[#EAE1D7] hover:border-[#8A6AA4] transition-colors shrink-0"
            >
              Browse Outfits
            </Link>
          </div>
        </section>
      )}

      {/* 5. From Ammi's Sewing Table — 3-Step Storytelling & How to Order */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
            Handmade & Home-Stitched
          </p>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#2F2730]">
            From Ammi’s Sewing Table to Your Home
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFEAF6] text-[#6E508A]">
              Step 1
            </span>
            <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              Handpicked Fabrics
            </h3>
            <p className="text-sm text-[#665B68] leading-relaxed">
              Soft, breathable Khaddar and seasonal prints chosen specifically for little girls’ comfort.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E3F2EC] text-[#2F5E44]">
              Step 2
            </span>
            <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              Stitched by a Mother’s Hands
            </h3>
            <p className="text-sm text-[#665B68] leading-relaxed">
              Cut and sewn at home with neat inner seams, delicate lace trims, and thoughtful detailing.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FCE8DD] text-[#8A4D2A]">
              Step 3
            </span>
            <h3 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              Packed with a Surprise
            </h3>
            <p className="text-sm text-[#665B68] leading-relaxed">
              Ordered easily via Shopping Bag or WhatsApp, and delivered with a little surprise gift inside.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Craftsmanship & Size Guide Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#E3F2EC]/55 border border-[#EAE1D7] p-7 sm:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#3A7D5C] border border-[#EAE1D7]">
                <Scissors className="w-5 h-5" />
              </div>
              <h2 className="font-serif-brand text-2xl sm:text-3xl font-semibold text-[#2F2730]">
                Every Stitch, Made with Care
              </h2>
              <p className="text-sm text-[#4D424E] leading-relaxed">
                {SITE_CONFIG.aboutIntro}
              </p>
            </div>
            <Link
              href="/craftsmanship"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5E44] hover:underline"
            >
              <span>Read About Our Craftsmanship</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#EFEAF6]/65 border border-[#EAE1D7] p-7 sm:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#8A6AA4] border border-[#EAE1D7]">
                <Ruler className="w-5 h-5" />
              </div>
              <h2 className="font-serif-brand text-2xl sm:text-3xl font-semibold text-[#2F2730]">
                Find the Right Fit (Sizes 18–34)
              </h2>
              <p className="text-sm text-[#4D424E] leading-relaxed">
                Check exact trouser length, chest, shoulder, arm-hole, and sleeve measurements in inches before ordering.
              </p>
            </div>
            <Link
              href="/size-guide"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E508A] hover:underline"
            >
              <span>View Children’s Size Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
