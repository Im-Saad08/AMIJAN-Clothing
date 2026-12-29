import Image from "next/image";
import Link from "next/link";
import { formatPkr, getCollectionProducts, hangOnRail, pickInStock } from "@/data/products";
import { COLLECTIONS, HOMEPAGE, SITE_CONFIG } from "@/data/site-config";
import { ClothesRail } from "@/components/ClothesRail";
import { CollectionCircle } from "@/components/CollectionCircle";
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
    .map((c) => ({ ...c, outfits: getCollectionProducts(c.slug).length }))
    .filter((c) => c.outfits > 0);

  return (
    <>
      {/* Phones: outfits to swipe through. Wide screens: the first one, tall, beside the title. */}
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
                    sizes="(min-width: 1024px) 42vw, 86vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    className="hero-photo object-cover object-[50%_30%]"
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
        <h1 className="hero-title font-display">{SITE_CONFIG.heroHeading}</h1>
        <div className="hero-actions">
          <p className="text-[1.0625rem] leading-snug lg:max-w-[24ch] lg:text-2xl lg:leading-snug">
            {SITE_CONFIG.heroSubheading}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-9">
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
            className="heading gutter pt-12 pb-8 text-center lg:pt-16 lg:pb-9"
          >
            Pick one off the rail
          </h2>
          <ClothesRail products={onTheRail} />
        </section>
      )}

      <section aria-labelledby="featured-heading" className="gutter py-20 lg:pt-40 lg:pb-44">
        <div data-reveal="rise" className="flex items-end justify-between gap-6 pb-8 lg:pb-16">
          <h2 id="featured-heading" className="heading">
            Our outfits
          </h2>
          <Link href="/shop" className="text-link shrink-0 pb-1 text-[0.9375rem]">
            View all
          </Link>
        </div>

        <div className="lookbook">
          <ProductTile
            product={leadProduct}
            scale="lead"
            actions={false}
            sizes="(min-width: 1024px) 52vw, 92vw"
          />
          {featured.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              actions={false}
              sizes="(min-width: 1024px) 32vw, 46vw"
            />
          ))}
        </div>
      </section>

      <CollectionCircle collections={collections} />

      <section className="gutter py-24 text-center sm:py-32 lg:py-52">
        <SewnTagline text={SITE_CONFIG.tagline} />
        <Link href="/craftsmanship" className="text-link mt-7 inline-block lg:mt-10 lg:text-lg">
          How we make them
        </Link>
      </section>

      <section className="on-brand grid bg-yellow text-ink md:grid-cols-2 lg:grid-cols-[5fr_7fr]">
        <MeasureGuide sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw" sew />
        <div className="flex flex-col justify-center px-5 pt-14 pb-20 sm:px-8 lg:px-20 xl:px-28">
          <h2 className="max-w-[11ch] font-display text-[min(11.5vw,3.25rem)] leading-[1.02] tracking-[-0.01em] md:text-[5.4vw] lg:text-[min(5.4vw,5.5rem)]">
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
