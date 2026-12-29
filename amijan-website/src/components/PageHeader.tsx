import React from "react";

interface PageHeaderProps {
  title: string;
  /** A short note across from the title, such as how many outfits are listed. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHeader({ title, aside, children }: PageHeaderProps) {
  return (
    <header className="gutter pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-28 lg:pb-16">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="font-display text-[clamp(2.125rem,1.1rem+4.4vw,6rem)] leading-[1.02] tracking-[-0.015em] text-orange-deep">
          {title}
        </h1>
        {aside}
      </div>
      {children && (
        <div className="mt-2 max-w-[62ch] text-base leading-relaxed text-muted sm:mt-4 lg:text-xl">
          {children}
        </div>
      )}
    </header>
  );
}
