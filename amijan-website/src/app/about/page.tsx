import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";
import { DraftNote } from "@/components/DraftNote";

const PROMISES = [
  {
    title: "Motherly care",
    text: "Soft seams, thoughtful necklines, and comfortable fits chosen with little girls in mind.",
  },
  {
    title: "Quality Khaddar",
    text: "Our current collection features pure, durable Khaddar suited for Pakistani weather and everyday warmth.",
  },
  {
    title: "A thoughtful surprise",
    text: "Every order arrives with a complimentary mystery gift to bring an extra smile to your child.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="grid md:grid-cols-2">
        <div className="relative aspect-[4/5] bg-plum-100 md:aspect-auto md:min-h-[40rem]">
          <Image
            src="/images/size 26.jpeg"
            alt="A black AMIJAN outfit with gold appliqué, on its hanger"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-16 lg:py-20">
          <h1 className="font-display text-4xl leading-[1.08] text-plum-800 sm:text-5xl lg:text-6xl">
            About AMIJAN
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed">{SITE_CONFIG.aboutIntro}</p>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">
            Rooted in {SITE_CONFIG.location}, AMIJAN focuses on handmade, home-stitched
            Khaddar outfits designed specifically for little girls, combining breathable
            fabrics, neat lace and trim finishing, and comfortable silhouettes that let
            children move freely.
          </p>
          <div className="mt-8 max-w-[58ch]">
            <DraftNote>
              Space reserved for the founder’s personal note or family sewing story once
              supplied and approved by the store owner.
            </DraftNote>
          </div>
        </div>
      </section>

      <section className="gutter grid gap-10 py-16 md:grid-cols-3 lg:gap-16 lg:py-24">
        {PROMISES.map((promise) => (
          <div key={promise.title}>
            <h2 className="font-display text-2xl text-plum-800">{promise.title}</h2>
            <p className="mt-3 max-w-[42ch] leading-relaxed text-muted">{promise.text}</p>
          </div>
        ))}
      </section>

      <section className="gutter flex flex-wrap gap-3 pb-20">
        <Link href="/shop" className="btn btn-primary">
          Shop all outfits
        </Link>
        <Link href="/craftsmanship" className="btn btn-outline">
          See how they are made
        </Link>
      </section>
    </>
  );
}
