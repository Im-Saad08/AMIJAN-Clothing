import type { Metadata } from "next";
import Link from "next/link";
import { DetailRow } from "@/components/DetailRow";
import { PageHeader } from "@/components/PageHeader";
import { SizeGuideTable } from "@/components/SizeGuideTable";

export const metadata: Metadata = { title: "Size guide" };

const STEPS = [
  ["Trouser length", "Waistband to ankle hem"],
  ["Chest", "Straight across, under the arms"],
  ["Shoulder", "Shoulder seam to shoulder seam"],
  ["Sleeves", "Shoulder seam to cuff"],
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader title="Size guide">
        <p>Lay an outfit that fits her flat, then measure it in inches.</p>
      </PageHeader>

      <div className="gutter">
        <SizeGuideTable />
      </div>

      <section className="gutter max-w-3xl py-16 lg:py-20">
        <h2 className="font-display text-3xl text-orange-deep">How to measure</h2>
        <dl className="mt-5 border-t border-line">
          {STEPS.map(([label, text]) => (
            <DetailRow key={label} label={label}>
              {text}
            </DetailRow>
          ))}
        </dl>
        <Link href="/contact" className="text-link mt-6 inline-block">
          Ask us about sizes
        </Link>
      </section>
    </>
  );
}
