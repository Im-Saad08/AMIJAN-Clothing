import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";
import { Logo } from "@/components/Logo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All outfits" },
      { href: "/new-arrivals", label: "New arrivals" },
      { href: "/collections", label: "Collections" },
      { href: "/customize", label: "Customize" },
      { href: "/wishlist", label: "Wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/size-guide", label: "Size guide" },
      { href: "/faq", label: "Questions" },
      { href: "/policies/shipping", label: "Shipping" },
      { href: "/policies/returns", label: "Returns" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const HEM_LINKS = [
  { href: "/about", label: "About" },
  { href: "/craftsmanship", label: "How we make them" },
  { href: "/policies/privacy", label: "Privacy" },
];

const SOCIALS = [
  { label: "AMIJAN on Instagram", url: SITE_CONFIG.socials.instagram.url, Icon: InstagramIcon },
  { label: "AMIJAN on Facebook", url: SITE_CONFIG.socials.facebook.url, Icon: FacebookIcon },
].filter((social) => social.url);

const footerLink =
  "inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-ink";

export function Footer() {
  return (
    <footer className="on-brand bg-peach text-ink">
      <div className="gutter grid grid-cols-2 gap-x-6 gap-y-9 pt-12 md:grid-cols-[1.8fr_1fr_1fr] md:gap-x-10 lg:grid-cols-[1.7fr_0.75fr_0.75fr_1.3fr] lg:pt-20">
        <section aria-labelledby="footer-contact" className="col-span-2 md:col-span-1">
          <h2 id="footer-contact" className="font-display text-3xl leading-tight lg:text-4xl">
            Get in touch
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={buildWhatsAppUrl(
                SITE_CONFIG.whatsappNumber,
                "Assalam-o-Alaikum AMIJAN! I would like to inquire about your little girls' outfits."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark max-sm:px-5"
            >
              <MessageCircle className="size-[1.125rem]" aria-hidden />
              WhatsApp {SITE_CONFIG.displayPhone}
            </a>
            {SOCIALS.map(({ label, url, Icon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-12 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-orange"
              >
                <Icon />
              </a>
            ))}
          </div>
          <ul className="mt-3">
            <li>
              <a href={`mailto:${SITE_CONFIG.email}`} className={footerLink}>
                <Mail className="size-[1.125rem] shrink-0" aria-hidden />
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2.5 text-[0.9375rem]">
              <MapPin className="size-[1.125rem] shrink-0" aria-hidden />
              {SITE_CONFIG.location}
            </li>
          </ul>
        </section>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="md:row-span-2 lg:row-span-1">
            <h2 className="font-display text-lg leading-snug">{column.title}</h2>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 max-w-md md:col-span-1 md:col-start-1 lg:col-start-4 lg:row-start-1">
          <NewsletterForm />
        </div>
      </div>

      <div className="gutter pt-11 pb-8 lg:pt-16 lg:pb-12">
        <Link
          href="/"
          aria-label="AMIJAN home"
          className="mx-auto block w-full max-w-[56rem]"
        >
          <Logo className="footer-logo w-full" sizes="(min-width: 976px) 896px, 100vw" />
        </Link>
      </div>

      <div className="footer-hem bg-orange">
        <svg className="footer-stitch block h-4 w-full text-white" aria-hidden>
          <line
            x1="0"
            x2="100%"
            y1="65%"
            y2="65%"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="13 9"
          />
        </svg>
        <div className="gutter flex flex-col gap-x-8 pt-1 pb-4 text-[0.9375rem] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-3">
          <nav aria-label="AMIJAN">
            <ul className="flex flex-wrap gap-x-6">
              {HEM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="flex min-h-11 items-center gap-x-6">
            {SITE_CONFIG.shipping.codEnabled && <span>Cash on delivery</span>}
            <span>© 2026 {SITE_CONFIG.brandName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
