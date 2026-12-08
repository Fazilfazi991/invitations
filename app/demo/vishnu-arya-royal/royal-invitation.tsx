"use client";

import { ArrowDown, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { type CSSProperties, type FormEvent, useCallback, useEffect, useRef, useState } from "react";

const media = "/invitations/vishnu-arya/royal";
const music = "/invitations/vishnu-arya/kerala-wedding.mp3";
const muhurtham = "2027-02-14T11:00:00+05:30";
const images = [
  { src: "gallery.webp", alt: "Details of a fictional Kerala wedding", caption: "The wedding courtyard", position: "50% 53%", fallback: "hero.webp" },
  { src: "opening.webp", alt: "Traditional emerald doors framed by garlands and illuminated brass lamps", caption: "At the threshold", position: "50% 35%", fallback: "hero.webp" },
  { src: "hero.webp", alt: "A flower-dressed mandapam at the heart of a traditional Kerala courtyard", caption: "Beneath the mandapam", position: "50% 62%", fallback: "opening.webp" },
];

type Entrance = "closed" | "loading" | "film" | "doors" | "dissolving" | "open";

function Pookalam({ className = "" }: { className?: string }) {
  return (
    <div className={`va-royal-pookalam ${className}`} aria-hidden="true">
      <div className="va-royal-pookalam-outer">
        {Array.from({ length: 12 }, (_, index) => (
          <i key={index} style={{ "--petal-index": index } as CSSProperties}><b /></i>
        ))}
      </div>
      <span className="va-royal-pookalam-heart" />
    </div>
  );
}

function Jasmine({ className = "" }: { className?: string }) {
  return (
    <div className={`va-royal-jasmine ${className}`} aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <i key={index} style={{ "--bud-index": index } as CSSProperties} />
      ))}
    </div>
  );
}

function Lamp() {
  return (
    <div className="va-royal-lamp" aria-hidden="true">
      <i className="va-royal-lamp-halo" /><i className="va-royal-lamp-flame" />
      <i className="va-royal-lamp-bowl" /><i className="va-royal-lamp-stem" />
      <i className="va-royal-lamp-foot" />
    </div>
  );
}

function BlessingLamp() {
  const [lit, setLit] = useState(false);

  return (
    <div className="va-royal-blessing" data-lit={lit}>
      <div className="va-royal-blessing-light" aria-hidden="true" />
      <Lamp />
      {lit && <div className="va-royal-blessing-petals" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => <i key={index} style={{ "--petal": index } as CSSProperties} />)}
      </div>}
      <button type="button" aria-disabled={lit} onClick={() => setLit(true)}>
        {lit ? "Lamp lit" : "Light the lamp"}
      </button>
      <p className="va-royal-blessing-message" role="status">
        {lit && "Thank you for sharing your blessing."}
      </p>
    </div>
  );
}

