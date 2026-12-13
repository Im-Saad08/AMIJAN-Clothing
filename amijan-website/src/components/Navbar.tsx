"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SITE_CONFIG } from "@/data/site-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/customize", label: "Customize" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EAE1D7]">
      {/* Right-to-Left Scrolling Boutique Feature Rail */}
      <div className="bg-gradient-to-r from-[#EFEAF6] via-[#FCE8DD] to-[#E3F2EC] text-[#2F2730] text-xs sm:text-sm py-2 overflow-hidden border-b border-[#EAE1D7]">
        <div className="animate-marquee-rtl items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 shrink-0">
              {SITE_CONFIG.marqueeItems.map((text, idx) => (
                <Link
                  key={`${dup}-${idx}`}
                  href={idx === 0 ? "/customize" : "/shop"}
                  className="inline-flex items-center gap-2 font-medium hover:text-[#8A6AA4] transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#EB6B73] shrink-0" />
                  <span>{text}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 -ml-2 rounded-lg text-[#4D424E] hover:bg-[#F7F2EB] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/logo_inspo.jpeg"
              alt="AMIJAN Logo"
              className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    active
                      ? "text-[#8A6AA4]"
                      : "text-[#4D424E] hover:text-[#8A6AA4]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#EB6B73] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Icons: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search outfits"
              className="p-2.5 rounded-full text-[#4D424E] hover:bg-[#EFEAF6] hover:text-[#8A6AA4] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full text-[#4D424E] hover:bg-[#F7DCE0]/60 hover:text-[#EB6B73] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EB6B73] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative p-2.5 rounded-full text-[#4D424E] hover:bg-[#E3F2EC] hover:text-[#3A7D5C] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6BB36B] text-white text-[10px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FDFBF7] border-t border-[#EAE1D7] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  active
                    ? "bg-[#EFEAF6] text-[#8A6AA4]"
                    : "text-[#4D424E] hover:bg-[#F7F2EB]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-dashed border-[#D6C8E4] flex flex-wrap gap-3 px-3 text-sm text-[#665B68]">
            <Link href="/new-arrivals" onClick={() => setMobileOpen(false)} className="hover:text-[#8A6AA4]">
              New Arrivals
            </Link>
            <Link href="/craftsmanship" onClick={() => setMobileOpen(false)} className="hover:text-[#8A6AA4]">
              Craftsmanship
            </Link>
            <Link href="/size-guide" onClick={() => setMobileOpen(false)} className="hover:text-[#8A6AA4]">
              Size Guide
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
