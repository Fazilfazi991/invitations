"use client";

import Link from "next/link";
import { useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

export default function HousewarmingExperience() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="homecoming">
      <nav className="hc-nav"><Link href="/#creations">← Occazn creations</Link><span>Fictional studio demo</span></nav>
      <header className="hc-hero">
        <div className="hc-copy"><p className="hc-label">A housewarming invitation</p><h1>Home<br /><em>sweet home.</em></h1><p>A new set of keys, a kettle on the stove, and one thing missing: you.</p><div className="hc-note">Come over, <strong>Maya &amp; Dev</strong></div></div>
        <details className="hc-door" onToggle={(event) => setOpened(event.currentTarget.open)}>
          <summary data-invitation-open data-invitation-sound="door"><span className="hc-exterior" aria-hidden="true" /><span className="hc-door-call">{opened ? "Back to the garden" : "Open the front door"}</span></summary>
          <p className="hc-inside">You’re home. Come in for chai.</p>
          <div className="hc-interior" aria-hidden="true" />
        </details>
      </header>
      <section className="hc-visit" aria-labelledby="hc-visit-title">
        <div className="hc-visit-heading"><p className="hc-label">The welcome mat is out</p><h2 id="hc-visit-title">Make yourself <em>at home.</em></h2></div>
        <div className="hc-visit-details"><p><strong>Sunday, 30 July 2028</strong><br />Drop by from 4:00 pm.</p><p><strong>The Frangipani House</strong><br />Fort Kochi, Kerala</p><p>We’re putting on chai, small bites and a long afternoon of catching up. Bring a story.</p></div>
      </section>
      <GuestTools title="Maya & Dev’s Housewarming" starts="2028-07-30T16:00:00+05:30" venue="The Frangipani House" location="Fort Kochi, Kerala" music="/studio/collection/home-sweet-home/soundtrack.mp3" opened={opened} />
      <footer className="hc-footer"><p>Our door is always open.</p><small>Maya &amp; Dev</small></footer>
    </main>
  );
}
