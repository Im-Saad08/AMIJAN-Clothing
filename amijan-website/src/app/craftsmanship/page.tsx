import Image from "next/image";
import Link from "next/link";
import { DraftNote } from "@/components/DraftNote";
import { PageHeader } from "@/components/PageHeader";

const CRAFT_PILLARS = [
  {
    title: "Thoughtful fabric selection",
    desc: "We work with soft, comfortable Khaddar suited for children’s skin, ensuring warmth without stiffness.",
  },
  {
    title: "Home-stitched precision",
    desc: "Each outfit is cut and stitched in small batches at home, with clean inner seams, reinforced plackets, and gentle gathers.",
  },
  {
    title: "Refined finishing touches",
    desc: "From scalloped crochet lace and mirror-work borders to fabric-covered buttons and contrast piping, every detail is balanced.",
  },
];

const DETAILS = [
  "Scalloped lace trims along hems, sleeves, and side slits",
  "Soft gathered yokes, ruffled collars, and collared cropped jackets",
  "Easy-wear elasticated trousers tailored to match each shirt",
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
      <PageHeader title="Every stitch, made with care">
        <p>
          Behind every AMIJAN dress is patience, neat tailoring, and attention to the small
          details that make a child’s outfit feel special.
        </p>
      </PageHeader>

      <div className="grid grid-cols-2 gap-0.5 sm:gap-1">
        {PHOTOS.map((photo) => (
          <div key={photo.src} className="relative aspect-[3/4] bg-plum-100 lg:aspect-square">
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

      <section className="gutter grid gap-10 py-16 md:grid-cols-3 lg:gap-16 lg:py-24">
        {CRAFT_PILLARS.map((item) => (
          <div key={item.title}>
            <h2 className="font-display text-2xl text-plum-800">{item.title}</h2>
            <p className="mt-3 max-w-[42ch] leading-relaxed text-muted">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="on-plum gutter bg-plum-800 py-16 text-white lg:py-24">
        <h2 className="max-w-[18ch] font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
          What to look for in our current outfits
        </h2>
        <ul className="mt-8 max-w-3xl">
          {DETAILS.map((detail) => (
            <li key={detail} className="border-t border-plum-600 py-4 text-lg leading-relaxed">
              {detail}
            </li>
          ))}
        </ul>
        <Link href="/shop" className="btn btn-light mt-6">
          Shop all outfits
        </Link>
      </section>

      <div className="gutter py-12">
        <div className="max-w-3xl">
          <DraftNote>
            This page is ready for authentic AMIJAN cutting, sewing, and finishing
            photographs once supplied by the store owner. No stock imagery is used.
          </DraftNote>
        </div>
      </div>
    </>
  );
}
