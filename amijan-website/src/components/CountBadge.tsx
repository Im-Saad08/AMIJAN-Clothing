/** The small number on the bag and wishlist icons. The link around it says it in words. */
export function CountBadge({ count, className = "" }: { count: number; className?: string }) {
  if (count === 0) return null;
  return (
    <span
      // A new number is a new element, so the pop plays each time something is added.
      key={count}
      aria-hidden
      className={`count-badge absolute grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full px-1 text-[0.6875rem] leading-none font-bold tabular-nums ${className}`}
    >
      {count}
    </span>
  );
}
