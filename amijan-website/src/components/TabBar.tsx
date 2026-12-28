"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, type LucideIcon, Ruler, Shirt, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CountBadge } from "@/components/CountBadge";

const TAB =
  "group flex min-w-0 flex-1 flex-col items-center gap-0.5 pt-2.5 pb-1.5 text-[0.6875rem] leading-tight font-semibold text-ink -outline-offset-4";

/** The icon sits on the same stitched orange as any other chosen option. */
const ICON =
  "relative grid h-8 w-15 place-items-center rounded-full transition-[background-color,scale] duration-200 group-active:scale-90 after:pointer-events-none after:absolute after:inset-[3px] after:rounded-[inherit] after:border-[1.5px] after:border-dashed after:border-current after:opacity-0 group-aria-[current=page]:bg-orange group-aria-[current=page]:after:opacity-55";

interface Tab {
  href: string;
  label: string;
  Icon: LucideIcon;
  /** Pages that belong to this tab. */
  isHere: (path: string) => boolean;
}

const TABS: Tab[] = [
  { href: "/", label: "Home", Icon: Home, isHere: (path) => path === "/" },
  {
    href: "/shop",
    label: "Shop",
    Icon: Shirt,
    isHere: (path) => /^\/(shop|collections|new-arrivals)/.test(path),
  },
  {
    href: "/customize",
    label: "Customize",
    Icon: Ruler,
    isHere: (path) => path === "/customize",
  },
  { href: "/wishlist", label: "Wishlist", Icon: Heart, isHere: (path) => path === "/wishlist" },
];

/**
 * The main places, along the bottom edge where a thumb rests. Phones and tablets only:
 * wide screens have the same links in the header.
 */
export function TabBar() {
  const pathname = usePathname();
  const { cartCount, wishlist, isCartOpen, setIsCartOpen } = useStore();

  // An outfit's page has its own buying bar in this spot.
  if (pathname.startsWith("/products/")) return null;

  return (
    <nav
      aria-label="Tabs"
      className="tab-bar fixed inset-x-0 bottom-0 z-40 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="seam-x absolute inset-x-0 top-0 text-orange" aria-hidden />
      <div className="mx-auto flex max-w-xl px-1.5">
        {TABS.map(({ href, label, Icon, isHere }) => {
          const saved = href === "/wishlist" ? wishlist.length : 0;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isHere(pathname) ? "page" : undefined}
              aria-label={saved > 0 ? `${label}, ${saved} saved` : undefined}
              className={TAB}
            >
              <span className={ICON}>
                <Icon className="size-[1.375rem]" strokeWidth={1.75} aria-hidden />
                <CountBadge count={saved} className="top-0 right-2 bg-ink text-white" />
              </span>
              {label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isCartOpen}
          aria-label={cartCount > 0 ? `Bag, ${cartCount} in bag` : undefined}
          className={TAB}
        >
          <span className={ICON}>
            <ShoppingBag className="size-[1.375rem]" strokeWidth={1.75} aria-hidden />
            <CountBadge count={cartCount} className="top-0 right-2 bg-ink text-white" />
          </span>
          Bag
        </button>
      </div>
    </nav>
  );
}
