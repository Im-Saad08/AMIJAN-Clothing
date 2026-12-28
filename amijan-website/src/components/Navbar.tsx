"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getCollectionProducts, PRODUCTS } from "@/data/products";
import { COLLECTIONS, SITE_CONFIG } from "@/data/site-config";
import { CountBadge } from "@/components/CountBadge";
import { Logo } from "@/components/Logo";
import { Overlay } from "@/components/Overlay";

const SHOP_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/casual", label: "Casual" },
  { href: "/collections/formal", label: "Formal" },
  { href: "/customize", label: "Customize" },
  { href: "/about", label: "About" },
];

const MENU_LINKS = [
  { href: "/shop", label: "All outfits" },
  { href: "/customize", label: "Customize" },
  { href: "/size-guide", label: "Size guide" },
  { href: "/craftsmanship", label: "How we make them" },
  { href: "/faq", label: "Questions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/collections", label: "Collections" },
];

/** Only what is in stock, so no picture in the menu leads to an empty page. */
const MENU_PHOTOS = [
  {
    href: "/new-arrivals",
    label: "New arrivals",
    image: PRODUCTS.find((p) => p.isNew && p.inStock)?.images[0],
  },
  ...COLLECTIONS.filter((c) => getCollectionProducts(c.slug).length > 0).map((c) => ({
    href: `/collections/${c.slug}`,
    label: c.name,
    image: c.coverImage,
  })),
];

const ICON_BUTTON =
  "relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-peach hover:text-orange-deep active:bg-peach";

/** On the way down the bar tucks away to leave the screen to the photographs; it returns on the way up. */
function useTuckedHeader(pathname: string) {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 8) return;
      root.toggleAttribute("data-header-away", y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.removeAttribute("data-header-away");
    };
  }, [pathname]);
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const isOutfit = pathname.startsWith("/products/");

  useTuckedHeader(pathname);

  // Back returns to the list exactly where it was left. Someone who arrived straight on an
  // outfit, from a shared link, has no list to return to and is taken to the shop.
  const pagesSeen = useRef(0);
  useEffect(() => {
    pagesSeen.current += 1;
  }, [pathname]);
  const goBack = () => {
    if (pagesSeen.current > 1) router.back();
    else router.push("/shop");
  };

  return (
    <>
      <div className="on-brand bg-yellow pt-[env(safe-area-inset-top)] text-ink">
        <Link
          href="/shop"
          className="gutter flex min-h-9 items-center justify-center py-2 text-center text-[0.8125rem] leading-tight font-medium underline-offset-4 -outline-offset-4 hover:underline"
        >
          {SITE_CONFIG.announcementText}
        </Link>
      </div>

      <header className="site-header sticky top-0 z-40 bg-white">
        <div className="gutter grid h-(--header) grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center">
            {isOutfit ? (
              <button
                type="button"
                onClick={goBack}
                aria-label="Back"
                className={`${ICON_BUTTON} -ml-2.5 lg:hidden`}
              >
                <ArrowLeft className="size-6" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-haspopup="dialog"
                className={`${ICON_BUTTON} -ml-2.5 lg:hidden`}
              >
                <Menu className="size-6" aria-hidden />
              </button>
            )}

            <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
              {SHOP_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="relative py-2 text-[0.9375rem] font-medium whitespace-nowrap text-ink transition-colors after:seam-x after:absolute after:inset-x-0 after:bottom-0.5 after:[clip-path:inset(0_100%_0_0)] after:transition-[clip-path] after:duration-300 after:ease-soft hover:text-orange-deep hover:after:[clip-path:inset(0)] aria-[current=page]:text-orange-deep aria-[current=page]:after:[clip-path:inset(0)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" aria-label="AMIJAN home" className="block">
            <Logo className="h-10 w-auto lg:h-15" preload />
          </Link>

          <div className="-mr-2.5 flex items-center justify-end">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search outfits"
              aria-haspopup="dialog"
              className={ICON_BUTTON}
            >
              <Search className="size-[1.375rem]" aria-hidden />
            </button>
            {/* The tab bar holds the wishlist and bag on small screens, except on an outfit's
                page, where the buying bar takes its place. */}
            <Link
              href="/wishlist"
              aria-label={
                wishlist.length > 0 ? `Wishlist, ${wishlist.length} saved` : "Wishlist"
              }
              className={`${ICON_BUTTON} max-lg:hidden`}
            >
              <Heart className="size-[1.375rem]" aria-hidden />
              <CountBadge count={wishlist.length} className="top-0.5 right-0.5 bg-orange text-ink" />
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={
                cartCount > 0 ? `Shopping bag, ${cartCount} in bag` : "Shopping bag"
              }
              aria-haspopup="dialog"
              className={`${ICON_BUTTON} ${isOutfit ? "" : "max-lg:hidden"}`}
            >
              <ShoppingBag className="size-[1.375rem]" aria-hidden />
              <CountBadge count={cartCount} className="top-0.5 right-0.5 bg-orange text-ink" />
            </button>
          </div>
        </div>
        <div className="seam-x absolute inset-x-0 bottom-0 text-orange" aria-hidden />
      </header>

      <Overlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        label="Menu"
        placement="left"
      >
        <div
          data-sheet-drag
          className="flex h-14 shrink-0 items-center justify-between thread-b px-4 max-md:h-12"
        >
          <Logo className="h-9 w-auto" />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className={`${ICON_BUTTON} -mr-2.5`}
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>

        <nav
          aria-label="Menu"
          className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-contain"
        >
          <ul className="grid grid-cols-3 gap-x-1 gap-y-3 pt-4 pb-6 md:grid-cols-2">
            {MENU_PHOTOS.map(({ href, label, image }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="group block text-center text-[0.8125rem] leading-tight font-semibold aria-[current=page]:text-orange-deep"
                >
                  <span className="relative mb-2 block aspect-[4/5] overflow-hidden bg-peach">
                    {image && (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(min-width: 48rem) 13rem, 33vw"
                        className="object-cover object-top transition-[scale] duration-500 ease-soft group-hover:scale-[1.03] group-active:scale-[1.03]"
                      />
                    )}
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="on-brand grid grid-cols-2 gap-x-4 bg-peach px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {MENU_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="flex min-h-11 items-center text-[0.9375rem] font-medium text-ink underline-offset-4 hover:underline aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Overlay>
    </>
  );
}
