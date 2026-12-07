"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const art = "/studio/collection/our-love-story";
const starts = "2028-11-18T16:30:00+05:30";
const chapters = [
  { label: "The first hello", date: "August 2021", img: "meeting", alt: "Nora and Dev meeting in a bookshop", text: "There was only one copy left. Dev offered Nora the book, and they ended up talking until the shop closed." },
  { label: "The question", date: "October 2026", img: "proposal", alt: "Dev proposing to Nora under autumn trees", text: "On an autumn walk, Dev stopped under a tree the colour of honey. Nora said yes before he finished the question." },
  { label: "The wedding", date: "November 2028", img: "evening", alt: "Nora and Dev under a canopy of courtyard lights", text: "Our favourite people, an evening under the lights, and a new chapter together. We hope you’ll be there." },
];

function ScratchDate() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const foil = ctx.createLinearGradient(0, 0, 480, 190);
    ["#8c6237", "#e3b67d", "#f3d9a3", "#ab7846"].forEach((tone, index) => foil.addColorStop(index / 3, tone));
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, 480, 190);
    ctx.fillStyle = "rgba(255,247,204,.38)";
    for (let index = 0; index < 1100; index++) {
      ctx.fillRect((index * 67) % 480, (index * 157) % 190, 2, 1);
    }
    setActive(true);
  }, []);

  function scratch(event: PointerEvent<HTMLCanvasElement>, first = false) {
    if (!active || revealed) return;
    const surface = event.currentTarget;
    if (first) surface.setPointerCapture(event.pointerId);
    else if (!surface.hasPointerCapture(event.pointerId)) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const box = surface.getBoundingClientRect();
    const point = { x: (event.clientX - box.left) * 480 / box.width, y: (event.clientY - box.top) * 190 / box.height };
    const previous = last.current ?? point;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = 45;
    ctx.beginPath();
    ctx.moveTo(previous.x, previous.y);
    ctx.lineTo(point.x + .01, point.y);
    ctx.stroke();
    last.current = point;
  }

  function check(event: PointerEvent<HTMLCanvasElement>) {
    last.current = null;
    const ctx = event.currentTarget.getContext("2d");
    if (!ctx) return;
    const pixels = ctx.getImageData(0, 0, 480, 190).data;
    let clear = 0;
    let area = 0;
    for (let x = 4; x < 480; x += 12) {
      for (let y = 4; y < 190; y += 12) {
        clear += Number(pixels[(y * 480 + x) * 4 + 3] < 40);
        area++;
      }
    }
    if (clear > area * .36) setRevealed(true);
  }

  return (
    <section className="love-date" aria-labelledby="love-date-title">
      <h2 id="love-date-title">A date to remember</h2>
      <p>Scratch the foil to uncover our wedding date.</p>
      <div className="love-foil">
        <div className="love-date-value" aria-hidden={active && !revealed}>
          <time dateTime={starts}>18 November 2028</time>
          <span>Saturday · 4:30 PM IST</span>
        </div>
        <canvas ref={canvas} width="480" height="190" aria-hidden="true" hidden={!active || revealed}
          onPointerDown={event => scratch(event, true)} onPointerMove={event => scratch(event)}
          onPointerUp={check} onPointerCancel={check} onLostPointerCapture={() => { last.current = null; }} />
      </div>
      <button type="button" className="love-thread-button" data-invitation-sound="magic" onClick={() => setRevealed(true)} disabled={revealed}>
        {revealed ? "Date revealed" : "Reveal without scratching"}
      </button>
      <span className="love-sr-only" role="status">{revealed ? "18 November 2028, 4:30 PM IST." : ""}</span>
    </section>
  );
}

export function LoveStory() {
  const root = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState(0);
  const chapter = chapters[active];
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    let revert: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.fromTo(".love-finale img", { scale: 1.16, yPercent: -5 }, {
          scale: 1.03, yPercent: 3, ease: "none",
          scrollTrigger: { trigger: ".love-finale", start: "top bottom", end: "bottom bottom", scrub: .55 },
        });
      }, element);
      revert = () => context.revert();
    }).catch(() => {});
    return () => { active = false; revert?.(); };
  }, []);

  return (
    <main className="love-story" ref={root}>
      <a className="love-back" href="/#creations">← Back to creations</a>
      <header className="love-opening" data-open={opened}>
        <img src={art + "/cover.webp"} alt="" fetchPriority="high" />
        <div className="love-letter-paper" aria-hidden="true"><span>Dear guest,</span><span>Here is how it began.</span></div>
        <div className="love-intro">
          <p>A wedding invitation</p>
          <h1>Nora <em>&amp;</em> Dev</h1>
          {opened ? <a className="love-open" href="#love-book-title">Read our story ↓</a> :
            <button className="love-open" type="button" data-invitation-open data-invitation-sound="seal" onClick={() => setOpened(true)}>Break the seal</button>}
        </div>
      </header>
      <section className="love-book" aria-labelledby="love-book-title">
        <header><h2 id="love-book-title">Our Love Story</h2><p>Three moments from the story that brought us here.</p></header>
        <div className="love-index" aria-label="Relationship timeline">
          {chapters.map((entry, index) => <button key={entry.label} type="button" data-invitation-sound="camera" aria-pressed={index === active} onClick={() => setActive(index)}>{entry.label}</button>)}
        </div>
        <div className="love-chapter" aria-live="polite" key={chapter.label}>
          <figure><img src={art + "/" + chapter.img + ".webp"} alt={chapter.alt} width={800} height={800} loading="lazy" /><figcaption>{chapter.date}</figcaption></figure>
          <div><h3>{chapter.label}</h3><p>{chapter.text}</p></div>
        </div>
      </section>
      <ScratchDate />
      <section className="love-gather">
        <div><h2>Meet us under the lights</h2><p>The Lantern Courtyard, Fort Kochi</p><p>Vows at 4:30 PM · Dinner at 6:30 PM</p></div>
        <GuestTools title="Nora & Dev’s wedding" starts={starts} venue="The Lantern Courtyard" location="Fort Kochi, Kerala" music={art + "/soundtrack.mp3"} opened={opened} />
      </section>
      <footer className="love-finale">
        <img src={art + "/evening.webp"} alt="" width={800} height={800} loading="lazy" />
        <p>See you in the next chapter.</p>
      </footer>
    </main>
  );
}
