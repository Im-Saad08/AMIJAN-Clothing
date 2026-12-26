import Image from "next/image";
import Link from "next/link";
import { pickInStock } from "@/data/products";
import { COLLECTIONS, HOMEPAGE, SITE_CONFIG } from "@/data/site-config";
import { ClothesRail } from "@/components/ClothesRail";
import { CollectionTile } from "@/components/CollectionTile";
import { ProductTile } from "@/components/ProductTile";

export default function HomePage() {
  const heroProducts = pickInStock(HOMEPAGE.heroProductIds);
  const [leadProduct, ...featured] = pickInStock(HOMEPAGE.featuredProductIds);
  const onTheRail = pickInStock(HOMEPAGE.railProductIds).filter((p) => p.hanging);
  const collections = HOMEPAGE.collectionSlugs.flatMap(
    (slug) => COLLECTIONS.find((c) => c.slug === slug) ?? []
  );

  return (
    <>
      {/* Photographs lead on phones; on wide screens the orange field stands beside them. */}
      <section className="on-brand grid bg-orange text-ink lg:h-[clamp(34rem,calc(100svh-7rem),50rem)] lg:grid-cols-[minmax(22rem,1fr)_2fr]">
        <div className="order-2 flex flex-col justify-center px-4 pt-8 pb-10 sm:px-6 sm:py-14 lg:order-1 lg:px-10">
          <h1 className="font-display text-[clamp(2.5rem,4.6vw,5rem)] leading-[1.02] tracking-[-0.01em]">
            {SITE_CONFIG.heroHeading}
          </h1>
          <p className="mt-5 max-w-[24ch] text-lg leading-snug lg:text-xl">
            {SITE_CONFIG.heroSubheading}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/shop" className="btn btn-dark">
              Shop outfits
            </Link>
            <Link
              href="/customize"
              className="inline-flex min-h-11 items-center font-semibold underline decoration-ink/40 underline-offset-[0.35em] transition-colors hover:decoration-ink"
            >
              Customize
            </Link>
          </div>
        </div>

        <div className="order-1 grid h-[clamp(17rem,42svh,26rem)] grid-cols-2 gap-0.5 bg-white sm:h-[60svh] sm:gap-1 lg:order-2 lg:h-auto">
          {heroProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              aria-label={`${product.name}, view outfit`}
              className="photo-link relative block overflow-hidden"
            >
              <Image
                src={product.images[0]}
                alt={product.colorDetails}
                fill
                sizes="(min-width: 1024px) 40vw, 60vw"
                loading="eager"
                fetchPriority={index === 0 ? "high" : undefined}
                className={`hero-photo object-cover object-[50%_30%] ${
                  index === 1 ? "hero-photo-2" : ""
                }`}
              />
            </Link>
          ))}
        </div>
      </section>

      {onTheRail.length > 0 && (
        <section aria-labelledby="rail-heading" className="bg-peach-soft">
          <h2
            id="rail-heading"
            className="gutter pt-14 pb-9 text-center font-display text-3xl leading-tight text-orange-deep sm:text-4xl lg:pt-20 lg:pb-12 lg:text-5xl"
          >
            Pick one off the rail
          </h2>
          <ClothesRail products={onTheRail} />
        </section>
      )}

      <section aria-labelledby="featured-heading">
        <div className="gutter flex items-end justify-between gap-6 pt-16 pb-7 lg:pt-24 lg:pb-9">
          <h2
            id="featured-heading"
            className="font-display text-3xl leading-tight text-orange-deep sm:text-4xl lg:text-5xl"
          >
            Our outfits
          </h2>
          <Link href="/shop" className="text-link shrink-0 pb-1 text-[0.9375rem]">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-0.5 sm:gap-1 lg:grid-cols-4">
          <ProductTile
            product={leadProduct}
            lead
            actions={false}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="col-span-2 row-span-2"
          />
          {featured.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              actions={false}
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-0.5 sm:gap-1 md:grid-cols-2 lg:mt-24">
        {collections.map((collection) => (
          <CollectionTile
            key={collection.slug}
            collection={collection}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/5] lg:aspect-square"
          />
        ))}
      </section>

      <section className="gutter py-20 text-center lg:py-32">
        <h2 className="mx-auto max-w-[16ch] font-display text-4xl leading-[1.1] text-orange-deep sm:text-5xl lg:text-7xl">
          {SITE_CONFIG.tagline}
        </h2>
        <Link href="/craftsmanship" className="text-link mt-7 inline-block">
          How we make them
        </Link>
      </section>

      <section className="on-brand grid bg-yellow text-ink md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[38rem]">
          <Image
            src={HOMEPAGE.customizeImage}
            alt="A finished AMIJAN outfit on its hanger"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-16">
          <h2 className="max-w-[14ch] font-display text-4xl leading-[1.08] sm:text-5xl md:text-[clamp(2.5rem,4.2vw,3.75rem)]">
            Stitched to her measurements
          </h2>
          <div className="mt-8">
            <Link href="/customize" className="btn btn-dark">
              Customize
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
