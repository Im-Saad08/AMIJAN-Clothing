import React from "react";

/** Marks content the store owner still has to supply or approve before launch. */
export function DraftNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl bg-plum-50 px-4 py-3 text-sm leading-relaxed text-muted">
      <strong className="font-semibold text-plum-800">Draft.</strong> {children}
    </p>
  );
}
