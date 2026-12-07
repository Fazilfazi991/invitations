"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, MailOpen } from "lucide-react";
import Image from "next/image";

const navigation = [["Home", "#home"], ["Our Creations", "#creations"], ["Occasions", "#occasions"], ["How It Works", "#how-it-works"], ["FAQs", "#faqs"]];

export function StudioNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <header className="studio-nav">
      <div className="studio-nav-inner">
        <a className="studio-logo" href="#home" aria-label="Occazn home"><Image src="/brand/occazn-logo-clean.webp" width={126} height={40} alt="Occazn" /></a>
        <nav className="studio-nav-desktop" aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="studio-nav-actions">
          <a className="studio-button studio-nav-cta" href="#enquire" onClick={() => { if (menu.current) menu.current.open = false; }}>Get Your Invitation <ArrowUpRight size={16} aria-hidden="true" /></a>
          <details ref={menu} className="studio-nav-small" onKeyDown={(event) => {
            if (event.key === "Escape" && menu.current?.open) {
              menu.current.open = false;
              menu.current.querySelector("summary")?.focus();
            }
          }}>
            <summary>Menu <ChevronDown size={14} aria-hidden="true" /></summary>
            <nav aria-label="Mobile navigation">
              {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a>)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function InvitationPhone() {
  return (
    <div className="studio-phone-group">
      <details className="studio-phone">
        <summary aria-label="Open or close the invitation preview">
          <span className="studio-phone-screen">
            <span className="studio-phone-art" aria-hidden="true" />
            <span className="studio-phone-garden" aria-hidden="true" />
            <span className="studio-phone-cover" aria-hidden="true">
              <span className="studio-phone-paper"><span className="studio-phone-flap" /><span className="studio-phone-seal"><MailOpen size={17} strokeWidth={1.35} /></span></span>
              <span>Tap to open</span>
            </span>
            <span className="studio-phone-story" aria-hidden="true"><span>The wedding of</span><strong>Amelia<br /><i>&amp;</i><br />Rohan</strong><span className="studio-phone-rule" /><span>14 November 2027</span></span>
          </span>
        </summary>
      </details>
    </div>
  );
}

const experienceCopy = [
  ["The opening", "A stage for the first moment", "Open an envelope, lift a ribbon, or step into a cinematic scene. Artwork, animation and your choice of music can set the mood.", "View the Cinematic Experience", "/creations/cinematic"],
  ["The details", "Everything guests need", "Give guests a live countdown, clear directions and a simple RSVP. Guests can open and share their invitation from one link.", "View the royal wedding sample", "/creations/royal-wedding"],
  ["The keepsakes", "Make it feel like yours", "Share photos, video and the details of your story within an invitation designed around your celebration.", "View the modern romantic sample", "/creations/modern-romantic"],
  ["The surprise", "A date worth discovering", "Brush away the foil and uncover the date. Little moments like this make the invitation feel like a keepsake guests can open themselves.", "View the Signature Experience", "/creations/signature"],
];

function ScratchDate() {
  const mask = useId();
  const [strokes, setStrokes] = useState("");
  const [revealed, setRevealed] = useState(false);
  const moves = useRef(0);
  function scratch(event: PointerEvent<SVGSVGElement>, start: boolean) {
    const foil = event.currentTarget;
    if (start) {
      if (event.button !== 0) return;
      foil.setPointerCapture(event.pointerId);
    } else if (!foil.hasPointerCapture(event.pointerId)) return;
    const bounds = foil.getBoundingClientRect();
    const x = ((event.clientX - bounds.x) / bounds.width * 300).toFixed(1);
    const y = ((event.clientY - bounds.y) / bounds.height * 120).toFixed(1);
    setStrokes(current => current + (start ? `M${x} ${y}l0.1 0` : `L${x} ${y}`));
    moves.current += 1;
    if (moves.current >= 68) setRevealed(true);
  }
  function toggle() {
    if (revealed) {
      moves.current = 0;
      setStrokes("");
    }
    setRevealed(!revealed);
  }
  return (
    <div className="studio-scratch">
      <div className="studio-scratch-card">
        <strong aria-hidden={!revealed}>14 November 2027</strong>
        {!revealed && <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"
          onPointerDown={event => scratch(event, true)} onPointerMove={event => scratch(event, false)}>
          <defs>
            <mask id={mask}><rect width="300" height="120" fill="white" /><path d={strokes} stroke="black" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" fill="none" /></mask>
            <linearGradient id={mask + "-foil"} x2="1" y2="1"><stop stopColor="#d3a9b6" /><stop offset=".48" stopColor="#f3dac6" /><stop offset="1" stopColor="#a87b94" /></linearGradient>
          </defs>
          <g mask={`url(#${mask})`}>
            <rect width="300" height="120" fill={`url(#${mask}-foil)`} />
            <text x="150" y="66" textAnchor="middle" fill="#4f294c">Scratch to reveal</text>
          </g>
        </svg>}
      </div>
      <button type="button" onClick={toggle}>{revealed ? "Reset the foil" : "Reveal the date"}</button>
      <span className="sr-only" role="status">{revealed ? "Wedding date revealed. 14 November 2027." : ""}</span>
    </div>
  );
}

