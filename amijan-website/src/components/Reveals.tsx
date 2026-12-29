"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Lets whatever is marked `data-reveal` make its entrance as it scrolls into view. Only things
 * still below the screen are held back, so nothing already visible ever disappears first.
 * The entrances themselves are in the stylesheet, under "Coming into view".
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight
    );
    const arrive = (element: Element) => element.removeAttribute("data-waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          // Anything jumped past counts too, so it is there when someone scrolls back up.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          arrive(target);
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    for (const element of waiting) {
      element.setAttribute("data-waiting", "");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      waiting.forEach(arrive);
    };
  }, [pathname]);

  return null;
}
