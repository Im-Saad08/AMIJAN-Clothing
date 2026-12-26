import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";
import { DraftNote } from "@/components/DraftNote";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="grid md:min-h-[46rem] md:grid-cols-2">
      <div className="relative aspect-[4/5] bg-peach md:aspect-auto">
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
        <h1 className="font-display text-4xl leading-[1.08] text-orange-deep sm:text-5xl lg:text-6xl">
          Made at home in Lahore
        </h1>
        <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">{SITE_CONFIG.aboutIntro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="btn btn-primary">
            Shop outfits
          </Link>
          <Link href="/craftsmanship" className="btn btn-outline">
            How we make them
          </Link>
        </div>
        <div className="mt-10 max-w-[40ch]">
          <DraftNote>The founder’s story will go here.</DraftNote>
        </div>
      </div>
    </section>
  );
}
