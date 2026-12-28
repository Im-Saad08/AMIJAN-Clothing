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

/** Where to measure, stitched onto one of our own outfits laid flat. */
export function MeasureGuide({ sizes, className = "" }: { sizes: string; className?: string }) {
  return (
    <figure className={`relative aspect-[1086/1448] overflow-hidden bg-peach ${className}`}>
      <Image
        src="/images/WhatsApp Image 2026-11-24 at 19.23.34.jpeg"
        alt="A kurta and trouser laid flat, with a stitched line along each measurement"
        fill
        sizes={sizes}
        loading="eager"
        fetchPriority="high"
        className="object-cover"
      />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 size-full" aria-hidden>
        {MEASURES.map(({ name, line: [x1, y1, x2, y2] }) => (
          <g key={name} strokeLinecap="round">
            <line {...{ x1, y1, x2, y2 }} className="measure-tape" />
            <line {...{ x1, y1, x2, y2 }} className="measure-stitch" />
          </g>
        ))}
      </svg>
      <figcaption>
        <ul>
          {MEASURES.map(({ name, how, label: [x, y] }) => (
            <li
              key={name}
              style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
              className="absolute -translate-1/2 rounded-full bg-white px-2.5 py-1 text-[0.8125rem] leading-none font-semibold whitespace-nowrap text-ink sm:px-3 sm:py-1.5 sm:text-sm"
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
