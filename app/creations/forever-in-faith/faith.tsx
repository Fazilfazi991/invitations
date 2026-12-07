"use client";

import { useEffect, useRef, useState } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";

const media = "/studio/collection/forever-in-faith";
const starts = "2028-12-16T15:00:00+05:30";

export function WeddingInFaith() {
  const [opened, setOpened] = useState(false);
  const [bells, setBells] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.fromTo(".faith-tint", { xPercent: -38, opacity: .32 }, {
          xPercent: 28, opacity: .8, ease: "none",
          scrollTrigger: { trigger: ".faith-reading", start: "top bottom", end: "bottom 30%", scrub: .65 },
        });
      }, element);
      cleanup = () => context.revert();
    }).catch(() => {});
    return () => { alive = false; cleanup?.(); };
  }, []);

  return (
    <main className="faith-wedding" ref={root}>
      <a className="faith-back" href="/#creations">← Back to creations</a>
      <header className="faith-opening" data-open={opened}>
        <div className="faith-chapel" aria-hidden="true">
          <img src={media + "/chapel.webp"} alt="" fetchPriority="high" />
          <div className="faith-shutters"><span /><span /></div>
          <div className="faith-sun" />
        </div>
        <div className="faith-caption">
          <p>Forever in Faith</p><h1>Clara <em>&amp;</em> Nathan</h1>
          {!opened && <button type="button" data-invitation-open data-invitation-sound="door" onClick={() => setOpened(true)}>Open the chapel doors</button>}
          {opened && <a href="#faith-reading">Step inside ↓</a>}
        </div>
      </header>
      <section className="faith-reading" id="faith-reading" aria-label="A reading for the wedding">
        <div className="faith-tint" aria-hidden="true"><i /><i /><i /></div>
        <blockquote>
          <p>“The greatest of these is charity.”</p>
          <cite>1 Corinthians 13:13</cite>
        </blockquote>
      </section>
      <section className="faith-portrait" aria-labelledby="faith-bell-title">
        <img src={media + "/couple.webp"} width={800} height={800} alt="An illustration of a bride and groom beneath a stained-glass arch" loading="lazy" />
        <div>
          <h2 id="faith-bell-title">Ring the wedding bell</h2>
          <p>One little chime for the day we say our vows.</p>
          <button type="button" className="faith-bell" data-invitation-sound="bell" onClick={() => setBells(bells + 1)}>
            <svg key={bells} className={bells ? "faith-bell-ring" : ""} viewBox="0 0 70 72" aria-hidden="true">
              <path d="M35 14c-15 0-20 12-20 24v8L8 55h54l-7-9v-8c0-12-5-24-20-24Z" fill="#d2a361" stroke="#81512e" strokeWidth="1.5" />
              <path d="M31 12V8a4 4 0 0 1 8 0v4M29 60a6 6 0 0 0 12 0" fill="none" stroke="#81512e" strokeWidth="2.5" />
              <path d="M15 47h40" stroke="#ffe5a5" strokeWidth="1.4" />
            </svg>
            Ring the bell
          </button>
          <span role="status">{bells ? ("Wedding bell rung" + (bells > 1 ? " " + bells + " times." : ".")) : ""}</span>
        </div>
      </section>
      <section className="faith-order" aria-labelledby="faith-order-title">
        <h2 id="faith-order-title">Join us on our wedding day</h2>
        <p>Saturday, 16 December 2028</p>
        <dl>
          <div><dt>The ceremony</dt><dd><time dateTime={starts}>3:00 PM IST</time><br />The Veranda Chapel, Coonoor</dd></div>
          <div><dt>The reception</dt><dd><time dateTime="2028-12-16T17:30:00+05:30">5:30 PM IST</time><br />The Rose Conservatory, Coonoor</dd></div>
        </dl>
        <GuestTools title="Clara & Nathan’s wedding" starts={starts} venue="The Veranda Chapel" location="Coonoor, Tamil Nadu" music={media + "/soundtrack.mp3"} opened={opened} />
      </section>
      <footer className="faith-finale"><img src={media + "/roses.webp"} alt="" width={800} height={800} loading="lazy" /><p>Thank you for sharing in our joy.</p></footer>
    </main>
  );
}