function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.floor((Date.parse(muhurtham) - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: seconds === null ? "–" : Math.floor(seconds / 86400) },
    { label: "Hours", value: seconds === null ? "–" : Math.floor(seconds / 3600) % 24 },
    { label: "Minutes", value: seconds === null ? "–" : Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds === null ? "–" : seconds % 60 },
  ];

  return (
    <div className="va-royal-countdown" role="timer" aria-label="Time until the muhurtham">
      {units.map(({ label, value }) => (
        <div key={label}>
          <strong>{String(value).padStart(typeof value === "number" ? 2 : 1, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Gallery() {
  const [{ shown, direction }, setSlide] = useState({ shown: 0, direction: 0 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = images[shown];
  const cycle = (step: -1 | 1) => setSlide(({ shown: index }) => ({
    shown: (index + step + images.length) % images.length,
    direction: step,
  }));

  return (
    <section className="va-royal-gallery va-royal-paper" aria-labelledby="va-royal-gallery-title">
      <div className="va-royal-gallery-copy">
        <p className="va-royal-kicker">The atmosphere</p>
        <h2 id="va-royal-gallery-title">The wedding courtyard</h2>
        <p>A closer look at the flowers, the doorway and the place where we’ll say our vows.</p>
      </div>
      <figure className="va-royal-gallery-figure" onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        cycle(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        <div className="va-royal-gallery-art"
          onTouchStart={event => {
            const point = event.touches[0];
            touchStart.current = event.touches.length === 1 && point ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            const start = touchStart.current;
            touchStart.current = null;
            const end = event.changedTouches[0];
            if (!start || !end) return;
            const x = end.clientX - start.x;
            const y = end.clientY - start.y;
            if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y) * 1.3) cycle(x < 0 ? 1 : -1);
          }}>
          {/* Native img keeps the full-resolution artwork and intentional crops across gallery states. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.src} src={`${media}/${current.src}`} alt={current.alt} loading="lazy" decoding="async"
            style={{ objectPosition: current.position, "--image-enter": `${direction * 12}px` } as CSSProperties}
            onError={({ currentTarget }) => {
              if (!currentTarget.src.endsWith(current.fallback)) currentTarget.src = `${media}/${current.fallback}`;
            }} />
        </div>
        <figcaption>
          <button type="button" aria-label="Previous wedding image" onClick={() => cycle(-1)}><ChevronLeft size={19} /></button>
          <span aria-live="polite"><small>{String(shown + 1).padStart(2, "0")} / 03</small>{current.caption}</span>
          <button type="button" aria-label="Next wedding image" onClick={() => cycle(1)}><ChevronRight size={19} /></button>
        </figcaption>
      </figure>
    </section>
  );
}

function RsvpSample() {
  const [choice, setChoice] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (choice) setSent(true);
  }

  return (
    <section className="va-royal-rsvp va-royal-paper" aria-labelledby="va-royal-rsvp-title">
      <Pookalam />
      <p className="va-royal-kicker">For our guests</p>
      <h2 id="va-royal-rsvp-title">Will you join us?</h2>
      <p className="va-royal-rsvp-note">Try a response to see how RSVP works. This sample does not send or store any details.</p>
      {sent ? (
        <div className="va-royal-rsvp-result" role="status">
          <p>{choice === "yes" ? "You selected “Joyfully accept.”" : "You selected “Regretfully decline.”"}</p>
          <button type="button" className="va-royal-text-button" onClick={() => setSent(false)}>Change sample response</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend className="sr-only">Attendance</legend>
            <label><input name="attendance" type="radio" value="yes" checked={choice === "yes"} onChange={() => setChoice("yes")} required />Joyfully accept</label>
            <label><input name="attendance" type="radio" value="no" checked={choice === "no"} onChange={() => setChoice("no")} />Regretfully decline</label>
          </fieldset>
          <button className="va-royal-solid-button" type="submit">Confirm sample response <ArrowRight size={17} /></button>
        </form>
      )}
    </section>
  );
}

export function RoyalKeralaInvitation() {
  const [phase, setPhase] = useState<Entrance>("closed");
  const [ready, setReady] = useState(false);
  const [filmVisible, setFilmVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const heroTitle = useRef<HTMLHeadingElement>(null);
  const animationPhase = useRef<Entrance>("closed");
  const timer = useRef<number | undefined>(undefined);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const opened = phase === "open";

  useEffect(() => {
    setReady(true);
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!ready || opened) return;
    const prior = document.documentElement.style.overflowY;
    document.documentElement.style.overflowY = "hidden";
    return () => { document.documentElement.style.overflowY = prior; };
  }, [ready, opened]);

  useEffect(() => {
    if (opened) heroTitle.current?.focus({ preventScroll: true });
  }, [opened]);

  useEffect(() => {
    if (!opened || !root.current) return;
    const stage = root.current;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const motion = gsap.matchMedia();
      const context = gsap.context(() => {
        motion.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.to(".va-royal-hero-art", {
            yPercent: 8, ease: "none",
            scrollTrigger: { trigger: ".va-royal-hero", start: "top top", end: "bottom top", scrub: 0.75 },
          });
          gsap.fromTo(".va-royal-welcome .va-royal-pookalam-outer", { scale: 0.5, rotate: -44 }, {
            scale: 1, rotate: 0, ease: "none",
            scrollTrigger: { trigger: ".va-royal-welcome", start: "top 95%", end: "top 42%", scrub: 0.65 },
          });
          gsap.from(".va-royal-welcome .va-royal-pookalam-outer b", {
            opacity: 0, scale: .35, y: 6, stagger: .045, duration: .42, ease: "power2.out",
            scrollTrigger: { trigger: ".va-royal-welcome", start: "top 84%", once: true },
          });
          gsap.fromTo(".va-royal-ritual .va-royal-jasmine", { y: -28, rotate: -6 }, {
            y: 18, rotate: 4, ease: "none",
            scrollTrigger: { trigger: ".va-royal-ritual", start: "top bottom", end: "bottom top", scrub: 1 },
          });
          gsap.fromTo(".va-royal-ritual-arch", { clipPath: "inset(0 0 100% 0)" }, {
            clipPath: "inset(0 0 0% 0)", ease: "none",
            scrollTrigger: { trigger: ".va-royal-ritual", start: "top 86%", end: "center center", scrub: 0.75 },
          });
          gsap.from(".va-royal-time-line", {
            scaleY: 0, transformOrigin: "top", ease: "none",
            scrollTrigger: { trigger: ".va-royal-events", start: "top 80%", end: "bottom 56%", scrub: 0.5 },
          });
          gsap.fromTo(".va-royal-gallery-art", { clipPath: "inset(12% 0 0 0 round 46% 46% 0 0 / 36% 36% 0 0)" }, {
            clipPath: "inset(0 0 0 0 round 46% 46% 0 0 / 36% 36% 0 0)", ease: "none",
            scrollTrigger: { trigger: ".va-royal-gallery", start: "top 90%", end: "center 60%", scrub: 0.65 },
          });
          gsap.fromTo(".va-royal-venue-image", { y: -18 }, {
            y: 18, ease: "none",
            scrollTrigger: { trigger: ".va-royal-venue", start: "top bottom", end: "bottom top", scrub: 0.8 },
          });
        });
      }, stage);
      revert = () => { motion.revert(); context.revert(); };
    });

    return () => { cancelled = true; revert?.(); };
  }, [opened]);

  const transitionTo = useCallback((next: Entrance) => {
    animationPhase.current = next;
    setPhase(next);
  }, []);

  const complete = useCallback(() => {
    window.clearTimeout(timer.current);
    transitionTo("open");
  }, [transitionTo]);

  const startFallback = useCallback(() => {
    if (!["loading", "film"].includes(animationPhase.current)) return;
    window.clearTimeout(timer.current);
    video.current?.pause();
    setFilmVisible(false);
    transitionTo("doors");
    timer.current = window.setTimeout(complete, 1600);
  }, [complete, transitionTo]);

  const finishFilm = useCallback(() => {
    if (animationPhase.current !== "film") return;
    window.clearTimeout(timer.current);
    transitionTo("dissolving");
    timer.current = window.setTimeout(complete, 520);
  }, [complete, transitionTo]);

  const playMusic = useCallback(() => {
    if (!audio.current) return;
    audio.current.volume = 0.55;
    void audio.current.play().catch(() => setPlaying(false));
  }, []);

  function openDoors() {
    if (animationPhase.current !== "closed") return;
    playMusic();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      complete();
      return;
    }
    transitionTo("loading");
    timer.current = window.setTimeout(startFallback, 3500);
    void video.current?.play().catch(startFallback);
  }

  function skipEntrance() {
    video.current?.pause();
    complete();
  }

  function enableFilm() {
    if (animationPhase.current !== "loading") return;
    window.clearTimeout(timer.current);
    setFilmVisible(true);
    transitionTo("film");
    const duration = video.current?.duration;
    timer.current = window.setTimeout(finishFilm, Number.isFinite(duration) ? (duration as number) * 1000 + 1400 : 12000);
  }

  return (
    <div className="va-royal" ref={root} data-ready={ready} data-open={opened}>
      <audio ref={audio} src={music} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      <noscript><style>{".va-royal-entrance{display:none}"}</style></noscript>
      {!opened && (
        <section className="va-royal-entrance" data-phase={phase} aria-label="Wedding invitation entrance">
          <div className="va-royal-entrance-bed" aria-hidden="true" />
          <div className="va-royal-doors" aria-hidden="true">
            <div className="va-royal-door va-royal-door-left" /><div className="va-royal-door va-royal-door-right" />
          </div>
          <video
            ref={video} className="va-royal-film" data-visible={filmVisible} src={`${media}/opening.mp4`}
            preload="none" muted playsInline disablePictureInPicture aria-hidden="true"
            onPlaying={enableFilm} onEnded={finishFilm} onError={startFallback}
          />
          <div className="va-royal-cover-copy" aria-hidden={phase !== "closed" && phase !== "loading"}>
            <p className="va-royal-kicker">A Kerala wedding invitation</p>
            <p className="va-royal-cover-names">Vishnu <em>&amp;</em> Arya</p>
          </div>
          <button className="va-royal-open-button" type="button" onClick={openDoors}
            disabled={!ready || phase !== "closed"} hidden={phase !== "closed" && phase !== "loading"}
            aria-label="Open invitation" aria-busy={phase === "loading"}>
            <span aria-hidden="true">V<em>&amp;</em>A</span>{phase === "loading" ? "Opening…" : "Open invitation"}
          </button>
          <button type="button" className="va-royal-skip" onClick={skipEntrance}>Skip opening</button>
        </section>
      )}

      <main inert={ready && !opened}>
        <section className="va-royal-hero" aria-labelledby="va-royal-title">
          <div className="va-royal-hero-art" aria-hidden="true" />
          <div className="va-royal-hero-frame" aria-hidden="true" />
          <div className="va-royal-hero-petals" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => <i key={index} style={{ "--fall-index": index } as CSSProperties} />)}
          </div>
          <div className="va-royal-hero-copy">
            <p className="va-royal-kicker">Together with our families</p>
            <h1 id="va-royal-title" ref={heroTitle} tabIndex={-1}>Vishnu <em>&amp;</em> Arya</h1>
            <p className="va-royal-hero-date"><time dateTime="2027-02-14">Sunday, 14 February 2027</time></p>
            <Countdown />
          </div>
          <a className="va-royal-continue" href="#va-royal-welcome">Discover the celebration <ArrowDown size={15} aria-hidden="true" /></a>
        </section>

        <section className="va-royal-welcome va-royal-paper" id="va-royal-welcome" aria-labelledby="va-royal-welcome-title">
          <Pookalam />
          <p className="va-royal-kicker">A welcome from our families</p>
          <h2 id="va-royal-welcome-title">Join us for our wedding</h2>
          <p className="va-royal-welcome-copy">We invite you to join us in Thrissur as we marry in the presence of the people we love. Your company and blessings would mean so much to both our families.</p>
          <div className="va-royal-families">
            <section aria-labelledby="va-royal-groom-title">
              <span className="va-royal-kicker">The groom</span>
              <h3 id="va-royal-groom-title">Vishnu</h3>
              <p>Son of Rajeev and Sreelatha</p>
              <small>Nalukettu House, Thrissur</small>
            </section>
            <section aria-labelledby="va-royal-bride-title">
              <span className="va-royal-kicker">The bride</span>
              <h3 id="va-royal-bride-title">Arya</h3>
              <p>Daughter of Haridas and Devika</p>
              <small>Thamara House, Thrissur</small>
            </section>
          </div>
        </section>

        <section className="va-royal-ritual" aria-labelledby="va-royal-ritual-title">
          <div className="va-royal-ritual-arch" aria-hidden="true" />
          <Jasmine className="va-royal-jasmine-left" /><Jasmine className="va-royal-jasmine-right" />
          <p className="va-royal-kicker" id="va-royal-ritual-title">The wedding day</p>
          <div className="va-royal-ritual-date" aria-label="14 February 2027">
            <strong>14</strong><span>February <i /> 2027</span>
          </div>
          <div className="va-royal-events">
            <div className="va-royal-time-line" aria-hidden="true" />
            <div>
              <h2>Muhurtham</h2>
              <p><time dateTime={muhurtham}>11:00 AM</time> – <time dateTime="2027-02-14T11:45:00+05:30">11:45 AM</time></p>
              <span>Wedding ceremony</span>
            </div>
            <div>
              <h2>Reception</h2>
              <p><time dateTime="2027-02-14T18:00:00+05:30">6:00 PM</time> onwards</p>
              <span>Evening celebration</span>
            </div>
          </div>
          <a className="va-royal-ritual-link" href="#va-royal-venue">See the venue <ArrowDown size={15} aria-hidden="true" /></a>
        </section>

        <Gallery />

        <section className="va-royal-venue va-royal-paper" id="va-royal-venue" aria-labelledby="va-royal-venue-title">
          <div className="va-royal-venue-image" aria-hidden="true" />
          <div className="va-royal-venue-copy">
            <p className="va-royal-kicker">The venue</p>
            <h2 id="va-royal-venue-title">Sree Lakshmi Convention Centre</h2>
            <p>Thrissur, Kerala</p>
            <p className="va-royal-venue-events">Wedding ceremony and reception</p>
            <small>Fictional venue for this demonstration.</small>
          </div>
        </section>

        <RsvpSample />

        <footer className="va-royal-closing">
          <BlessingLamp />
          <h2>Thank you for being part of our day</h2>
          <p>With love from both our families,</p>
          <span>Vishnu <em>&amp;</em> Arya</span>
          <a href="/#creations"><ArrowLeft size={15} aria-hidden="true" /> Return to Occazn</a>
          <small>Fictional wedding invitation by Occazn.</small>
        </footer>
      </main>

      {opened && (
        <button className="va-royal-music" type="button" aria-pressed={playing}
          aria-label={playing ? "Pause wedding music" : "Play wedding music"}
          onClick={() => { if (playing) audio.current?.pause(); else playMusic(); }}>
          {playing ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
