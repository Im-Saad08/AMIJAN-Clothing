"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SITE_CONFIG } from "@/data/site-config";
import { Logo } from "@/components/Logo";
import { Overlay } from "@/components/Overlay";

const SHOP_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/casual", label: "Casual" },
  { href: "/collections/formal", label: "Formal" },
  { href: "/customize", label: "Customize" },
  { href: "/about", label: "About" },
];

const MENU_SHOP_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/casual", label: "Casual" },
  { href: "/collections/formal", label: "Formal" },
  { href: "/new-arrivals", label: "New arrivals" },
  { href: "/collections", label: "Collections" },
  { href: "/customize", label: "Customize" },
];

const MENU_HELP_LINKS = [
  { href: "/size-guide", label: "Size guide" },
  { href: "/about", label: "About" },
  { href: "/craftsmanship", label: "How we make them" },
  { href: "/faq", label: "Questions" },
  { href: "/contact", label: "Contact" },
];

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      aria-hidden
      className="absolute top-0.5 right-0.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-orange px-1 text-[0.6875rem] leading-none font-bold text-ink tabular-nums"
    >
      {count}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const iconButton =
    "relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-peach hover:text-orange-deep";

  return (
    <>
      <div className="on-brand bg-yellow text-ink">
        <Link
          href="/shop"
          className="gutter flex min-h-9 items-center justify-center py-2 text-center text-[0.8125rem] leading-tight font-medium underline-offset-4 -outline-offset-4 hover:underline"
        >
          {SITE_CONFIG.announcementText}
        </Link>
      </div>

      <header className="sticky top-0 z-40 bg-white">
        <div className="gutter grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:h-19">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={`${iconButton} -ml-2.5 lg:hidden`}
            >
              <Menu className="size-6" aria-hidden />
            </button>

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
              className={iconButton}
            >
              <Search className="size-[1.375rem]" aria-hidden />
            </button>
            <Link
              href="/wishlist"
              aria-label={
                wishlist.length > 0 ? `Wishlist, ${wishlist.length} saved` : "Wishlist"
              }
              className={iconButton}
            >
              <Heart className="size-[1.375rem]" aria-hidden />
              <CountBadge count={wishlist.length} />
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={
                cartCount > 0 ? `Shopping bag, ${cartCount} in bag` : "Shopping bag"
              }
              className={iconButton}
            >
              <ShoppingBag className="size-[1.375rem]" aria-hidden />
              <CountBadge count={cartCount} />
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
        <div className="flex min-h-full flex-col">
          <div className="flex h-16 items-center justify-between thread-b px-4">
            <Logo className="h-10 w-auto" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className={`${iconButton} -mr-2.5`}
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>

          <nav aria-label="Menu" className="flex flex-1 flex-col justify-between">
            <ul className="px-4 py-5">
              {MENU_SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="block py-2.5 font-display text-[1.75rem] leading-tight text-ink hover:text-orange-deep aria-[current=page]:text-orange-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="on-brand grid grid-cols-2 gap-x-4 bg-peach px-4 py-5">
              {MENU_HELP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center text-[0.9375rem] font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Overlay>
    </>
  );
}
