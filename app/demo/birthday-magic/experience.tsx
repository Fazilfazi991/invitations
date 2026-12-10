"use client";

import { ArrowDown, CalendarDays, MapPin, Mic, Music2, VolumeX, Wind } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AtmosphereFilm } from "../atmosphere-film";
import { GlitterSurface, useLocalBlow } from "../magic-interaction";
import { BookFlourish, Bow, Butterfly, GardenRibbon, ReleaseRibbon, Sprinkles } from "./illustrations";
import { useBirthdayMotion } from "./motion";
import { WishDust } from "./wish-dust";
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
    <section className={styles.garden} id="balloons" aria-labelledby="balloons-title" data-birthday-garden>
      <GardenRibbon />
      <div className={styles.gardenSky} aria-hidden="true" data-birthday-flutter>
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
            data-birthday-balloon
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
            {popped.includes(index) && (
              <span className={styles.balloonSpark} aria-hidden="true">
                <i>✦</i><i>✧</i><i>✧</i><i>✦</i>
              </span>
            )}
          </button>
        ))}
      </div>
      <p className={styles.balloonResult} role="status">
        {completed ? "Surprise! It’s almost time for cake." : `${popped.length} of ${balloonColors.length} balloons popped`}
      </p>
    </section>
  );
}

function BirthdayCake({ sound, setQuiet }: { sound: (cue: Cue) => void; setQuiet: (quiet: boolean) => void }) {
  const [flames, setFlames] = useState<boolean[]>(() => balloonColors.map(() => true));
  const lit = useRef(flames);
  const celebrated = useRef(false);
  const cake = useRef<HTMLElement>(null);
  const extinguish = useCallback((target: number | "all") => {
    if (target !== "all" && !lit.current[target]) return;
    const next = lit.current.map((flame, index) => (target === "all" || index === target) ? false : flame);
    lit.current = next;
    setFlames(next);
    if (next.some(Boolean)) sound("pop");
  }, [sound]);
  const mic = useLocalBlow(() => extinguish(lit.current.findIndex(Boolean)));
  const candles = flames.filter(Boolean).length;

  useEffect(() => {
    if (candles === 0 && !celebrated.current) {
      celebrated.current = true;
      mic.stop();
      setQuiet(false);
      sound("candle");
    }
  }, [candles, mic.stop, setQuiet, sound]);

  useEffect(() => {
    if (mic.status !== "requesting" && mic.status !== "listening") setQuiet(false);
  }, [mic.status, setQuiet]);

  useEffect(() => {
    if (mic.status !== "listening" || !cake.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) mic.stop();
    });
    observer.observe(cake.current);
    return () => observer.disconnect();
  }, [mic.status, mic.stop]);

  return (
    <section ref={cake} className={styles.cakeChapter} id="candles" aria-labelledby="candles-title" data-birthday-cake data-wish-made={candles === 0}>
      <div className={styles.cakeAura} aria-hidden="true" data-birthday-cake-light />
      <div className={styles.storyCopy}>
        <p className={styles.eyebrow}>The birthday wish</p>
        <h2 id="candles-title">Five little candles.</h2>
        <p>Make a wish, then blow or tap the little flames.</p>
      </div>
      <div className={styles.cakeStage}>
        <div className={styles.cake} data-birthday-cake-art>
          {/* The original cake illustration leaves the top clear for interactive flames. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.cakeArtwork} src={`${media}/cake.webp`} alt="" width={720} height={960} loading="lazy" />
          <div className={styles.candles}>
            {balloonColors.map((shade, index) => (
              <button key={shade} type="button" data-lit={flames[index]} data-color={shade} aria-label={`Extinguish candle ${index + 1}`} aria-disabled={!flames[index]} onClick={() => extinguish(index)}>
                <i aria-hidden="true"><b /><span /></i>
              </button>
            ))}
          </div>
        </div>
        {candles === 0 && <Sprinkles />}
      </div>
      <div className={styles.cakeActions}>
        {candles > 0 ? (
          <button
            type="button"
            className={styles.wishControl}
            disabled={mic.status === "requesting" || mic.status === "unavailable"}
            aria-pressed={mic.status === "listening"}
            onClick={() => {
              if (mic.status === "listening") {
                mic.stop();
              } else {
                setQuiet(true);
                void mic.start();
              }
            }}
          >
            <Mic size={16} aria-hidden />
            {mic.status === "listening" ? "Stop listening" : "Blow out the candles"}
          </button>
        ) : <span className={styles.wishMade} aria-hidden="true">✦</span>}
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
    <section className={styles.detailsChapter} id="party" aria-labelledby="party-title" data-birthday-book>
      <div className={styles.detailsGarden} aria-hidden="true" data-birthday-garden-art />
      <div className={styles.storyCopy}>
        <p className={styles.eyebrow}>You’re invited</p>
        <h2 id="party-title">Meet us in the garden.</h2>
        <p>Join us for an afternoon of games, cake and birthday wishes.</p>
      </div>
      <div className={styles.partySlip} data-birthday-book-leaf>
        <BookFlourish />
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
  const candleListening = useRef(false);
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
    if (muted || candleListening.current || !player) return;
    player.src = `${media}/${cueFiles[cue]}`;
    player.volume = .24;
    void player.play().catch(() => undefined);
  }, [muted]);

  const setCandleQuiet = useCallback((quiet: boolean) => {
    if (candleListening.current === quiet) return;
    candleListening.current = quiet;
    if (quiet) {
      track.current?.pause();
      cuePlayer.current?.pause();
    } else if (!muted) {
      void track.current?.play().catch(() => undefined);
    }
  }, [muted]);

  function startSound() {
    if (muted) return;
    if (track.current?.paused) {
      track.current.volume = .38;
      void track.current.play().catch(() => undefined);
    }
  }

  const mic = useLocalBlow(reveal);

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
    startSound();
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
    openingTimeout.current = window.setTimeout(useFallback, 4500);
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

  useBirthdayMotion(root, open);

  return (
    <div ref={root} className={styles.invite} data-birthday-magic data-open={open}>
      <audio ref={track} src={`${media}/happy-birthday.mp3`} loop preload="auto" aria-hidden="true" />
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
            {phase === "playing" && <ReleaseRibbon />}
            {phase === "fallback" && <div className={styles.fallbackArt} aria-hidden="true"><Bow /><Butterfly /><Butterfly /></div>}
          </div>
          {phase === "closed" ? (
            <>
              <GlitterSurface variant="birthday" progress={progress} active={hydrated} onSweep={advance} onTap={reveal}
                button={{ label: "Tap to unwrap", className: styles.giftButton, hint: <span className={styles.giftHint}>Tap the gift</span> }} />
              <p className={styles.openingCopy}>Make a little wish...</p>
              <div className={styles.openingTools}>
                <button type="button" className={styles.openingMic}
                  aria-label={mic.status === "listening" ? "Stop listening" : "Enable microphone"}
                  aria-pressed={mic.status === "listening"}
                  disabled={!hydrated || mic.status === "requesting" || mic.status === "unavailable"} onClick={() => {
                    if (mic.status === "listening") mic.stop();
                    else void mic.start();
                  }}>
                  <Mic size={17} strokeWidth={1.55} aria-hidden="true" />
                </button>
                <span className={styles.openingStatus} role="status">{micMessage[mic.status]}</span>
              </div>
            </>
          ) : (
            <button type="button" className={styles.skipFilm} onClick={finishOpening}>Skip animation</button>
          )}
        </section>
      )}
      <noscript><style>{`.${styles.gate}{display:none!important}.${styles.soundToggle}{display:none!important}`}</style></noscript>

      <main inert={hydrated && !open}>
        {open && <WishDust />}
        <section className={styles.hero} aria-labelledby="birthday-name">
          <div className={styles.heroVisual} />
          {open && <div className={styles.giftFlutter} aria-hidden="true"><Butterfly /><Butterfly /><Butterfly /></div>}
          <div className={styles.heroTitle}>
            <p className={styles.eyebrow}>A birthday invitation</p>
            <h1 ref={heading} id="birthday-name" tabIndex={-1}>Kiara</h1>
            <p className={styles.turningFive}>Turning Five</p>
            <a href="#balloons" aria-label="Explore the birthday invitation"><ArrowDown size={19} aria-hidden /></a>
          </div>
        </section>

        <BalloonGarden sound={sound} />
        <BirthdayCake sound={sound} setQuiet={setCandleQuiet} />
        <PartyDetails />
        <footer className={styles.closing} aria-labelledby="birthday-farewell" data-birthday-finale>
          <AtmosphereFilm invitation="birthday-magic" />
          <div className={styles.finaleWings} data-birthday-finale-wings><Butterfly className={styles.closingButterfly} /></div>
          <p className={styles.eyebrow}>With love, Kiara</p>
          <h2 id="birthday-farewell">See you for cake.</h2>
          <p>Save a little room for frosting and a lot of birthday magic.</p>
          <a className={`${styles.secondary} ${styles.share}`} href={`https://wa.me/?text=${encodeURIComponent("Kiara is turning five! Open her birthday invitation: https://occazn.com/demo/birthday-magic")}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        </footer>
      </main>

      {open && (
        <button type="button" className={styles.soundToggle} aria-label={muted ? "Play music" : "Mute music"} onClick={() => {
          if (muted) {
            if (track.current && !candleListening.current) {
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
