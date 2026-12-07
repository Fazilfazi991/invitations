"use client";

import { useEffect, useRef, useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const media = "/studio/collection/the-sacred-knot";
const starts = "2028-08-26T10:30:00+05:30";
const programme = [
  { time: "9:30 AM", iso: "2028-08-26T09:30:00+05:30", title: "Welcome to the courtyard", note: "Jasmine, lamps and a warm welcome from our families." },
  { time: "10:30 AM", iso: starts, title: "Muhurtham", note: "Join us as we exchange garlands and tie the thali." },
  { time: "12:30 PM", iso: "2028-08-26T12:30:00+05:30", title: "Wedding sadya", note: "A traditional lunch served on banana leaves." },
];

const flowerPalette = ["#e5ab43", "#a73529", "#f6ddb0", "#dc6d35"];
const flowerSlots = Array.from({ length: 16 }, (_, index) => {
  const angle = index * Math.PI / 8 - Math.PI / 2;
  const distance = index % 2 === 0 ? 102 : 119;
  return { x: 150 + Math.cos(angle) * distance, y: 150 + Math.sin(angle) * distance, rotate: index * 22.5, fill: flowerPalette[index % flowerPalette.length] };
});

export function SacredKnot() {
  const root = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState(false);
  const [flowers, setFlowers] = useState(0);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    let revert: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.fromTo(".sk-rangoli figure > svg", { rotate: -9 }, {
          rotate: 5, ease: "none",
          scrollTrigger: { trigger: ".sk-rangoli", start: "top bottom", end: "bottom top", scrub: .58 },
        });
      }, element);
      revert = () => context.revert();
    }).catch(() => {});
    return () => { active = false; revert?.(); };
  }, []);

  return (
    <main className="sacred-knot" ref={root}>
      <a className="sk-back" href="/#creations">← Back to creations</a>
      <header className="sk-front" data-open={opened}>
        <div className="sk-portico">
          <img src={media + "/mandap.webp"} alt="" fetchPriority="high" />
          <div className="sk-door-pair" aria-hidden="true"><span /><span /></div>
          <div className="sk-lamps" aria-hidden="true"><i /><i /></div>
          {!opened && <button type="button" className="sk-enter" data-invitation-open data-invitation-sound="door" onClick={() => { setOpened(true); setLit(true); }}>Open the courtyard doors</button>}
        </div>
        <div className="sk-name">
          <p>The Sacred Knot</p>
          <h1>Meera <em>&amp;</em> Arjun</h1>
          <p>26 August 2028 · Alappuzha, Kerala</p>
        </div>
      </header>
      <section className="sk-garland" aria-labelledby="sk-garland-title">
        <img src={media + "/couple.webp"} alt="An illustrated Kerala bride and groom in ivory and gold" width={800} height={800} loading="lazy" />
        <div>
          <h2 id="sk-garland-title">Beneath the marigolds</h2>
          <p>With the blessings of our families, we invite you to witness our wedding and share a traditional sadya with us.</p>
          <button className="sk-button" type="button" aria-pressed={lit} data-invitation-sound="magic" onClick={() => setLit(!lit)}>{lit ? "Lower the lamps" : "Light the lamps"}</button>
          <div className="sk-brass-row" aria-hidden="true" data-lit={lit}><i /><i /><i /></div>
        </div>
      </section>
      <section className="sk-rangoli" aria-labelledby="sk-rangoli-title">
        <div>
          <h2 id="sk-rangoli-title">A flower for our pookalam</h2>
          <p>Add petals to the circular flower design as a little wedding blessing.</p>
          <button className="sk-button" type="button" data-invitation-sound="magic" disabled={flowers===4} onClick={() => setFlowers(value => Math.min(value + 1, 4))}>{flowers===4 ? "Pookalam complete" : "Place a flower"}</button>
          <p className="sk-progress" role="status">{flowers ? flowers + " of 4 flowers placed." : ""}</p>
        </div>
        <figure>
          <img src={media + "/rangoli.webp"} alt="A circular Kerala pookalam with orange flowers and a central lotus" width={800} height={800} loading="lazy" />
          <svg aria-hidden="true" viewBox="0 0 300 300">
            <circle cx="150" cy="150" r="143" fill="none" stroke="#f4cb74" strokeWidth="1" />
            {flowerSlots.map((petal,index) => <g key={index} transform={`translate(${petal.x} ${petal.y}) rotate(${petal.rotate})`}>
              <path data-bloom={index < flowers * 4} fill={petal.fill} stroke="#f7d598" strokeWidth=".6" d="M0-12C12-8 13-1 7 3C4 6 1 7 0 11C-2 7-5 6-8 2C-14-4-10-9 0-12Z" />
            </g>)}
          </svg>
        </figure>
      </section>
      <section className="sk-programme" aria-labelledby="sk-programme-title">
        <h2 id="sk-programme-title">The wedding morning</h2>
        <p>Saturday, 26 August 2028 · The Marigold Tharavadu, Alappuzha</p>
        <ol>
          {programme.map(event => <li key={event.iso}><time dateTime={event.iso}>{event.time} IST</time><div><h3>{event.title}</h3><p>{event.note}</p></div></li>)}
        </ol>
        <GuestTools title="Meera & Arjun’s wedding" starts={starts} venue="The Marigold Tharavadu" location="Alappuzha, Kerala" music={media + "/soundtrack.mp3"} opened={opened} />
      </section>
      <footer className="sk-close"><p>Come for the vows. Stay for the sadya.</p></footer>
    </main>
  );
}
