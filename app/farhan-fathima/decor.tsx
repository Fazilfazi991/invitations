import { assets } from "./details";

const pointed = "M3 257V125c0-27 14-43 32-57C51 56 67 44 77 9c10 35 26 47 42 59 18 14 32 30 32 57v132";

const shallow = "M3 257V57c0-20 25-25 46-31C64 22 72 16 77 9c5 7 13 13 28 17 21 6 46 11 46 31v200";

export function StationeryBorder({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const arch = compact ? shallow : pointed;
  return (
    <svg className={`ff-stationery-border ${className}`} viewBox="0 0 154 260" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d={arch} pathLength="1" data-ff-ink />
      <path d={arch} pathLength="1" transform="translate(4 7) scale(.948 .958)" data-ff-ink />
    </svg>
  );
}

export function BloomMargin() {
  return (
    <svg className="ff-bloom-margin" viewBox="0 0 240 310" aria-hidden="true">
      <defs>
        <clipPath id="ff-bloom-arch">
          <path d="M5 310V128c0-36 24-63 53-80C84 33 106 14 120 0c14 14 36 33 62 48 29 17 53 44 53 80v182Z" />
        </clipPath>
        <mask id="ff-bloom-rise" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="310">
          <rect x="0" y="0" width="240" height="310" rx="43" fill="white" data-ff-mask />
        </mask>
      </defs>
      <g clipPath="url(#ff-bloom-arch)" mask="url(#ff-bloom-rise)">
        <image href={assets + "/ivory-relief.webp"} width="240" height="310" preserveAspectRatio="xMinYMax slice" />
      </g>
    </svg>
  );
}

export function FountainWater() {
  return (
    <svg className="ff-fountain-water" viewBox="0 0 160 44" fill="none" aria-hidden="true" data-ff-water>
      {[0, 1, 2].map((ring) => <ellipse key={ring} cx="80" cy="23" rx="56" ry="14" className={`ff-water-ring ff-water-ring-${ring}`} />)}
    </svg>
  );
}
