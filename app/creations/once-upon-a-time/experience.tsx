"use client";

import Link from "next/link";
import { useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const pages = [
  { title: "Where the path began", text: "They met at the edge of the woods, sharing an umbrella and laughing at the rain." },
  { title: "A promise beneath the oaks", text: "Years later, under the same branches, one question changed the rest of the story." },
  { title: "The chapter we share", text: "Sunday, 10 September 2028 · 4:00 pm · Alderwood House, Bath." },
];

export default function StorybookExperience() {
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);

  return (
    <main className="storybook">
      <nav className="sb-nav"><Link href="/#creations">← Occazn creations</Link><span>Fictional studio demo</span></nav>
      <header className="sb-forest">
        <div className="sb-flies" aria-hidden="true">{Array.from({length: 9}, (_, i) => <i key={i} style={{left: (i * 47 + 10) % 95 + "%", top: (i * 33 + 26) % 86 + "%", animationDelay: -i + "s"}} />)}</div>
        <div className="sb-cover-copy"><p>The story of Elowen &amp; Finn</p><h1>Once upon<br /><em>a time</em></h1><a href="#storybook" data-invitation-open data-invitation-sound="page" onClick={() => setOpened(true)}>Open the storybook <span aria-hidden="true">↓</span></a></div>
      </header>
      <section className="sb-reading" id="storybook" aria-labelledby="sb-reading-title">
        <p className="sb-label">A woodland story</p><h2 id="sb-reading-title">Turn the page.</h2>
        <div className="sb-spread">
          <div className="sb-page-art" aria-hidden="true"></div>
          <div className="sb-story-page">
            <div className="sb-leaf" key={page} aria-live="polite"><p className="sb-label">Chapter {page + 1}</p><h3>{pages[page].title}</h3><p>{pages[page].text}</p></div>
            <div className="sb-turns"><button type="button" disabled={page === 0} data-invitation-sound="page" onClick={() => setPage(page - 1)}>← Previous</button><button type="button" disabled={page === pages.length - 1} data-invitation-sound="page" onClick={() => { setPage(page + 1); setOpened(true); }}>{page === 1 ? "Reveal the date" : "Next page"} →</button></div>
          </div>
        </div>
      </section>
      <GuestTools title="Elowen & Finn’s Woodland Wedding" starts="2028-09-10T16:00:00+01:00" venue="Alderwood House" location="Bath" music="/studio/collection/once-upon-a-time/soundtrack.mp3" opened={opened} />
      <footer className="sb-footer"><small>And so the story goes on.</small><p>Elowen &amp; Finn</p></footer>
    </main>
  );
}
