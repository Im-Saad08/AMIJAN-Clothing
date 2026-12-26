import React from "react";

/**
 * Marks content the store owner still has to supply or approve before launch.
 * Loosely tacked round the edge, the way a tailor marks unfinished work.
 */
export function DraftNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="w-fit rounded-lg border-[1.5px] border-dashed border-edge px-4 py-2.5 text-sm leading-relaxed text-muted">
      <strong className="font-semibold text-orange-deep">Draft.</strong> {children}
    </p>
  );
}
