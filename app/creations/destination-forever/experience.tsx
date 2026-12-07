"use client";

import Link from "next/link";
import { useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const stops = [
  { code: "NAP", name: "Naples", note: "Make Naples your arrival point, then head south to the coast." },
  { code: "AMA", name: "Amalfi", note: "Meet by the water at sunset on Friday for a welcome toast." },
  { code: "RAV", name: "Ravello", note: "Join us at Villa delle Stelle on Saturday for the ceremony and dinner." },
];

export default function DestinationExperience() {
  const [opened, setOpened] = useState(false);
  const [stop, setStop] = useState(0);

  return (
    <main className="destination">
      <nav className="df-nav"><Link href="/#creations">← Occazn creations</Link><span>Fictional studio demo</span></nav>
      <header className="df-hero">
        <div className="df-postcard"><div className="df-caption">Ravello · Amalfi Coast</div></div>
        <details className="df-passport" onToggle={(event) => setOpened(event.currentTarget.open)}>
          <summary data-invitation-open data-invitation-sound="seal">
            <span className="df-pass-crown" aria-hidden="true">✷</span><span>Wedding passport</span><span className="df-pass-cta">{opened ? "Close your passport" : "Open your passport"}</span>
          </summary>
          <div className="df-pass-inside"><span className="df-stamp">RAV<br /><small>ITALIA</small></span><p>14 October 2028<br />Boarding together, always.</p></div>
        </details>
        <div className="df-title"><p>Celeste &amp; Luca</p><h1>Destination <em>Forever</em></h1><p>A wedding weekend on the Italian coast.</p></div>
      </header>
      <section className="df-route" aria-labelledby="df-route-title">
        <p className="df-label">The long way to love</p><h2 id="df-route-title">Follow the coast.</h2>
        <div className="df-track">
          <svg viewBox="0 0 600 105" preserveAspectRatio="none" aria-hidden="true"><path d="M28 74C165-19 228-3 300 54S427 121 574 28" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 9" /></svg>
          <div role="group" aria-label="Travel stops">{stops.map((item, index) => <button key={item.code} type="button" aria-pressed={stop === index} data-invitation-sound="seal" onClick={() => setStop(index)}><strong>{item.code}</strong><span>{item.name}</span></button>)}</div>
        </div>
        <p className="df-route-note" aria-live="polite">{stops[stop].note}</p>
        <div className="df-ticket"><div><span className="df-label">Boarding pass · Wedding day</span><h3>Saturday, 14 October 2028</h3><p>4:30 pm · Villa delle Stelle, Ravello</p></div><span className="df-ticket-code" aria-hidden="true">RAV</span></div>
      </section>
      <GuestTools title="Celeste & Luca’s Destination Wedding" starts="2028-10-14T16:30:00+02:00" venue="Villa delle Stelle" location="Ravello, Amalfi Coast" music="/studio/collection/destination-forever/soundtrack.mp3" opened={opened} />
      <footer className="df-footer"><p>See you on the coast.</p><small>Celeste &amp; Luca</small></footer>
    </main>
  );
}
