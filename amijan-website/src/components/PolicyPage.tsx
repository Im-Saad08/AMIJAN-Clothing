import React from "react";
import { DraftNote } from "@/components/DraftNote";
import { PageHeader } from "@/components/PageHeader";

/** Shared layout for the policy pages, all of which are still drafts. */
export function PolicyPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} />
      <div className="gutter pb-20">
        <div className="max-w-[65ch] space-y-8 leading-relaxed">
          <DraftNote>This policy is a placeholder, pending the store owner’s approval.</DraftNote>
          {children}
        </div>
      </div>
    </>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-2 font-display text-2xl text-plum-800">{title}</h2>
      {children}
    </section>
  );
}
