import Link from "next/link";

export default function NotFound() {
  return (
    <div className="gutter py-24 text-center lg:py-36">
      <h1 className="font-display text-4xl text-plum-800 sm:text-5xl">
        We couldn’t find that page
      </h1>
      <p className="mx-auto mt-4 max-w-[48ch] leading-relaxed text-muted">
        The outfit or page may have moved. Everything we have in stock is in the shop.
      </p>
      <Link href="/shop" className="btn btn-primary mt-8">
        Shop all outfits
      </Link>
    </div>
  );
}
