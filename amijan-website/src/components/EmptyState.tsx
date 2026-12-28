import React from "react";

/** A page or list with nothing in it yet: one message, then the way on. */
export function EmptyState({
  title,
  headingAs: Heading = "h2",
  children,
}: {
  title: string;
  headingAs?: "h1" | "h2";
  /** The buttons that lead somewhere useful. */
  children: React.ReactNode;
}) {
  return (
    <div className="gutter relative bg-peach-soft py-24 text-center lg:py-32">
      <div className="seam-x absolute inset-x-0 top-2.5 text-orange" aria-hidden />
      <Heading className="mx-auto max-w-[18ch] font-display text-3xl leading-tight text-orange-deep sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
