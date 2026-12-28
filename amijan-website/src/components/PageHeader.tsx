import React from "react";

interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="gutter pt-10 pb-8 sm:pt-14 sm:pb-10">
      <h1 className="font-display text-4xl leading-[1.08] text-orange-deep sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {children && (
        <div className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          {children}
        </div>
      )}
    </header>
  );
}