export function StudioExperience() {
  const [selected, setSelected] = useState(0);
  const [envelope, setEnvelope] = useState(false);
  const [rsvp, setRsvp] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [label, heading, detail, link, href] = experienceCopy[selected];
  const photos = ["/studio/creations/modern-romantic.webp", "/studio/occasions/engagement.webp", "/studio/creations/floral-elegance.webp"];
  const photoDescriptions = ["Oxblood calla lilies on dusty plum stationery", "A ring and ivory ribbon on a blush envelope", "Pink roses on ivory wedding stationery"];
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    if (selected !== 1) return;
    const update = () => setDays(Math.max(0, Math.ceil((Date.UTC(2027, 10, 14) - Date.now()) / 86_400_000)));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [selected]);

  return (
    <section className="studio-experience" aria-labelledby="studio-experience-title">
      <div className="studio-container">
        <h2 className="studio-heading" id="studio-experience-title" data-studio-reveal>Not just an invitation.<br /><em>An experience.</em></h2>
        <div className="studio-experience-grid">
          <div>
            <div role="group" aria-label="Explore invitation features" className="studio-experience-switch">
              {experienceCopy.map(([name], index) => <button type="button" key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{name}</button>)}
            </div>
            <div className="studio-experience-copy" key={label}>
              <h3>{heading}</h3>
              <p>{detail}</p>
              <a href={href} className="studio-text-link">{link} <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="studio-experience-stage">
            {selected === 0 && (
              <button className="studio-stage-envelope" type="button" aria-expanded={envelope} onClick={() => setEnvelope(!envelope)}>
                <span className="studio-stage-card" aria-hidden="true">You’re invited</span>
                <span className="studio-stage-flap" aria-hidden="true" />
                <span className="studio-stage-pocket" aria-hidden="true" />
                <span className="studio-stage-seal" aria-hidden="true"><MailOpen size={18} strokeWidth={1.4} /></span>
                <span className="studio-stage-action">{envelope ? "Close the letter" : "Unfold the letter"} <ArrowDown size={14} aria-hidden="true" /></span>
              </button>
            )}
            {selected === 1 && (
              <div className="studio-stage-details">
                <p>14 November 2027</p><strong>{days ?? "–"}</strong><p>Days to the celebration</p>
                <button type="button" aria-pressed={rsvp} onClick={() => setRsvp(!rsvp)}>{rsvp ? "Sample RSVP selected" : "Try the RSVP preview"}</button>
              </div>
            )}
            {selected === 2 && (
              <div className="studio-stage-gallery">
                <Image src={photos[photo]} alt={photoDescriptions[photo]} fill sizes="(max-width: 760px) 85vw, 42vw" />
                <button type="button" onClick={() => setPhoto((photo + 1) % photos.length)}>Next gallery photo <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            )}
            {selected === 3 && <ScratchDate />}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudioMotion() {
  useEffect(() => {
    const root = document.querySelector(".studio");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let revert: (() => void) | undefined;
    const load = () => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          root.querySelectorAll("[data-studio-reveal]").forEach((element) => {
            gsap.fromTo(element, { y: 17, opacity: 0.68 }, { y: 0, opacity: 1, ease: "power2.out", duration: 0.65, immediateRender: false, scrollTrigger: { trigger: element, start: "top 92%", once: true }, clearProps: "opacity,transform" });
          });
          root.querySelectorAll("[data-studio-drift]").forEach((element) => {
            gsap.fromTo(element, { y: -11 }, { y: 11, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 0.65 } });
          });
          root.querySelectorAll("[data-studio-flagship-drift]").forEach((element) => {
            gsap.fromTo(element, { y: -16 }, { y: 16, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 0.55 } });
          });
          const hero = root.querySelector(".studio-hero-visual");
          hero?.querySelectorAll("[data-studio-layer]").forEach((element, index) => {
            gsap.fromTo(element, { y: 0, scale: 1 }, {
              y: 17 + index * 12, scale: index === 2 ? 1.1 : 1, ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.55 },
            });
          });
        });
        revert = () => media.revert();
      }).catch(() => {});
    };
    const timer = window.setTimeout(load, 160);
    return () => { disposed = true; window.clearTimeout(timer); revert?.(); };
  }, []);
  return null;
}
