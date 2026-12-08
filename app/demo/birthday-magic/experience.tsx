"use client";

import { ArrowDown, CakeSlice, CalendarDays, Gift, MapPin, Mic, Music2, Sparkles, VolumeX, Wind } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AtmosphereFilm } from "../atmosphere-film";
import { GlitterSurface, useLocalBlow } from "../magic-interaction";
import { Bow, Butterfly, Sprinkles } from "./illustrations";
import styles from "./birthday.module.css";

const media = "/invitations/birthday-magic";
const partyDate = "2027-02-20T16:00:00+05:30";
const balloonColors = ["rose", "lilac", "apricot", "pearl", "orchid"];

type OpeningPhase = "closed" | "loading" | "playing" | "fallback" | "open";
type Cue = "gift" | "pop" | "candle";

const cueFiles: Record<Cue, string> = { gift: "magic.mp3", pop: "pop.mp3", candle: "candles.mp3" };

const micMessage = {
  idle: "",
  requesting: "Allow microphone access to blow.",
  listening: "Listening now. Give it a little blow.",
  denied: "Microphone access is off. You can still tap.",
  unavailable: "Microphone access is unavailable. You can still tap.",
};

function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    function update() {
      setRemaining(Math.max(0, new Date(partyDate).getTime() - Date.now()));
    }

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = Math.floor((remaining ?? 0) / 1000);
  const units = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Minutes", Math.floor(seconds / 60) % 60],
    ["Seconds", seconds % 60],
  ] as const;

  return (
    <dl className={styles.countdown} aria-label="Countdown to Kiara’s birthday" aria-live="off" role="timer">
      {units.map(([unit, value]) => (
        <div key={unit}>
          <dt>{unit}</dt>
          <dd>{remaining === null ? "—" : String(value).padStart(2, "0")}</dd>
        </div>
      ))}
    </dl>
  );
}

function BalloonGarden({ sound }: { sound: (cue: Cue) => void }) {
  const [popped, setPopped] = useState<number[]>([]);
  const completed = popped.length === balloonColors.length;

  return (
    <section className={styles.garden} id="balloons" aria-labelledby="balloons-title">
      <div className={styles.gardenSky} aria-hidden="true" data-birthday-drift>
        <Butterfly className={styles.gardenButterfly} />
        <Butterfly className={styles.gardenButterfly} />
        <span className={styles.gardenStar}>✧</span>
        <span className={styles.gardenStar}>✦</span>
      </div>
      <div className={styles.storyCopy}>
        <p className={styles.eyebrow}>A little party trick</p>
        <h2 id="balloons-title">A sky full of surprises.</h2>
        <p>Pop the balloons and see what’s waiting inside.</p>
      </div>
      <div className={styles.balloons}>
        {balloonColors.map((color, index) => (
          <button
            type="button"
            key={color}
            data-color={color}
            data-popped={popped.includes(index)}
            aria-label={`${popped.includes(index) ? "Popped" : "Pop"} ${color} balloon`}
            aria-disabled={popped.includes(index)}
            onClick={() => {
              if (popped.includes(index)) return;
              sound("pop");
              setPopped(current => current.includes(index) ? current : [...current, index]);
            }}
          >
            <i className={styles.balloon} aria-hidden="true" />
            {popped.includes(index) && <span className={styles.balloonSpark} aria-hidden="true">✧</span>}
          </button>
        ))}
      </div>
      <p className={styles.balloonResult} role="status">
        {completed ? "Surprise! It’s almost time for cake." : `${popped.length} of ${balloonColors.length} balloons popped`}
      </p>
    </section>
  );
}

