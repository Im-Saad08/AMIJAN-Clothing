import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="gutter py-24 text-center lg:py-36">
      <h1 className="font-display text-4xl text-orange-deep sm:text-5xl">
        Page not found
      </h1>
      <Link href="/shop" className="btn btn-primary mt-8">
        Shop outfits
      </Link>
    </div>
  );
}
