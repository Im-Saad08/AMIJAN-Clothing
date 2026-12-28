/** Breaks a line of text into `count` rows, as even in length as the words allow. */
function rows(text: string, count: number): string[] {
  const words = text.split(" ");
  if (count === 1 || words.length <= count) return count === 1 ? [text] : words;
  let best = [text];
  for (let i = 1; i <= words.length - count + 1; i++) {
    const split = [words.slice(0, i).join(" "), ...rows(words.slice(i).join(" "), count - 1)];
    if (longest(split) < longest(best)) best = split;
  }
  return best;
}

const longest = (lines: string[]) => Math.max(...lines.map((line) => line.length));

function Sewn({ lines, className }: { lines: string[]; className: string }) {
  // Yeseva One averages a little over half an em a letter, so this fills the width.
  const size = Math.min(132, 1700 / longest(lines));
  return (
    <svg
      viewBox={`0 0 1000 ${Math.ceil(size * (0.12 + lines.length * 1.1))}`}
      className={`tagline w-full overflow-visible ${className}`}
      textAnchor="middle"
      aria-hidden
    >
      {lines.map((line, index) => {
        const place = {
          x: 500,
          y: size * (0.86 + index * 1.1),
          fontSize: size,
          style: {
            "--from": index / lines.length,
            "--to": (index + 1) / lines.length,
          } as React.CSSProperties,
        };
        return (
          <g key={line}>
            <text {...place} className="tagline-tacked">
              {line}
            </text>
            <text {...place} className="tagline-sewn">
              {line}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * The tagline, stitched as it is reached: tacked out in dashes first, the way unfinished work
 * is marked everywhere else on the site, then filled in from left to right by the scroll.
 * It is simply finished in browsers without scroll-driven animation, and with reduced motion.
 */
export function SewnTagline({ text }: { text: string }) {
  return (
    <h2 className="mx-auto w-full max-w-[72rem]">
      <span className="sr-only">{text}</span>
      <Sewn lines={rows(text, 3)} className="sm:hidden" />
      <Sewn lines={rows(text, 2)} className="max-sm:hidden" />
    </h2>
  );
}
