"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Bell, BookOpen } from "lucide-react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const starts = "2027-07-04T10:30:00+05:30";
const artwork = "/studio/collection/heavens-little-blessing/cover.webp";

function Dove({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 96 64" aria-hidden="true" fill="currentColor">
    <path d="M45 41C25 36 16 24 5 11l23 13L18 7l23 18C36 15 38 9 44 2c7 14 10 26 14 30 9-5 20-13 26-11 7 3 6 8 7 10l5 2-7 3c-5 11-23 18-39 16-10 7-21 11-33 10l8-10-12 3c12-7 23-9 32-14Z" />
  </svg>;
}

export function HeavensBlessing() {
  const [opened, setOpened] = useState(false);
  const continueLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (opened) continueLink.current?.focus({ preventScroll: true });
  }, [opened]);
  const [ceremonyOpen, setCeremonyOpen] = useState(false);
  const [bellCount, setBellCount] = useState(0);
  const ceremony = useRef<HTMLDetailsElement>(null);

  function revealCeremony() {
    if (ceremony.current) ceremony.current.open = true;
    setOpened(true);
  }

  return (
    <main className="hlb-invitation">
      <header className="hlb-arch" data-lit={opened}>
        <div className="hlb-arch-art" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={artwork} alt="" width={1000} height={1500} fetchPriority="high" />
        </div>
        <div className="hlb-rays" aria-hidden="true" />
        <Dove className="hlb-dove hlb-dove-first" /><Dove className="hlb-dove hlb-dove-second" />
        <div className="hlb-heading">
          <svg width="30" height="42" viewBox="0 0 30 42" aria-hidden="true"><path d="M15 4v34M5 16h20" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <h1>Heaven’s Little <em>Blessing</em></h1>
          <p>The baptism of Clara Joseph</p>
          <button type="button" data-invitation-open data-invitation-sound="bell" onClick={revealCeremony} hidden={opened}>Reveal the ceremony</button>
          <a ref={continueLink} href="#hlb-ceremony" hidden={!opened}>Ceremony and gathering <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </header>
      <article className="hlb-scripture" aria-label="Scripture">
        <span aria-hidden="true"><BookOpen size={27} strokeWidth={1} /></span>
        <blockquote>“Suffer the little children to come unto me, and forbid them not: for of such is the kingdom of God.”</blockquote>
        <cite>Mark 10:14 · King James Version</cite>
      </article>
      <section className="hlb-ceremony" id="hlb-ceremony" aria-labelledby="hlb-ceremony-title">
        <h2 id="hlb-ceremony-title">On Clara’s baptism day.</h2>
        <details ref={ceremony} onToggle={(event) => setCeremonyOpen(event.currentTarget.open)}>
          <summary><span>{ceremonyOpen ? "Hide ceremony details" : "See ceremony details"}</span><span aria-hidden="true">+</span></summary>
          <div className="hlb-order">
            <div>
              <h3>The Baptism</h3>
              <p><time dateTime={starts}>Sunday, 4 July 2027 · 10:30 AM IST</time></p>
              <p>Chapel of the Good Shepherd · Kottayam, Kerala</p>
            </div>
            <div>
              <h3>Lunch with the family</h3>
              <p>After the ceremony</p>
              <p>The chapel garden hall</p>
            </div>
          </div>
        </details>
        <GuestTools title="Clara’s baptism" starts={starts} venue="Chapel of the Good Shepherd" location="Kottayam, Kerala" opened={opened} />
      </section>
      <footer className="hlb-farewell" data-ring={bellCount % 2}>
        <button type="button" className="hlb-bell" onClick={() => setBellCount((count) => count + 1)} data-invitation-sound="bell" aria-label="Ring the little bell"><Bell size={27} strokeWidth={1.45} aria-hidden="true" /></button>
        <h2>Thank you for your prayers.</h2>
        <p>We would love to share this day with you.</p>
        <p className="hlb-bell-status" role="status">{bellCount ? "The bell rang " + bellCount + (bellCount === 1 ? " time." : " times.") : ""}</p>
        <small>A fictional baptism invitation by Occazn</small>
      </footer>
    </main>
  );
}
