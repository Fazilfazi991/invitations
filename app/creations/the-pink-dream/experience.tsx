"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, Gift, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GuestTools } from "../../studio/invitations/guest-tools";
import { FlowOpening } from "../../studio/invitations/flow-opening";

const artwork = "/studio/collection/the-pink-dream/cover.webp";
const starts = "2027-04-18T16:00:00+05:30";

function Bow() {
  return (
    <svg className="pink-bow" viewBox="0 0 220 140" aria-hidden="true">
      <path d="M108 65C80 12 9 14 22 62c9 27 48 22 84 8M113 65c33-53 101-49 85-4-10 26-47 23-83 9M105 75C93 102 83 122 61 131l8-22-24 3c24-9 39-21 55-45M114 74c17 28 37 45 65 52l-16-19 23 1c-24-10-46-24-63-43" />
      <path d="M106 58c8-4 15 0 17 7s-4 15-12 17-14-3-15-10c-1-6 4-12 10-14Z" fill="#f5c1d5" />
      <path d="M30 54c11-21 36-13 62 7m35 2c22-19 42-22 62-13" fill="none" stroke="#ffdbe6" strokeWidth="2" />
    </svg>
  );
}

export function PinkDream() {
  const root = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState(false);
  const continueLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (opened) continueLink.current?.focus({ preventScroll: true });
  }, [opened]);
  const [gift, setGift] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    match.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".pink-atmosphere", { yPercent: -4 }, {
        yPercent: 7, ease: "none", scrollTrigger: { trigger: ".pink-house", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".pink-pennant", { scaleX: 0.3 }, {
        scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pink-reveal", start: "top 91%", end: "top 38%", scrub: true },
      });
    }, root);
    return () => match.revert();
  }, []);

  return (
    <main className="pink-dream" ref={root}>
      <header className="pink-house" data-open={opened}>
        <div className="pink-atmosphere" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={artwork} alt="" fetchPriority="high" width={1000} height={1500} />
        </div>
        <div className="pink-shutters" aria-hidden="true"><i /><i /></div>
        <div className="pink-sparkles" aria-hidden="true"><Sparkles /><Sparkles /><Sparkles /></div>
        <div className="pink-house-copy">
          <Bow />
          <h1>The Pink <em>Dream</em></h1>
          <p>Sofia’s ninth birthday</p>
          <button type="button" data-invitation-open data-invitation-sound="magic" onClick={() => setOpened(true)} hidden={opened}>Untie the ribbon</button>
          <a ref={continueLink} href="#pink-gift" hidden={!opened}>The birthday surprise <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <FlowOpening active={opened} path="/studio/collection/the-pink-dream" className="pink-flow" />
      </header>
      <section className="pink-reveal" id="pink-gift" aria-labelledby="pink-gift-title">
        <div className="pink-pennant" aria-hidden="true" />
        <div className="pink-reveal-copy">
          <h2 id="pink-gift-title">A sweet surprise awaits.</h2>
          <p>Come dressed in something that makes you feel wonderful. There’ll be music, little fashion sketches and a slice of cake for everyone.</p>
        </div>
        <div className="pink-gift" data-unwrapped={gift}>
          <div className="pink-cake" aria-hidden="true"><span /><span /><span /><i /></div>
          <div className="pink-gift-box" aria-hidden="true"><span/><Bow /></div>
          <button type="button" data-invitation-sound="magic" onClick={() => setGift(!gift)} aria-pressed={gift}>
            {gift ? "Wrap the gift again" : "Unwrap the gift"} <Gift size={17} aria-hidden="true" />
          </button>
          <p role="status">{gift ? "Surprise! A strawberry layer cake." : ""}</p>
        </div>
      </section>
      <footer className="pink-party" aria-labelledby="pink-party-title">
        <Bow />
        <h2 id="pink-party-title">Meet at the atelier.</h2>
        <p><time dateTime={starts}>Sunday, 18 April 2027 · 4:00 PM IST</time></p>
        <p>The Rose Room · Fort Kochi, Kerala</p>
        <GuestTools title="Sofia’s ninth birthday" starts={starts} venue="The Rose Room" location="Fort Kochi, Kerala" opened={opened} />
        <p className="pink-fine">A fictional birthday invitation by Occazn</p>
      </footer>
    </main>
  );
}
