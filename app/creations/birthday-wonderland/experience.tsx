"use client";

import { useEffect, useRef, useState } from "react";
import { CakeSlice, ChevronDown, Gift, RotateCcw } from "lucide-react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const starts = "2027-05-08T15:00:00+05:30";
const artwork = "/studio/collection/birthday-wonderland/cover.webp";
const balloons = ["Red", "Blue", "Yellow", "Pink", "Green"];

export function BirthdayWonderland() {
  const [unboxed, setUnboxed] = useState(false);
  const continueLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (unboxed) continueLink.current?.focus({ preventScroll: true });
  }, [unboxed]);
  const [popped, setPopped] = useState<string[]>([]);
  const [candles, setCandles] = useState(true);

  return (
    <main className="wland">
      <header className="wland-big-top" data-open={unboxed}>
        <div className="wland-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={artwork} alt="A hand-painted birthday funfair with party animals, gifts and balloons." width={1000} height={1500} fetchPriority="high" />
        </div>
        <div className="wland-lettering">
          <h1>Birthday<br /><em>Wonderland</em></h1>
          <p>Leo is turning seven!</p>
          <div className="wland-box" aria-hidden="true">
            <span className="wland-lid"><Gift /></span>
            <span className="wland-base" />
            <div className="wland-confetti"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <button type="button" data-invitation-open data-invitation-sound="magic" onClick={() => setUnboxed(true)} hidden={unboxed}>Open the birthday box</button>
          <a ref={continueLink} href="#wland-balloons" hidden={!unboxed}>Join the party <ChevronDown aria-hidden="true" size={20} /></a>
        </div>
      </header>
      <section className="wland-field" id="wland-balloons" aria-labelledby="wland-balloon-title">
        <h2 id="wland-balloon-title">Pop the balloons!</h2>
        <p>Pick a colour and see what happens.</p>
        <div className="wland-balloons">
          {balloons.map((color) => {
            const isPopped = popped.includes(color);
            return (
              <button key={color} className="wland-balloon" type="button" data-color={color} data-popped={isPopped} data-invitation-sound={isPopped ? undefined : "pop"}
                aria-label={isPopped ? color + " balloon popped" : "Pop the " + color.toLowerCase() + " balloon"} aria-disabled={isPopped}
                onClick={() => { if (!isPopped) setPopped((previous) => [...previous, color]); }}>
                <svg viewBox="0 0 80 130" aria-hidden="true" strokeWidth="2"><path d="M40 100c9-19 32-35 32-62C72 18 57 5 40 5S8 18 8 38c0 27 23 43 32 62Zm0-5-6 10h12z"/><path d="M41 105c-12 11 12 14 2 24" fill="none"/><path d="M19 32c0-8 7-16 15-18" fill="none" stroke="#fff4d8" strokeWidth="5" strokeLinecap="round"/></svg>
              </button>
            );
          })}
        </div>
        <p className="wland-popped" role="status">{popped.length === balloons.length ? "You popped them all!" : popped.length + " of " + balloons.length + " balloons popped"}</p>
        <button type="button" className="wland-reset" disabled={!popped.length} onClick={() => setPopped([])}><RotateCcw size={15} aria-hidden="true" /> Refill the balloons</button>
      </section>
      <section className="wland-cake-scene" aria-labelledby="wland-cake-title">
        <div className="wland-cake" data-lit={candles} aria-hidden="true">
          <div className="wland-candles"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="wland-frosting" />
          <div className="wland-sponge" />
          <div className="wland-cake-stand" />
        </div>
        <div>
          <h2 id="wland-cake-title">Make a wish.</h2>
          <p>Seven candles, one big birthday wish.</p>
          <button className="wland-action" type="button" data-invitation-sound="magic" onClick={() => setCandles(!candles)}>
            <CakeSlice size={20} aria-hidden="true" /> {candles ? "Blow out the candles" : "Relight the candles"}
          </button>
          <p role="status" className="wland-wish">{candles ? "" : "Happy birthday, Leo!"}</p>
        </div>
      </section>
      <footer className="wland-ticket">
        <h2>Your ticket to the funfair.</h2>
        <p><time dateTime={starts}>Saturday, 8 May 2027 · 3:00 PM IST</time></p>
        <p>The Garden Pavilion · Panampilly Nagar, Kochi</p>
        <GuestTools title="Leo’s seventh birthday" starts={starts} venue="The Garden Pavilion" location="Panampilly Nagar, Kochi" opened={unboxed} />
        <small>A fictional birthday invitation by Occazn</small>
      </footer>
    </main>
  );
}
