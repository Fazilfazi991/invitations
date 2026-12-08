"use client";

import { ArrowDown, MapPin, Plus } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const media = "/invitations/vishnu-arya/royal";
const motionQuery = "(prefers-reduced-motion: no-preference)";

export function TempleMotif({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 116 36" fill="none" aria-hidden="true">
    <path data-royal-ink pathLength="1" d="M4 22h29c10 0 18-8 25-16 7 8 15 16 25 16h29M4 26h31c10 0 16-4 23-9 7 5 13 9 23 9h31M45 15c4-1 9-5 13-12 4 7 9 11 13 12M47 27l11 6 11-6" />
    <path d="m53 11 5 7 5-7M37 24l-3-4m45 4 3-4" />
    <circle cx="4" cy="22" r="1.6" /><circle cx="112" cy="22" r="1.6" />
  </svg>;
}

function OrnamentalFrame({ className = "" }: { className?: string }) {
  return <svg className={`va-royal-ornamental-frame ${className}`} viewBox="0 0 360 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path data-royal-ink pathLength="1" vectorEffect="non-scaling-stroke" d="M8 511V138c0-56 51-94 111-104 28-5 47-19 61-29 14 10 33 24 61 29 60 10 111 48 111 104v373H8Z" />
    <path data-royal-ink pathLength="1" vectorEffect="non-scaling-stroke" d="M15 503V142c0-53 48-91 105-101 27-5 47-16 60-26 13 10 33 21 60 26 57 10 105 48 105 101v361H15Z" />
    <path vectorEffect="non-scaling-stroke" d="M15 473q24 21 46 22m284-22q-24 21-46 22M15 465q23 16 40 8m290-8q-23 16-40 8" />
  </svg>;
}

function FallingFlowers({ className = "" }: { className?: string }) {
  return <div className={`va-royal-falling-flowers ${className}`} aria-hidden="true">
    {Array.from({ length: 10 }, (_, i) => <i key={i} data-flower={i % 3 === 0 ? "jasmine" : "rose"} style={{ "--flower-index": i } as CSSProperties} />)}
  </div>;
}

function Garlands() {
  return <div className="va-royal-jasmine-canopy" aria-hidden="true">
    {Array.from({ length: 5 }, (_, strand) => <div key={strand} data-royal-garland style={{ "--strand": strand } as CSSProperties}>
      {Array.from({ length: 8 }, (_, bud) => <i key={bud} style={{ "--bud": bud } as CSSProperties} />)}
    </div>)}
  </div>;
}

function FlowerCarpet() {
  const rings = [
    { count: 24, radius: 60, fill: "#a84b33", scale: 8 },
    { count: 20, radius: 48, fill: "#e9b14d", scale: 8 },
    { count: 16, radius: 35, fill: "#f9e7b4", scale: 7 },
    { count: 12, radius: 22, fill: "#78905a", scale: 7 },
    { count: 8, radius: 10, fill: "#d27039", scale: 6 },
  ];
  return <svg className="va-royal-flower-carpet" viewBox="0 0 144 144" aria-hidden="true">
    <circle cx="72" cy="72" r="69" fill="#213e2c" stroke="#a88245" strokeWidth=".8" />
    <circle cx="72" cy="72" r="64" fill="none" stroke="#cf9c42" strokeWidth=".8" strokeDasharray="1 3" />
    {rings.map(({ count, radius, fill, scale }) => <g key={radius} data-royal-rangoli fill={fill}>
      {Array.from({ length: count }, (_, index) => <g key={index} transform={`rotate(${index * 360 / count} 72 72)`}>
        <ellipse cx="72" cy={72 - radius} rx={scale * .46} ry={scale} stroke="#382717" strokeWidth=".34" />
        <path d={`M72 ${72 - radius + scale * .6}v${-scale * 1.2}`} stroke="#ffe6ab" strokeOpacity=".36" strokeWidth=".5" />
      </g>)}
    </g>)}
    <circle cx="72" cy="72" r="4" fill="#efd184" />
  </svg>;
}

function Nilavilakku() {
  return <svg viewBox="0 0 180 280" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="va-royal-brass"><stop stopColor="#4f300d" /><stop offset=".17" stopColor="#bd8b42" /><stop offset=".39" stopColor="#8f5c22" /><stop offset=".56" stopColor="#ffe6a3" /><stop offset=".78" stopColor="#a56828" /><stop offset="1" stopColor="#51340d" /></linearGradient>
      <linearGradient id="va-royal-fire" x1="0" y1="1" x2="0" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#f0a735" /><stop offset=".56" stopColor="#fff2b4" /><stop offset="1" stopColor="#e78a35" /></linearGradient>
    </defs>
    <ellipse cx="90" cy="262" rx="69" ry="10" fill="#09170e" fillOpacity=".64" />
    <g fill="url(#va-royal-brass)" stroke="#bd9a61" strokeWidth=".65">
      <path d="M87 255h-53l6-7q26-5 42-24l3-61-6-9 6-10v-15L69 115H51Q31 111 19 99l142 0q-12 12-32 16h-18l-16 14v15l6 10-6 9 3 61q16 19 42 24l6 7H87Z" />
      <path d="M32 256h116l4 6H28ZM80 145h20l2 4H78ZM78 155h24v4H78ZM83 188h14l1 4H82ZM78 225h24l4 5H74ZM23 94q67-12 134 0l6 5q-73 8-146 0ZM78 92l5-43-6-7 6-5 2-11 5-10 5 10 2 11 6 5-6 7 5 43Z" />
      <path d="M42 249q31-4 48-24 20 20 48 24M90 51l1 34M34 105q56 9 112 0M81 119q9 5 18 0" stroke="#f1c778" strokeOpacity=".55" />
    </g>
    <g className="va-royal-nilavilakku-flames" fill="url(#va-royal-fire)">
      <path d="M40 95c-10-7-3-19 1-27-1 10 12 17 4 27Z" /><path d="M65 93c-8-9 1-18 4-24-1 10 8 17 1 24Z" />
      <path d="M109 93c-6-8 2-16 3-24 4 7 10 17 2 24Z" /><path d="M136 95c-8-7 6-20 5-27 4 8 10 20 0 27Z" />
    </g>
  </svg>;
}

export function RoyalLampScene() {
  const [lit, setLit] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [litFrame, setLitFrame] = useState(false);
  const film = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const waitForFlame = useRef(0);

  useEffect(() => () => window.clearTimeout(waitForFlame.current), []);

  function revealStill() {
    window.clearTimeout(waitForFlame.current);
    film.current?.pause();
    setLitFrame(true);
    setPlaying(false);
  }

  function light() {
    if (started.current) return;
    started.current = true;
    setLit(true);
    const player = film.current;
    if (!player || !matchMedia(motionQuery).matches) { revealStill(); return; }
    player.src = `${media}/royal-lamp.mp4`;
    waitForFlame.current = window.setTimeout(revealStill, 1450);
    void player.play().catch(revealStill);
  }

  return <section id="va-royal-welcome" className="va-royal-lamp-scene va-royal-scene" data-lit={lit} aria-labelledby="va-royal-lamp-title">
    <div className="va-royal-lamp-image" aria-hidden="true" data-royal-depth />
    <OrnamentalFrame />
    <Garlands />
    <div className="va-royal-lamp-heading">
      <p className="va-royal-kicker">A welcome from our families</p>
      <h2 id="va-royal-lamp-title">An auspicious beginning</h2>
    </div>
    <div className="va-royal-lamp-interaction">
      <div className="va-royal-lamp-plate" aria-hidden="true">
        <div className="va-royal-nilavilakku"><Nilavilakku /></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${media}/royal-lamp.webp`} alt="" loading="lazy" decoding="async" onError={e => { e.currentTarget.hidden = true; }} />
        {litFrame && <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="va-royal-lamp-lit-frame" src={`${media}/royal-lamp-lit.webp`} alt="" decoding="async" onError={e => { e.currentTarget.hidden = true; }} />
        </>}
        <video ref={film} data-playing={playing} muted playsInline preload="none" aria-hidden="true"
          onPlaying={() => { window.clearTimeout(waitForFlame.current); setPlaying(true); }}
          onError={revealStill} />
      </div>
      <button type="button" className="va-royal-lamp-trigger" aria-pressed={lit} aria-disabled={lit || undefined} onClick={light}>
        <span>{lit ? "Lamp lit" : "Light the lamp"}</span>
      </button>
      {lit && <div className="va-royal-lamp-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--spark": i } as CSSProperties} />)}</div>}
    </div>
    <p className="va-royal-lamp-blessing" role="status">{lit ? "May this light welcome everyone we love." : "Begin with the nilavilakku."}</p>
    <FlowerCarpet />
  </section>;
}

export function RoyalFamiliesScene() {
  return <section className="va-royal-family-scene va-royal-paper va-royal-scene" aria-labelledby="va-royal-family-title">
    <TempleMotif className="va-royal-chapter-motif" />
    <p className="va-royal-kicker">A welcome from our families</p>
    <h2 id="va-royal-family-title" data-royal-script>Join us for our wedding</h2>
    <p className="va-royal-family-invite">We invite you to join us in Thrissur as we marry in the presence of the people we love. Your company and blessings would mean so much to both our families.</p>
    <div className="va-royal-family-panel">
      <div className="va-royal-family-mural" aria-hidden="true" data-royal-depth />
      <OrnamentalFrame />
      <div className="va-royal-family-grid">
        <section aria-labelledby="va-royal-groom-title">
          <p className="va-royal-kicker">The groom</p>
          <h3 id="va-royal-groom-title">Vishnu</h3>
          <p>Son of Rajeev and Sreelatha</p>
          <small>Nalukettu House, Thrissur</small>
        </section>
        <section aria-labelledby="va-royal-bride-title">
          <p className="va-royal-kicker">The bride</p>
          <h3 id="va-royal-bride-title">Arya</h3>
          <p>Daughter of Haridas and Devika</p>
          <small>Thamara House, Thrissur</small>
        </section>
      </div>
    </div>
  </section>;
}

export function RoyalDateChest() {
  const [opened, setOpened] = useState(false);
  return <section className="va-royal-date-scene va-royal-scene" aria-labelledby="va-royal-date-title">
    <div className="va-royal-date-silk" data-royal-silk aria-hidden="true" />
    <div className="va-royal-date-heading">
      <TempleMotif className="va-royal-chapter-motif" />
      <h2 id="va-royal-date-title">Save the date</h2>
    </div>
    <div className="va-royal-chest" data-open={opened}>
      <time id="va-royal-date-inside" className="va-royal-date-paper" dateTime="2027-02-14" aria-hidden={!opened}>
        <span>Sunday</span><strong>14</strong><span>February 2027</span>
      </time>
      <div className="va-royal-chest-base" aria-hidden="true"><TempleMotif /><TempleMotif /></div>
      <div className="va-royal-chest-lid" aria-hidden="true" />
      <button type="button" className="va-royal-chest-trigger" aria-controls="va-royal-date-inside" aria-expanded={opened} onClick={() => setOpened(!opened)}>
        <span aria-hidden="true"><Plus size={19} strokeWidth={1.4} /></span>{opened ? "Close the date chest" : "Open the date chest"}
      </button>
    </div>
  </section>;
}

function RoyalAtmosphere({ file, className, enabled }: { file: string; className: string; enabled: boolean }) {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = film.current;
    if (!player || !enabled) return;
    const motion = matchMedia(motionQuery);
    let visible = false;
    function syncPlayback() {
      if (!player) return;
      if (!visible || document.hidden || !motion.matches) { player.pause(); return; }
      if (!player.getAttribute("src")) player.src = `${media}/${file}`;
      void player.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= .12; syncPlayback(); }, { threshold: .12 });
    observer.observe(player);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      player.pause();
    };
  }, [file, enabled]);

  return <video ref={film} className={className} muted playsInline loop preload="none" aria-hidden="true"
    onPlaying={e => { e.currentTarget.dataset.playing = "true"; }}
    onError={e => { delete e.currentTarget.dataset.playing; }} />;
}

export function RoyalCeremonyScene({ opened, muhurtham }: { opened: boolean; muhurtham: string }) {
  return <section className="va-royal-ceremony va-royal-scene" aria-labelledby="va-royal-ceremony-title">
    <div className="va-royal-mandapam" aria-hidden="true">
      <div className="va-royal-mandapam-poster" data-royal-depth />
      <RoyalAtmosphere className="va-royal-scene-film" enabled={opened} file="royal-mandapam.mp4" />
      <div className="va-royal-mandapam-veil" data-royal-silk />
      <OrnamentalFrame />
      <Garlands />
      <FallingFlowers />
    </div>
    <div className="va-royal-ceremony-copy" aria-label="Wedding schedule">
      <h2 id="va-royal-ceremony-title" data-royal-script>Muhurtham</h2>
      <p className="va-royal-kicker">Wedding ceremony</p>
      <p className="va-royal-ceremony-time"><time dateTime={muhurtham}>11:00 AM</time> – <time dateTime="2027-02-14T11:45:00+05:30">11:45 AM</time></p>
      <TempleMotif className="va-royal-chapter-motif" />
      <h3>Reception</h3>
      <p className="va-royal-kicker">Evening celebration</p>
      <p className="va-royal-ceremony-time"><time dateTime="2027-02-14T18:00:00+05:30">6:00 PM</time> onwards</p>
      <a className="va-royal-ritual-link" href="#va-royal-venue">See the venue <ArrowDown size={15} aria-hidden="true" /></a>
    </div>
  </section>;
}

export function RoyalVenueScene() {
  return <section className="va-royal-venue-scene va-royal-scene" id="va-royal-venue" aria-labelledby="va-royal-venue-title">
    <div className="va-royal-venue-poster" data-royal-depth aria-hidden="true" />
    <div className="va-royal-venue-description">
      <OrnamentalFrame />
      <p className="va-royal-kicker">The venue</p>
      <h2 id="va-royal-venue-title">Sree Lakshmi Convention Centre</h2>
      <p>Thrissur, Kerala</p>
      <p>Wedding ceremony and reception</p>
      <a href="https://www.google.com/maps/search/?api=1&query=Thrissur%2C+Kerala" target="_blank" rel="noreferrer" className="va-royal-venue-directions">
        <MapPin size={16} aria-hidden="true" /> View Thrissur on Maps
      </a>
      <small>Fictional venue for this demonstration.</small>
    </div>
  </section>;
}

export function RoyalClosingScene({ opened }: { opened: boolean }) {
  return <footer className="va-royal-finale-scene va-royal-scene">
    <div className="va-royal-finale-poster" aria-hidden="true" data-royal-depth />
    <RoyalAtmosphere className="va-royal-scene-film" enabled={opened} file="royal-finale.mp4" />
    <div className="va-royal-finale-shade" aria-hidden="true" />
    <OrnamentalFrame />
    <FallingFlowers />
    <div className="va-royal-finale-copy">
      <TempleMotif className="va-royal-chapter-motif" />
      <p>With love from both our families,</p>
      <h2 data-royal-script>Vishnu <em>&amp;</em> Arya</h2>
      <p>Thank you for being part of our day.</p>
      <a href="/#creations">Return to Occazn</a>
      <small>Fictional wedding invitation by Occazn.</small>
    </div>
  </footer>;
}
