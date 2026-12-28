import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DraftNote } from "@/components/DraftNote";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "How we make them" };

/** Close-ups cropped from our own product photos; `focus` is the point to zoom in on. */
const CRAFT = [
  {
    title: "Soft Khaddar",
    src: "/images/WhatsApp Image 2026-11-24 at 19.23.31_2.jpeg",
    alt: "Gathered camel Khaddar with a sage vine print",
    focus: "48% 42%",
  },
  {
    title: "Stitched at home",
    src: "/images/WhatsApp Image 2026-11-24 at 19.23.31_3.jpeg",
    alt: "Navy piping stitched round a curved turquoise waistcoat front",
    focus: "52% 18%",
  },
  {
    title: "Lace and mirror-work",
    src: "/images/WhatsApp Image 2026-11-24 at 19.23.31.jpeg",
    alt: "Two rows of mirror-work above the hem of a mustard kurta",
    focus: "48% 62%",
  },
];

export default function CraftsmanshipPage() {
  return (
    <>
      <PageHeader title="Every stitch, made with care" />

      <div className="grid gap-0.5 sm:grid-cols-3 sm:gap-1">
        {CRAFT.map((item) => (
          <div
            key={item.title}
            className="relative aspect-square overflow-hidden bg-peach sm:aspect-[3/4]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 640px) 67vw, 200vw"
              loading="eager"
              className="scale-200 object-cover"
              style={{ objectPosition: item.focus, transformOrigin: item.focus }}
            />
            <div className="photo-caption">
              <h2 className="font-display text-2xl leading-tight lg:text-4xl">{item.title}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="gutter flex flex-wrap items-center justify-between gap-6 py-12 lg:py-16">
        <Link href="/shop" className="btn btn-primary">
          Shop outfits
        </Link>
        <DraftNote>Our own sewing photos to come.</DraftNote>
      </div>
    </>
  );
}
