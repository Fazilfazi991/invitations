"use client";

import Link from "next/link";
import { useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const music = "/studio/collection/midnight-elegance/soundtrack.mp3";
const chapters = [
  { time: "7:00 pm", title: "A golden welcome", note: "Find us under the terrace lanterns for the first toast of the evening." },
  { time: "8:00 pm", title: "Dinner by candlelight", note: "We’ll sit down together in the ballroom as the city lights come on." },
  { time: "9:30 pm", title: "After dark", note: "Stay for the music, the dancing and one last toast to what comes next." },
];

export default function MidnightExperience() {
  const [opened, setOpened] = useState(false);
  const [chapter, setChapter] = useState(0);

  return (
    <main className="midnight">
      <nav className="mn-nav"><Link href="/#creations">← Occazn creations</Link><span>Fictional studio demo</span></nav>
      <header className="mn-hero">
        <details className="mn-opening" onToggle={(event) => setOpened(event.currentTarget.open)}>
          <summary data-invitation-open data-invitation-sound="seal"><span className="mn-seal" aria-hidden="true">✦</span><span>{opened ? "Close the silk" : "Lift the silk"}</span></summary>
          <p className="mn-open-line">An evening for the two of us, and all the people we love.</p>
        </details>
        <div className="mn-silk" aria-hidden="true" />
        <div className="mn-dust" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ left: (i * 41 + 8) % 97 + "%", top: (i * 31 + 12) % 90 + "%", animationDelay: -(i * 0.37) + "s" }} />)}</div>
        <div className="mn-title"><p>Saturday after sunset</p><h1>Midnight<br /><em>Elegance</em></h1><p>The engagement of<br /><strong>Vera &amp; Rohan</strong></p></div>
      </header>
      <section className="mn-evening" aria-labelledby="mn-evening-title">
        <div><p className="mn-label">The evening</p><h2 id="mn-evening-title">As the city <em>lights up.</em></h2><p>Saturday, 2 December 2028<br />The Aureate Room, Mumbai</p></div>
        <div className="mn-programme">
          <div className="mn-dial" role="group" aria-label="Evening programme">{chapters.map((item, i) => <button key={item.time} type="button" aria-pressed={chapter === i} data-invitation-sound="bell" onClick={() => setChapter(i)}><span>{i + 1}</span>{item.time}</button>)}</div>
          <div className="mn-chapter" key={chapter} aria-live="polite"><h3>{chapters[chapter].title}</h3><p>{chapters[chapter].note}</p></div>
        </div>
      </section>
      <GuestTools title="Vera & Rohan’s Engagement" starts="2028-12-02T19:00:00+05:30" venue="The Aureate Room" location="Mumbai" music={music} opened={opened} />
      <footer className="mn-footer"><span aria-hidden="true">✦</span><p>Midnight looks good on us.</p><small>Vera &amp; Rohan</small></footer>
    </main>
  );
}
