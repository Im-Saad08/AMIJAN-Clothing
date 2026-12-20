"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Check } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#F7F2EB] border-t border-[#EAE1D7] text-[#4D424E] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo_inspo.jpeg"
                alt="AMIJAN Logo"
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
            </Link>
            <p className="font-serif-brand text-lg italic text-[#8A6AA4]">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="text-sm text-[#665B68] leading-relaxed">
              Home-stitched Khaddar ethnic wear for little girls, crafted with care, comfort, and thoughtful details.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#665B68]">
              <MapPin className="w-4 h-4 text-[#EB6B73]" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Shopping & Collections */}
          <div>
            <h3 className="font-serif-brand text-lg font-semibold text-[#2F2730] mb-4">
              Shop & Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/shop" className="hover:text-[#8A6AA4] transition-colors">
                  Shop All Outfits
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-[#8A6AA4] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#8A6AA4] transition-colors">
                  Available Collections
                </Link>
              </li>
              <li>
                <Link href="/customize" className="hover:text-[#8A6AA4] transition-colors">
                  Customize an Outfit
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-[#8A6AA4] transition-colors">
                  Children’s Size Guide
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#8A6AA4] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Customer Support */}
          <div>
            <h3 className="font-serif-brand text-lg font-semibold text-[#2F2730] mb-4">
              AMIJAN & Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#8A6AA4] transition-colors">
                  About AMIJAN
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="hover:text-[#8A6AA4] transition-colors">
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#8A6AA4] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-[#8A6AA4] transition-colors">
                  Shipping & Delivery Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-[#8A6AA4] transition-colors">
                  Returns & Exchange Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-[#8A6AA4] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-serif-brand text-lg font-semibold text-[#2F2730] mb-4">
              Connect With Us
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={buildWhatsAppUrl(
                  SITE_CONFIG.whatsappNumber,
                  "Assalam-o-Alaikum AMIJAN! I would like to inquire about your little girls' outfits."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3F2EC] text-[#2F5E44] font-medium hover:bg-[#d2ebdf] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {SITE_CONFIG.whatsappNumber}</span>
              </a>
              {SITE_CONFIG.whatsappNumber === "123456789" && (
                <p className="text-xs text-[#665B68]">
                  Placeholder WhatsApp number — editable in site config.
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-1">
              {SITE_CONFIG.socials.instagram ? (
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full bg-white border border-[#EAE1D7] text-[#8A6AA4] hover:bg-[#EFEAF6] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Instagram (coming soon)"
                  className="p-2 rounded-full bg-white border border-[#EAE1D7] text-[#8A6AA4] hover:bg-[#EFEAF6] transition-colors"
                  title="Instagram link editable in site config"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </Link>
              )}

              {SITE_CONFIG.socials.facebook ? (
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-full bg-white border border-[#EAE1D7] text-[#8A6AA4] hover:bg-[#EFEAF6] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Facebook (coming soon)"
                  className="p-2 rounded-full bg-white border border-[#EAE1D7] text-[#8A6AA4] hover:bg-[#EFEAF6] transition-colors"
                  title="Facebook link editable in site config"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Optional Newsletter Sign-up */}
            <div className="pt-2">
              <p className="text-xs font-medium text-[#2F2730] mb-2">
                New Arrivals Updates (Preview)
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#3A7D5C] bg-[#E3F2EC] px-3 py-2 rounded-lg">
                  <Check className="w-4 h-4" />
                  <span>Thank you! Demo sign-up recorded locally.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg bg-white border border-[#EAE1D7] focus:outline-none focus:border-[#8A6AA4]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 text-xs font-medium rounded-lg bg-[#8A6AA4] text-white hover:bg-[#775890] transition-colors shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-dashed border-[#D6C8E4] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#665B68]">
          <p>© 2026 AMIJAN. All rights reserved.</p>
          <p>Handmade & Home-Stitched Ethnic Wear · {SITE_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
