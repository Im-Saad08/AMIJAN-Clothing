"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";
import { Logo } from "@/components/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All outfits" },
      { href: "/new-arrivals", label: "New arrivals" },
      { href: "/collections", label: "Collections" },
      { href: "/customize", label: "Customize an outfit" },
      { href: "/wishlist", label: "Wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/size-guide", label: "Size guide" },
      { href: "/faq", label: "Questions" },
      { href: "/policies/shipping", label: "Shipping and delivery" },
      { href: "/policies/returns", label: "Returns and exchange" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "AMIJAN",
    links: [
      { href: "/about", label: "About us" },
      { href: "/craftsmanship", label: "Our craftsmanship" },
      { href: "/policies/privacy", label: "Privacy policy" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { instagram, facebook } = SITE_CONFIG.socials;

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-plum-100 text-plum-950">
      <div className="gutter grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr] lg:gap-20 lg:py-20">
        <div className="space-y-7">
          <Link href="/" aria-label="AMIJAN home" className="inline-block">
            <Logo className="h-16" />
          </Link>
          <p className="max-w-[18ch] font-display text-2xl leading-snug text-plum-700">
            {SITE_CONFIG.tagline}
          </p>

          <div>
            <a
              href={buildWhatsAppUrl(
                SITE_CONFIG.whatsappNumber,
                "Assalam-o-Alaikum AMIJAN! I would like to inquire about your little girls' outfits."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              <MessageCircle className="size-[1.125rem]" aria-hidden />
              WhatsApp {SITE_CONFIG.whatsappNumber}
            </a>
            {SITE_CONFIG.whatsappNumber === "123456789" && (
              <p className="mt-2.5 text-sm text-muted">
                Placeholder number, to be replaced before launch.
              </p>
            )}
          </div>

          {(instagram || facebook) && (
            <div className="flex gap-2">
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AMIJAN on Instagram"
                  className="grid size-11 place-items-center rounded-full bg-white text-plum-700 transition-colors hover:bg-plum-700 hover:text-white"
                >
                  <InstagramIcon />
                </a>
              )}
              {facebook && (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AMIJAN on Facebook"
                  className="grid size-11 place-items-center rounded-full bg-white text-plum-700 transition-colors hover:bg-plum-700 hover:text-white"
                >
                  <FacebookIcon />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="space-y-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-display text-lg text-plum-800">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-10 items-center text-[0.9375rem] underline decoration-transparent underline-offset-4 transition-colors hover:text-plum-700 hover:decoration-plum-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="max-w-md">
            <label htmlFor="newsletter-email" className="text-[0.9375rem] font-semibold">
              Hear about new arrivals (preview)
            </label>
            {subscribed ? (
              <p role="status" className="mt-3 flex items-center gap-2 text-[0.9375rem]">
                <Check className="size-5 text-plum-700" aria-hidden />
                Thank you! Demo sign-up recorded locally.
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-3 flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="field min-w-0 flex-1"
                />
                <button type="submit" className="btn btn-primary shrink-0">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="gutter flex flex-col gap-1 border-t border-plum-300/60 py-5 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© 2026 AMIJAN. All rights reserved.</p>
        <p>Handmade and home-stitched in {SITE_CONFIG.location}</p>
      </div>
    </footer>
  );
}
