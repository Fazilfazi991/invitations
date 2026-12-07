"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, MoonStar, Star } from "lucide-react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const starts = "2027-06-13T11:00:00+05:30";
const artwork = "/studio/collection/little-miracle/cover.webp";
const stars = ["Gather the first star", "Gather the second star", "Gather the third star"];

export function LittleMiracle() {
  const [opened, setOpened] = useState(false);
  const continueLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (opened) continueLink.current?.focus({ preventScroll: true });
  }, [opened]);
  const [gathered, setGathered] = useState<number[]>([]);
  const [showName, setShowName] = useState(false);

  function gatherStar(index: number) {
    if (gathered.includes(index)) return;
    const next = [...gathered, index];
    setGathered(next);
    if (next.length === stars.length) setShowName(true);
  }

  return (
    <main className="lm-tale">
      <header className="lm-night" data-awake={opened}>
        <div className="lm-world" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={artwork} alt="" width={1000} height={1500} fetchPriority="high" />
        </div>
        <div className="lm-shadows" aria-hidden="true">
          <i /><i /><i />
          <svg className="lm-butterfly" viewBox="0 0 32 32" fill="currentColor"><path d="M15 16C9 6 1 6 3 15c1 4 5 6 9 5-5 6-5 9-1 9 3 0 5-4 5-12 2 6 4 11 8 11 4-1 1-5-3-8 5 1 9-1 9-6 0-8-9-4-13 2l2-10-1-1-2 9-4-8-1 1 4 9Z" /></svg>
        </div>
        <div className="lm-intro">
          <MoonStar size={28} strokeWidth={1.3} aria-hidden="true" />
          <h1>Little <em>Miracle</em></h1>
          <p>A naming celebration for someone very small and very loved.</p>
          <button type="button" hidden={opened} data-invitation-open data-invitation-sound="magic" onClick={() => setOpened(true)}>Wake the stars</button>
          <a ref={continueLink} href="#lm-name" hidden={!opened}>Follow the starlight <ArrowDown aria-hidden="true" size={17} /></a>
        </div>
      </header>
      <section className="lm-constellation" id="lm-name" aria-labelledby="lm-name-title">
        <div className="lm-copy">
          <h2 id="lm-name-title">A name written<br /> in the stars.</h2>
          <p>Gather three little stars to discover the name we’ve been saving for this day.</p>
          <button type="button" className="lm-name-skip" onClick={() => setShowName(true)} hidden={showName}>Reveal the name directly</button>
        </div>
        <div className="lm-sky" data-finished={showName}>
          <svg viewBox="0 0 300 300" className="lm-orbit" aria-hidden="true" fill="none">
            <circle cx="150" cy="150" r="130" /><ellipse cx="150" cy="150" rx="146" ry="104" transform="rotate(-34 150 150)" />
            <path d="M68 77l147 19-40 133L68 77Z" />
          </svg>
          {stars.map((label, index) => (
            <button key={label} className="lm-star" type="button" onClick={() => gatherStar(index)} aria-label={label}
             aria-pressed={gathered.includes(index)}
             data-invitation-sound={gathered.includes(index) ? undefined : "magic"}>
              <Star aria-hidden="true" strokeWidth={1.28} />
            </button>
          ))}
          <div className="lm-name" aria-live="polite">{showName ? "Mira" : <span className="sr-only">{gathered.length} of {stars.length} stars gathered</span>}</div>
        </div>
      </section>
      <footer className="lm-gathering">
        <svg viewBox="0 0 120 92" width="78" height="60" fill="none" stroke="currentColor" aria-hidden="true"><path d="M13 83h91c12-10 3-30-12-30-3-19-22-28-37-17-12-16-35-5-34 10C0 49 1 72 13 83Z" /><path d="M55 26l3-11m15 16 8-10m-42 9-6-9M87 27c12 0 12 15 0 15" /></svg>
        <h2>Come meet our little one.</h2>
        <p><time dateTime={starts}>Sunday, 13 June 2027 · 11:00 AM IST</time></p>
        <p>The Magnolia Veranda · Kottayam, Kerala</p>
        <GuestTools title="Mira’s naming celebration" starts={starts} venue="The Magnolia Veranda" location="Kottayam, Kerala" opened={opened} />
        <small>A fictional naming invitation by Occazn</small>
      </footer>
    </main>
  );
}
