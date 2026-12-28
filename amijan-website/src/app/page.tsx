import Image from "next/image";
import Link from "next/link";
import { formatPkr, getCollectionProducts, hangOnRail, pickInStock } from "@/data/products";
import { COLLECTIONS, HOMEPAGE, SITE_CONFIG } from "@/data/site-config";
import { ClothesRail } from "@/components/ClothesRail";
import { CollectionStrip } from "@/components/CollectionStrip";
import { MeasureGuide } from "@/components/MeasureGuide";
import { OutfitPhoto } from "@/components/OutfitPhoto";
import { ProductTile } from "@/components/ProductTile";
import { SewnTagline } from "@/components/SewnTagline";

export default function HomePage() {
  const heroProducts = pickInStock(HOMEPAGE.heroProductIds);
  const [leadProduct, ...featured] = pickInStock(HOMEPAGE.featuredProductIds);
  // A photo can only travel to its outfit's page from one place at a time.
  const featuredIds = new Set([leadProduct, ...featured].map((p) => p.id));
  const onTheRail = hangOnRail(HOMEPAGE.railProductIds);
  const collections = HOMEPAGE.collectionSlugs
    .flatMap((slug) => COLLECTIONS.find((c) => c.slug === slug) ?? [])
    .filter((c) => getCollectionProducts(c.slug).length > 0);

  return (
    <>
      {/* Phones: outfits to swipe through, and the seam below sews itself as they go by.
          Wide screens: two of them set into the orange, one tall and one tucked under the title. */}
      <section className="hero on-brand bg-orange text-ink">
        <ul className="hero-reel" aria-label="Outfits to start with">
          {heroProducts.map((product, index) => (
            <li key={product.id} className="hero-slide">
              <Link href={`/products/${product.slug}`} prefetch className="photo-link hero-frame group">
                <OutfitPhoto id={featuredIds.has(product.id) ? undefined : product.id}>
                  <Image
                    src={product.images[0]}
                    alt={product.colorDetails}
                    fill
                    sizes={
                      index === 0
                        ? "(min-width: 1024px) 45vw, 86vw"
                        : "(min-width: 1024px) 28vw, 86vw"
                    }
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    className={`hero-photo object-cover object-[50%_30%] ${
                      index === 1 ? "hero-photo-2" : ""
                    }`}
                  />
                </OutfitPhoto>
                <span className="hero-tag">
                  <span className="font-display">{product.name}</span>
                  <span className="tabular-nums">{formatPkr(product.pricePkr)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hero-seam" aria-hidden>
          <div className="seam-x text-white/45 lg:hidden" />
          <div className="hero-sewn seam-x text-white lg:hidden" />
          <div className="seam-y hidden text-white lg:block" />
        </div>

        <h1 className="hero-title font-display">{SITE_CONFIG.heroHeading}</h1>
        <div className="hero-actions">
          <p className="text-[1.0625rem] leading-snug lg:max-w-[22ch] lg:text-xl">
            {SITE_CONFIG.heroSubheading}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-7">
            <Link href="/shop" className="btn btn-dark max-sm:flex-1">
              Shop outfits
            </Link>
            <Link
              href="/customize"
              className="inline-flex min-h-11 items-center justify-center px-1 font-semibold underline decoration-ink/40 underline-offset-[0.35em] transition-colors hover:decoration-ink max-sm:flex-1"
            >
              Customize
            </Link>
          </div>
        </div>
      </section>

      {onTheRail.length > 0 && (
        <section aria-labelledby="rail-heading" className="bg-peach-soft">
          <h2
            id="rail-heading"
            className="heading gutter pt-11 pb-7 text-center lg:pt-24 lg:pb-14"
          >
            Pick one off the rail
          </h2>
          <ClothesRail products={onTheRail} />
        </section>
      )}

      <section aria-labelledby="featured-heading">
        <div className="gutter flex items-end justify-between gap-6 pt-14 pb-6 lg:pt-28 lg:pb-12">
          <h2 id="featured-heading" className="heading">
            Our outfits
          </h2>
          <Link href="/shop" className="text-link shrink-0 pb-1 text-[0.9375rem]">
            View all
          </Link>
        </div>

        <div className="lookbook grid grid-cols-2 gap-0.5 sm:gap-1 lg:grid-cols-4">
          <ProductTile
            product={leadProduct}
            scale="lead"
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

      <CollectionStrip collections={collections} />

      <section className="gutter py-20 text-center sm:py-28 lg:py-44">
        <SewnTagline text={SITE_CONFIG.tagline} />
        <Link href="/craftsmanship" className="text-link mt-7 inline-block lg:mt-10 lg:text-lg">
          How we make them
        </Link>
      </section>

      <section className="on-brand grid bg-yellow text-ink md:grid-cols-2 lg:grid-cols-[5fr_7fr]">
        <MeasureGuide sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw" sew />
        <div className="relative flex flex-col justify-center px-4 pt-14 pb-16 sm:px-6 lg:px-14 xl:px-20">
          <div className="seam-x absolute inset-x-0 top-2.5 text-orange-deep md:hidden" aria-hidden />
          <div className="seam-y absolute inset-y-0 left-2.5 hidden text-orange-deep md:block" aria-hidden />
          <h2 className="max-w-[11ch] font-display text-[min(11.5vw,3.25rem)] leading-[1.02] tracking-[-0.01em] md:text-[5.8vw] lg:text-[min(6.2vw,6rem)]">
            Stitched to her measurements
          </h2>
          <div className="mt-8 lg:mt-11">
            <Link href="/customize" className="btn btn-dark max-sm:w-full lg:min-h-14 lg:px-9 lg:text-base">
              Customize
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