function BirthdayCake({ sound }: { sound: (cue: Cue) => void }) {
  const [candles, setCandles] = useState(5);
  const remaining = useRef(5);
  const cake = useRef<HTMLElement>(null);
  const extinguish = useCallback((count: number) => {
    if (!remaining.current) return;
    remaining.current = Math.max(remaining.current - count, 0);
    sound(remaining.current ? "pop" : "candle");
    setCandles(remaining.current);
  }, [sound]);
  const mic = useLocalBlow(strength => extinguish(strength > .75 ? 2 : 1));

  useEffect(() => {
    if (candles === 0) mic.stop();
  }, [candles, mic.stop]);

  useEffect(() => {
    if (mic.status !== "listening" || !cake.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) mic.stop();
    });
    observer.observe(cake.current);
    return () => observer.disconnect();
  }, [mic.status, mic.stop]);

  return (
    <section ref={cake} className={styles.cakeChapter} id="candles" aria-labelledby="candles-title" data-wish-made={candles === 0}>
      <div className={styles.cakeAura} aria-hidden="true" data-birthday-drift />
      <div className={styles.storyCopy}>
        <p className={styles.eyebrow}>The birthday wish</p>
        <h2 id="candles-title">Five little candles.</h2>
        <p>Think of something wonderful. Then blow out the candles.</p>
      </div>
      <div className={styles.cakeStage}>
        <div className={styles.cake} aria-hidden="true">
          {/* The original cake illustration leaves the top clear for interactive flames. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.cakeArtwork} src={`${media}/cake.webp`} alt="" width={720} height={960} loading="lazy" />
          <div className={styles.candles}>
            {balloonColors.map((shade, index) => (
              <i key={shade} data-lit={index < candles} data-color={shade}><b /><span /></i>
            ))}
          </div>
        </div>
        {candles === 0 && <Sprinkles />}
      </div>
      <div className={styles.cakeActions}>
        <button type="button" className={styles.primary} disabled={candles === 0} onClick={() => extinguish(5)}>
          <Wind size={17} aria-hidden /> Blow out the candles
        </button>
        {candles > 0 && (
          <button
            type="button"
            className={styles.secondary}
            disabled={mic.status === "requesting" || mic.status === "unavailable"}
            onClick={() => { if (mic.status === "listening") mic.stop(); else void mic.start(); }}
          >
            <Mic size={17} aria-hidden /> {mic.status === "listening" ? "Stop listening" : "Enable microphone for candles"}
          </button>
        )}
      </div>
      <p aria-live="polite" role="status" className={styles.cakeStatus}>
        {candles === 0 ? "Wish made! Happy birthday, Kiara." : micMessage[mic.status] || `${candles} candles lit`}
      </p>
    </section>
  );
}

function PartyDetails() {
  const [reply, setReply] = useState<"yes" | "no" | null>(null);

  return (
    <section className={styles.detailsChapter} id="party" aria-labelledby="party-title">
      <div className={styles.storyCopy}>
        <p className={styles.eyebrow}>You’re invited</p>
        <h2 id="party-title">Meet us in the garden.</h2>
        <p>Join us for an afternoon of games, cake and birthday wishes.</p>
      </div>
      <div className={styles.partySlip}>
        <Bow />
        <div>
          <CalendarDays size={22} aria-hidden />
          <p><strong><time dateTime={partyDate}>Saturday, 20 February 2027</time></strong><br />4:00–6:30 PM IST</p>
        </div>
        <div>
          <MapPin size={22} aria-hidden />
          <p><strong>Butterfly Garden Pavilion</strong><br />5 Storybook Lane, Kochi<br /><small>Fictional demo venue</small></p>
        </div>
        <Countdown />
      </div>
      <div className={styles.rsvp} aria-labelledby="rsvp-title">
        <p className={styles.eyebrow}>Demo RSVP</p>
        <h3 id="rsvp-title">Can you come?</h3>
        <div className={styles.rsvpChoices}>
          <button className={styles.primary} type="button" aria-pressed={reply === "yes"} onClick={() => setReply("yes")}>I’ll be there</button>
          <button className={styles.secondary} type="button" aria-pressed={reply === "no"} onClick={() => setReply("no")}>I can’t make it</button>
        </div>
        <p className={styles.rsvpStatus} role="status">
          {reply === "yes" ? "Demo response saved. See you at the party!" : reply === "no" ? "Demo response saved. We’ll miss you!" : "This is a sample invitation. Your response stays on this page."}
        </p>
      </div>
    </section>
  );
}

export function BirthdayExperience() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLAudioElement>(null);
  const cuePlayer = useRef<HTMLAudioElement>(null);
  const openingTimeout = useRef<number | undefined>(undefined);
  const phaseRef = useRef<OpeningPhase>("closed");
  const progressRef = useRef(0);
  const [phase, setPhase] = useState<OpeningPhase>("closed");
  const [progress, setProgress] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [muted, setMuted] = useState(false);

  function enterPhase(next: OpeningPhase) {
    phaseRef.current = next;
    setPhase(next);
  }

  const sound = useCallback((cue: Cue) => {
    const player = cuePlayer.current;
    if (muted || !player) return;
    player.src = `${media}/${cueFiles[cue]}`;
    player.volume = .24;
    void player.play().catch(() => undefined);
  }, [muted]);

  function startSound() {
    if (muted) return;
    if (track.current?.paused) {
      track.current.volume = .38;
      void track.current.play().catch(() => undefined);
    }
  }

  const mic = useLocalBlow(strength => advance(.31 * strength));

  function finishOpening() {
    if (phaseRef.current === "open") return;
    window.clearTimeout(openingTimeout.current);
    mic.stop();
    enterPhase("open");
  }

  function useFallback() {
    if (phaseRef.current === "open" || phaseRef.current === "fallback") return;
    window.clearTimeout(openingTimeout.current);
    film.current?.pause();
    enterPhase("fallback");
    openingTimeout.current = window.setTimeout(finishOpening, 1400);
  }

  function reveal() {
    if (phaseRef.current !== "closed") return;
    mic.stop();
    sound("gift");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishOpening();
      return;
    }

    enterPhase("loading");
    const clip = film.current;
    if (!clip) {
      useFallback();
      return;
    }
    openingTimeout.current = window.setTimeout(useFallback, 3200);
    clip.src = `${media}/opening.mp4`;
    void clip.play().catch(useFallback);
  }

  function advance(delta: number) {
    if (phaseRef.current !== "closed") return;
    const next = Math.min(1, progressRef.current + delta);
    progressRef.current = next;
    setProgress(next);
    if (next >= 1) reveal();
  }

  const open = phase === "open";

  useEffect(() => {
    if (!open) {
      const prior = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prior; };
    }
    heading.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    setHydrated(true);
    return () => window.clearTimeout(openingTimeout.current);
  }, []);

  useEffect(() => {
    if (!open || !root.current) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const motion = gsap.matchMedia(root.current);
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        root.current?.querySelectorAll<HTMLElement>("[data-birthday-drift]").forEach(layer => {
          gsap.fromTo(layer, { y: -28 }, {
            y: 35, ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: .7 },
          });
        });
        root.current?.querySelectorAll<HTMLElement>("[data-birthday-thread]").forEach(thread => {
          gsap.fromTo(thread, { scaleY: .12 }, {
            scaleY: 1, transformOrigin: "top", ease: "none",
            scrollTrigger: { trigger: thread.parentElement, start: "top 80%", end: "bottom 40%", scrub: .6 },
          });
        });
      });
      cleanup = () => motion.revert();
    }).catch(() => undefined);

    return () => { disposed = true; cleanup?.(); };
  }, [open]);

  return (
    <div ref={root} className={styles.invite} data-birthday-magic data-open={open}>
      <audio ref={track} src={`${media}/soundtrack.mp3`} loop preload="none" aria-hidden="true" />
      <audio ref={cuePlayer} preload="none" aria-hidden="true" />
      {!open && (
        <section className={styles.gate} aria-label="Birthday invitation opening" data-phase={phase}>
          <div className={styles.gateArt}>
            <div className={styles.giftArt} />
            <video
              ref={film}
              className={styles.film}
              aria-hidden="true"
              muted
              playsInline
              preload="none"
              disablePictureInPicture
              onPlaying={event => {
                if (phaseRef.current !== "loading") return;
                window.clearTimeout(openingTimeout.current);
                const playing = event.currentTarget;
                enterPhase("playing");
                const length = Number.isFinite(playing.duration) ? playing.duration : 10;
                openingTimeout.current = window.setTimeout(finishOpening, length * 1000 + 1200);
              }}
              onEnded={finishOpening}
              onError={useFallback}
            />
            {phase === "fallback" && <div className={styles.fallbackArt} aria-hidden="true"><Bow /><Butterfly /><Butterfly /></div>}
          </div>
          <div className={styles.glitter} onPointerDown={startSound} aria-hidden="true">
            <GlitterSurface variant="birthday" progress={progress} active={phase === "closed"} onSweep={advance} />
          </div>
          {phase === "closed" ? (
            <div className={styles.openingCopy}>
              <Gift size={23} aria-hidden />
              <p>Blow a little magic...</p>
              <div className={styles.openingControls}>
                <button type="button" className={styles.primary} onClick={() => { startSound(); advance(1); }}>Tap to unwrap <Sparkles size={16} aria-hidden /></button>
                <button className={styles.openingMic} type="button" disabled={mic.status === "requesting" || mic.status === "unavailable"} onClick={() => {
                  if (mic.status === "listening") mic.stop();
                  else { startSound(); void mic.start(); }
                }}>
                  <Mic size={17} aria-hidden /> {mic.status === "listening" ? "Stop listening" : "Enable microphone"}
                </button>
              </div>
              <small>Blow, swipe or tap to unwrap.</small>
              <span className={styles.openingStatus} role="status">{micMessage[mic.status]}</span>
            </div>
          ) : (
            <button type="button" className={styles.skipFilm} onClick={finishOpening}>Skip animation</button>
          )}
        </section>
      )}
      <noscript><style>{`.${styles.gate}{display:none!important}.${styles.soundToggle}{display:none!important}`}</style></noscript>

      <main inert={hydrated && !open}>
        <section className={styles.hero} aria-labelledby="birthday-name">
          <div className={styles.heroVisual} />
          <div className={styles.heroTitle}>
            <p className={styles.eyebrow}>A birthday invitation</p>
            <h1 ref={heading} id="birthday-name" tabIndex={-1}>Kiara</h1>
            <p className={styles.turningFive}>Turning Five</p>
            <a href="#balloons" aria-label="Explore the birthday invitation"><ArrowDown size={19} aria-hidden /></a>
          </div>
        </section>

        <BalloonGarden sound={sound} />
        <BirthdayCake sound={sound} />
        <PartyDetails />
        <footer className={styles.closing} aria-labelledby="birthday-farewell">
          <AtmosphereFilm invitation="birthday-magic" />
          <span className={styles.thread} aria-hidden="true" data-birthday-thread />
          <Butterfly className={styles.closingButterfly} />
          <p className={styles.eyebrow}>With love, Kiara</p>
          <h2 id="birthday-farewell">See you for cake.</h2>
          <p>Save a little room for frosting and a lot of birthday magic.</p>
          <a className={`${styles.secondary} ${styles.share}`} href={`https://wa.me/?text=${encodeURIComponent("Kiara is turning five! Open her birthday invitation: https://occazn.com/demo/birthday-magic")}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        </footer>
      </main>

      {open && (
        <button type="button" className={styles.soundToggle} aria-label={muted ? "Play music" : "Mute music"} onClick={() => {
          if (muted) {
            if (track.current) {
              track.current.volume = .38;
              void track.current.play().catch(() => undefined);
            }
          } else {
            track.current?.pause();
            cuePlayer.current?.pause();
          }
          setMuted(!muted);
        }}>
          {muted ? <VolumeX size={19} aria-hidden /> : <Music2 size={19} aria-hidden />}
        </button>
      )}
    </div>
  );
}
