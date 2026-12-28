import Image from "next/image";

/** The photograph is 1086 × 1448; every point below is a position on it. */
const WIDTH = 1086;
const HEIGHT = 1448;

const MEASURES = [
  { name: "Shoulder", how: "seam to seam", line: [398, 176, 724, 176], label: [561, 176] },
  { name: "Sleeve", how: "shoulder seam to cuff", line: [740, 212, 1066, 272], label: [903, 242] },
  { name: "Armhole", how: "shoulder to underarm", line: [396, 250, 334, 398], label: [246, 338] },
  { name: "Chest", how: "straight across, under the arms", line: [334, 432, 786, 432], label: [660, 432] },
  { name: "Shirt", how: "shoulder to hem", line: [436, 246, 436, 1034], label: [436, 740] },
  { name: "Trouser", how: "waistband to ankle hem", line: [1058, 622, 726, 1356], label: [892, 989] },
];

/** A little past both ends of a line, so uncovering it leaves the rounded tips whole. */
function overshoot([x1, y1, x2, y2]: number[], by = 16) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const dx = ((x2 - x1) / length) * by;
  const dy = ((y2 - y1) / length) * by;
  return { x1: x1 - dx, y1: y1 - dy, x2: x2 + dx, y2: y2 + dy };
}

interface MeasureGuideProps {
  sizes: string;
  /** Draw each measurement as the picture scrolls into view, for use part-way down a page. */
  sew?: boolean;
  className?: string;
}

/** Where to measure, stitched onto one of our own outfits laid flat. */
export function MeasureGuide({ sizes, sew = false, className = "" }: MeasureGuideProps) {
  return (
    <figure className={`${sew ? "measure-sew" : ""} relative aspect-[1086/1448] overflow-hidden bg-peach ${className}`}>
      <Image
        src="/images/WhatsApp Image 2026-11-24 at 19.23.34.jpeg"
        alt="A kurta and trouser laid flat, with a stitched line along each measurement"
        fill
        sizes={sizes}
        loading={sew ? "lazy" : "eager"}
        fetchPriority={sew ? undefined : "high"}
        className="object-cover"
      />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 size-full" aria-hidden>
        {sew && (
          <mask id="measure-reveal" maskUnits="userSpaceOnUse" width={WIDTH} height={HEIGHT}>
            {MEASURES.map(({ name, line }, index) => (
              <line
                key={name}
                {...overshoot(line)}
                pathLength={1}
                className="measure-draw"
                style={{ "--n": index } as React.CSSProperties}
              />
            ))}
          </mask>
        )}
        <g mask={sew ? "url(#measure-reveal)" : undefined}>
          {MEASURES.map(({ name, line: [x1, y1, x2, y2] }) => (
            <g key={name} strokeLinecap="round">
              <line {...{ x1, y1, x2, y2 }} className="measure-tape" />
              <line {...{ x1, y1, x2, y2 }} className="measure-stitch" />
            </g>
          ))}
        </g>
      </svg>
      <figcaption>
        <ul>
          {MEASURES.map(({ name, how, label: [x, y] }, index) => (
            <li
              key={name}
              style={
                {
                  left: `${(x / WIDTH) * 100}%`,
                  top: `${(y / HEIGHT) * 100}%`,
                  "--n": index,
                } as React.CSSProperties
              }
              className="measure-name absolute -translate-1/2 rounded-full bg-white px-2.5 py-1 text-[0.8125rem] leading-none font-semibold whitespace-nowrap text-ink sm:px-3 sm:py-1.5 sm:text-sm"
            >
              {name}
              <span className="sr-only">: {how}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
