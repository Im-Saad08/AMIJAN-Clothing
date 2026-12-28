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
      <div className="gutter pb-20 lg:pb-28">
        <dl className="thread-t">{children}</dl>
        <div className="mt-8">
          <DraftNote>Not final yet.</DraftNote>
        </div>
      </div>
    </>
  );
}

/** One fact, large enough to find at a glance, with any condition underneath. */
export function PolicyFact({
  label,
  note,
  children,
}: {
  label: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-x-10 gap-y-1.5 thread-b py-6 md:grid-cols-[14rem_1fr] md:items-baseline lg:py-8">
      <dt className="text-muted">{label}</dt>
      <dd>
        <p className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">{children}</p>
        {note && <p className="mt-2 text-lg text-muted">{note}</p>}
      </dd>
    </div>
  );
}
