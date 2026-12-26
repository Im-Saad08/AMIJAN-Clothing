import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DraftNote } from "@/components/DraftNote";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "How we make them" };

const CRAFT_PILLARS = [
  { title: "Soft Khaddar", desc: "Warm without stiffness." },
  { title: "Stitched at home", desc: "Small batches with clean inner seams." },
  { title: "Neat finishing", desc: "Crochet lace, mirror-work and piping." },
];

const PHOTOS = [
  {
    src: "/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg",
    alt: "Mirror trim and pleated detailing on a mustard Khaddar outfit",
  },
  {
    src: "/images/WhatsApp Image 2026-11-24 at 19.23.30.jpeg",
    alt: "Cropped jacket and lace border detailing on a mint Khaddar outfit",
  },
];

export default function CraftsmanshipPage() {
  return (
    <>
      <PageHeader title="How we make them" />

      <div className="grid grid-cols-2 gap-0.5 sm:gap-1">
        {PHOTOS.map((photo) => (
          <div key={photo.src} className="relative aspect-[3/4] bg-peach lg:aspect-square">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="50vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <section className="gutter grid gap-8 py-14 md:grid-cols-3 lg:gap-16 lg:py-20">
        {CRAFT_PILLARS.map((item) => (
          <div key={item.title}>
            <h2 className="font-display text-2xl text-orange-deep lg:text-3xl">{item.title}</h2>
            <p className="mt-2 text-lg text-muted">{item.desc}</p>
          </div>
        ))}
      </section>

      <div className="gutter flex flex-wrap items-center gap-x-8 gap-y-6 pb-20">
        <Link href="/shop" className="btn btn-primary">
          Shop outfits
        </Link>
        <DraftNote>Our own sewing photos will go here.</DraftNote>
      </div>
    </>
  );
}
