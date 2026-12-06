type Passage = "verse" | "keepsake" | "programme" | "finale";

const silk = "M-25 58C84 129 187 173 324 127C460 82 551 20 745 66C555 50 465 125 331 160C192 197 87 155-25 93Z";

export function SilkPassage({ scene }: { scene: Passage }) {
  return (
    <div className={`ff-royal-passage ff-royal-passage--${scene}`} aria-hidden="true" data-royal-passage>
      <span className="ff-royal-passage-bouquet ff-royal-passage-bouquet--near" data-royal-depth="near" />
      <span className="ff-royal-passage-bouquet ff-royal-passage-bouquet--far" data-royal-depth="far" />
      <svg viewBox="0 0 720 220" preserveAspectRatio="none" data-royal-silk>
        <defs>
          <linearGradient id={`royal-silk-${scene}`} x1=".15" x2=".48" y1="0" y2="1">
            <stop stopColor="#c5a477" stopOpacity=".13" />
            <stop offset=".34" stopColor="#fff6e5" stopOpacity=".94" />
            <stop offset=".53" stopColor="#ead0a8" stopOpacity=".72" />
            <stop offset=".73" stopColor="#a67443" stopOpacity=".32" />
            <stop offset="1" stopColor="#e9d3aa" stopOpacity=".08" />
          </linearGradient>
        </defs>
        <path d={silk} fill={`url(#royal-silk-${scene})`} />
        <path d="M-25 77C91 145 194 178 328 144C460 108 556 36 745 68" fill="none" stroke="#fff8e5" strokeOpacity=".82" />
        <path d="M-25 93C87 155 192 197 331 160C465 125 555 50 745 66" fill="none" stroke="#b58d55" strokeOpacity=".38" />
      </svg>
    </div>
  );
}

export function FlowerArch({ scene }: { scene: "verse" | "programme" }) {
  const flower = `royal-vine-flower-${scene}`;
  const leaves = `royal-vine-leaves-${scene}`;
  const outline = scene === "programme"
    ? "M23 321V103c0-35 19-48 57-57 41-10 75-16 110-41 35 25 69 31 110 41 38 9 57 22 57 57v218"
    : "M23 308V184c0-35 24-48 28-74 6-44 31-52 61-59 33-8 50-19 78-46 28 27 45 38 78 46 30 7 55 15 61 59 4 26 28 39 28 74v124";
  const inner = scene === "programme"
    ? "M33 301V103c0-29 18-42 52-49 39-8 75-15 105-35 30 20 66 27 105 35 34 7 52 20 52 49v198"
    : "M33 273v-89c0-30 24-44 28-72 5-34 24-43 54-50 30-7 53-19 75-39 22 20 45 32 75 39 30 7 49 16 54 50 4 28 28 42 28 72v89";
  return (
    <svg className="ff-royal-flower-arch" viewBox="0 0 380 330" preserveAspectRatio="none" aria-hidden="true" data-royal-arch>
      <defs>
        <path id={flower} d="M0 0c-6-4-9-10-4-11 4-1 4 4 4 5 1-5 4-7 7-5 3 3-1 8-5 11 5-2 10-1 10 3-1 4-7 4-11 0 1 5 0 9-4 9-4-2-2-8 1-11-5 3-10 4-11 0-1-4 7-4 13-1Z" />
        <path id={leaves} d="M0 0c-9-5-18-18-14-27 9 3 17 16 14 27Zm0 0c0-9 7-20 15-22 3 8-5 18-15 22Z" />
      </defs>
      <path className="ff-royal-arch-trace" pathLength="1" d={outline} />
      <path className="ff-royal-arch-inner" d={inner} />
      <g className="ff-royal-arch-blossoms">
        <path d="M21 279c-9-42 15-64 18-101 2-26-14-42 2-76 8-17 25-30 37-31m277 212c15-31-6-60-15-97-5-18 14-45 1-65-8-12-27-27-41-26" />
        <use href={`#${leaves}`} transform="translate(36 193) rotate(28) scale(.7)" />
        <use href={`#${leaves}`} transform="translate(34 125) rotate(28) scale(.6)" />
        <use href={`#${leaves}`} transform="translate(52 85) rotate(30) scale(.65)" />
        <use href={`#${leaves}`} transform="translate(344 205) rotate(-39) scale(.7)" />
        <use href={`#${leaves}`} transform="translate(345 142) rotate(-20) scale(.64)" />
        <use href={`#${flower}`} transform="translate(36 231) rotate(-20) scale(.58)" />
        <use href={`#${flower}`} transform="translate(39 152) rotate(-12) scale(.72)" />
        <use href={`#${flower}`} transform="translate(69 75) rotate(18) scale(.78)" />
        <use href={`#${flower}`} transform="translate(342 254) rotate(27) scale(.65)" />
        <use href={`#${flower}`} transform="translate(346 165) rotate(18) scale(.75)" />
        <use href={`#${flower}`} transform="translate(313 102) scale(.66)" />
        <circle cx="190" cy="15" r="3" />
        <circle cx="78" cy="68" r="2.2" />
        <circle cx="300" cy="97" r="2" />
      </g>
    </svg>
  );
}

export function RosePetals() {
  return (
    <span className="ff-royal-rose-petals" aria-hidden="true" data-royal-petals>
      {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
    </span>
  );
}
