import Image from "next/image";
import Link from "next/link";
import { DetailRow } from "@/components/DetailRow";
import { PageHeader } from "@/components/PageHeader";
import { SizeGuideTable } from "@/components/SizeGuideTable";

const STEPS = [
  ["Trouser length", "From the top of the waistband down to the ankle hem."],
  ["Chest", "Flat across the garment just under the armholes (front width)."],
  ["Shoulder", "Straight across from one shoulder seam to the other."],
  ["Sleeves", "From the shoulder seam down to the cuff edge."],
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader title="Children’s size guide">
        <p>Compare a comfortable outfit your child already wears with our chart below.</p>
      </PageHeader>

      <div className="gutter">
        <SizeGuideTable />
      </div>

      <div className="gutter grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <section>
          <h2 className="font-display text-3xl text-plum-800">How to measure</h2>
          <dl className="mt-5 border-t border-line">
            {STEPS.map(([label, text]) => (
              <DetailRow key={label} label={label}>
                {text}
              </DetailRow>
            ))}
          </dl>
          <p className="mt-6 leading-relaxed">
            Need help choosing?{" "}
            <Link href="/contact" className="text-link">
              Message us with your child’s measurements
            </Link>
            .
          </p>
        </section>

        <figure>
          <Image
            src="/images/size chart.jpeg"
            alt="AMIJAN’s original size chart"
            width={1600}
            height={1155}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-auto w-full border border-line"
          />
          <figcaption className="mt-3 text-sm text-muted">
            The original chart supplied by AMIJAN
          </figcaption>
        </figure>
      </div>
    </>
  );
}
