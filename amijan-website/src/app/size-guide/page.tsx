import type { Metadata } from "next";
import Link from "next/link";
import { MeasureGuide } from "@/components/MeasureGuide";
import { SizeGuideTable } from "@/components/SizeGuideTable";

export const metadata: Metadata = { title: "Size guide" };

export default function SizeGuidePage() {
  return (
    <section className="grid lg:grid-cols-[5fr_7fr]">
      <MeasureGuide sizes="(min-width: 1024px) 42vw, 100vw" className="order-2 lg:order-1" />
      <div className="gutter order-1 flex min-w-0 flex-col justify-center pt-10 pb-10 sm:pt-14 lg:order-2 lg:px-14 lg:py-16">
        <h1 className="font-display text-4xl leading-[1.08] text-orange-deep sm:text-5xl lg:text-6xl">
          Size guide
        </h1>
        <p className="mt-4 mb-8 text-lg">Measure an outfit that fits her now.</p>
        <SizeGuideTable />
        <p className="mt-7">
          <Link href="/contact" className="text-link">
            Ask us about sizes
          </Link>
        </p>
      </div>
    </section>
  );
}
