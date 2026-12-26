import React from "react";

/** One line of a <dl>: label on the left, value on the right, hairline below. */
export function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 text-[0.9375rem] leading-snug">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
