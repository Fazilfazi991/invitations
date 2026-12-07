"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { GuestTools } from "../../studio/invitations/guest-tools";
import { FlowOpening } from "../../studio/invitations/flow-opening";

const media = "/studio/collection/the-royal-nikkah";
const starts = "2028-12-10T11:00:00+05:30";
const petals = [[-88,-49,-46],[-121,54,-22],[-72,103,37],[88,-51,47],[120,45,62],[65,109,-32]] as const;

export function RoyalNikkah() {
  const [entered, setEntered] = useState(false);
  const [lit, setLit] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.fromTo(".rn-dusk > img", { yPercent: -6 }, {
          yPercent: 6, ease: "none", scrollTrigger: { trigger: ".rn-dusk", start: "top bottom", end: "bottom top", scrub: .55 },
        });
        gsap.fromTo(".rn-verse blockquote", { "--rn-line": ".14" }, {
          "--rn-line": "1", ease: "none", scrollTrigger: { trigger: ".rn-verse", start: "top 90%", end: "center 50%", scrub: .55 },
        });
      }, element);
      cleanup = () => context.revert();
    }).catch(() => {});
    return () => { active = false; cleanup?.(); };
  }, []);

  return (
    <main className="royal-nikkah" ref={root}>
      <a className="rn-back" href="/#creations">← Back to creations</a>
      <header className="rn-opening" data-entered={entered}>
        <img className="rn-hall" src={media + "/hall.webp"} alt="" fetchPriority="high" />
        <div className="rn-doors" aria-hidden="true"><span /><span /></div>
        <FlowOpening active={entered} path={media} className="rn-flow" />
        <div className="rn-intro">
          <p lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <h1>Safiya <em>&amp;</em> Rayyan</h1>
          <span>Sunday, 10 December 2028</span>
        </div>
        {!entered && <button className="rn-enter" type="button" data-invitation-open data-invitation-sound="door" onClick={() => setEntered(true)}>Open the palace doors</button>}
        {entered && <a className="rn-scroll" href="#rn-verse">Explore the invitation ↓</a>}
      </header>
      <section className="rn-verse" id="rn-verse" aria-label="Qur’an 78:8">
        <blockquote>
          <p lang="ar" dir="rtl">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
          <p>“And We created you in pairs.”</p>
          <cite>Qur’an 78:8</cite>
        </blockquote>
      </section>
      <section className="rn-letter" aria-labelledby="rn-letter-title">
        <div className="rn-lantern" data-lit={lit}>
          <img src={media + "/lantern.webp"} alt="A brass lantern surrounded by ivory jasmine" width={800} height={800} loading="lazy" />
          {petals.map(([x,y,r],index) => <i key={index} aria-hidden="true" style={{ "--rx": x + "px", "--ry": y + "px", "--rr": r + "deg", "--ri": index } as CSSProperties} />)}
          <button type="button" aria-pressed={lit} data-invitation-sound="magic" onClick={() => setLit(!lit)}>{lit ? "Dim the lantern" : "Light the lantern"}</button>
        </div>
        <div className="rn-letter-copy">
          <h2 id="rn-letter-title">A letter for you</h2>
          <details className="rn-fold">
            <summary data-invitation-sound="page">Unfold our invitation</summary>
            <div>
              <p><em>Assalamu alaikum,</em></p>
              <p>Together with our families, we invite you to celebrate our Nikkah and join us for a meal in the courtyard. Your presence and duas would mean so much to us.</p>
              <p>With love,<br />Safiya &amp; Rayyan</p>
            </div>
          </details>
        </div>
      </section>
      <section className="rn-programme" aria-labelledby="rn-programme-title">
        <h2 id="rn-programme-title">The celebrations</h2>
        <div className="rn-times">
          <article><h3>Nikkah</h3><p>Sunday, 10 December 2028<br /><time dateTime={starts}>11:00 AM IST</time></p><p>The Miraj Court, Kozhikode</p></article>
          <article><h3>Reception</h3><p>Sunday, 10 December 2028<br /><time dateTime="2028-12-10T18:30:00+05:30">6:30 PM IST</time></p><p>The Lantern Courtyard, Kozhikode</p></article>
        </div>
        <GuestTools title="Safiya & Rayyan’s Nikkah" starts={starts} venue="The Miraj Court" location="Kozhikode, Kerala" music={media + "/soundtrack.mp3"} opened={entered} />
      </section>
      <footer className="rn-dusk"><img src={media + "/dusk.webp"} alt="" width={800} height={800} loading="lazy" /><p>With love and duas</p></footer>
    </main>
  );
}
