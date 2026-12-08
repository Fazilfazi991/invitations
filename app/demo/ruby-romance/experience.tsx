"use client";

import { Mic, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { GlitterSurface, useLocalBlow } from "../magic-interaction";
import styles from "./ruby.module.css";

const assets = "/invitations/ruby-romance";
const motionQuery = "(prefers-reduced-motion: no-preference)";
const weddingTime = Date.parse("2027-02-21T10:30:00+05:30");
type Phase = "cover" | "loading" | "film" | "curtain" | "dissolve" | "entered";
type Effect = "glitter" | "curtain" | "paper";

function accent(context: AudioContext | null, effect: Effect) {
  if (!context || context.state !== "running") return;
  const start = context.currentTime;
  if (effect === "glitter") {
    for (const [index, frequency] of [988, 1319, 1760].entries()) {
      const at = start + index * 0.028;
      const tone = context.createOscillator();
      const level = context.createGain();
      tone.type = "sine";
      tone.frequency.value = frequency;
      level.gain.setValueAtTime(0.0001, at);
      level.gain.exponentialRampToValueAtTime(0.025 / (index + 1), at + 0.025);
      level.gain.exponentialRampToValueAtTime(0.0001, at + 0.32);
      tone.connect(level).connect(context.destination);
      tone.start(at);
      tone.stop(at + 0.33);
    }
    return;
  }
  const duration = effect === "curtain" ? 0.53 : 0.21;
  const sample = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const wave = sample.getChannelData(0);
  for (let index = 0; index < wave.length; index++) wave[index] = (Math.random() * 2 - 1) * 0.58;
  const sound = context.createBufferSource();
  sound.buffer = sample;
  const filter = context.createBiquadFilter();
  filter.type = effect === "curtain" ? "lowpass" : "bandpass";
  filter.frequency.value = effect === "curtain" ? 540 : 1920;
  const level = context.createGain();
  level.gain.setValueAtTime(0.0001, start);
  level.gain.exponentialRampToValueAtTime(effect === "curtain" ? 0.12 : 0.09, start + 0.04);
  level.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  sound.connect(filter).connect(level).connect(context.destination);
  sound.start();
}

export function RubyExperience({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const effects = useRef<AudioContext | null>(null);
  const phaseRef = useRef<Phase>("cover");
  const progressRef = useRef(0);
  const timer = useRef<number>(0);
  const volumeFrame = useRef(0);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<Phase>("cover");
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [soundReady, setSoundReady] = useState(false);
  const opened = phase === "entered";
  const { status, start, stop } = useLocalBlow(strength => advance(.24 * strength));

  function change(next: Phase) {
    window.clearTimeout(timer.current);
    phaseRef.current = next;
    setPhase(next);
  }

  function unlock() {
    video.current?.pause();
    change("entered");
  }

  function fallback() {
    if (phaseRef.current !== "loading" && phaseRef.current !== "film") return;
    video.current?.pause();
    change("curtain");
    timer.current = window.setTimeout(unlock, 1280);
  }

  function finishFilm() {
    if (phaseRef.current !== "film") return;
    change("dissolve");
    timer.current = window.setTimeout(unlock, 340);
  }

  function prepareSound() {
    if (typeof AudioContext === "undefined") return;
    try {
      effects.current ??= new AudioContext();
      void effects.current.resume().catch(() => {});
    } catch {
      // The invitation remains usable without synthesized accents.
    }
  }

  function beginMusic(build: boolean) {
    const track = audio.current;
    if (!track) return;
    window.cancelAnimationFrame(volumeFrame.current);
    track.volume = build ? 0.08 : 0.56;
    void track.play().then(() => {
      if (!build) return;
      const start = performance.now();
      function swell(now: number) {
        if (!track || track.paused) return;
        const portion = Math.min(1, (now - start) / 2200);
        track.volume = 0.08 + portion * 0.48;
        if (portion < 1) volumeFrame.current = window.requestAnimationFrame(swell);
      }
      volumeFrame.current = window.requestAnimationFrame(swell);
    }).catch(() => setPlaying(false));
  }

  function enter(animate: boolean) {
    if (phaseRef.current === "entered") return;
    if (phaseRef.current !== "cover") {
      if (!animate) unlock();
      return;
    }
    stop();
    progressRef.current = 1;
    setProgress(1);
    setSoundReady(true);
    beginMusic(animate);
    if (!animate || !window.matchMedia(motionQuery).matches) {
      unlock();
      return;
    }
    accent(effects.current, "glitter");
    accent(effects.current, "curtain");
    const player = video.current;
    change("loading");
    if (!player || player.error || !player.canPlayType("video/mp4")) {
      fallback();
      return;
    }
    timer.current = window.setTimeout(fallback, 2100);
    void player.play().catch(fallback);
  }

  function advance(amount: number) {
    if (phaseRef.current !== "cover") return;
    progressRef.current = Math.min(1, progressRef.current + amount);
    setProgress(progressRef.current);
    if (progressRef.current >= 1) enter(true);
  }

  function playFilm() {
    if (phaseRef.current !== "loading") return;
    change("film");
    const duration = video.current?.duration ?? 0;
    timer.current = window.setTimeout(finishFilm, Number.isFinite(duration) && duration > 0 ? duration * 1000 + 900 : 13500);
  }

  useEffect(() => {
    setMounted(true);
    return () => {
      window.clearTimeout(timer.current);
      window.cancelAnimationFrame(volumeFrame.current);
      const context = effects.current;
      effects.current = null;
      if (context) void context.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (opened) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, [opened]);

  useEffect(() => {
    const element = root.current;
    if (!opened || !element) return;
    element.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    let cancelled = false;
    let revert: (() => void) | undefined;
    let refresh = () => {};
    const playPaper = (event: Event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.open && !audio.current?.paused) {
        accent(effects.current, "paper");
      }
      refresh();
    };
    element.addEventListener("toggle", playPaper, true);
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        refresh = () => ScrollTrigger.refresh();
        const media = gsap.matchMedia();
        media.add(motionQuery, () => {
          for (const silk of element.querySelectorAll<HTMLElement>("[data-ruby-silk]")) {
            gsap.fromTo(silk, { xPercent: -12, yPercent: -7, rotate: -6 }, {
              xPercent: 12, yPercent: 8, rotate: 3, ease: "none",
              scrollTrigger: { trigger: silk.parentElement, start: "top bottom", end: "bottom top", scrub: 0.65 },
            });
          }
          for (const portrait of element.querySelectorAll<HTMLElement>("[data-ruby-portrait]")) {
            const image = portrait.querySelector("img");
            if (!image) continue;
            gsap.fromTo(image, { yPercent: -4 }, {
              yPercent: 4, ease: "none",
              scrollTrigger: { trigger: portrait, start: "top bottom", end: "bottom top", scrub: 0.6 },
            });
          }
          for (const line of element.querySelectorAll<SVGPathElement>("[data-ruby-etched]")) {
            const length = line.getTotalLength();
            gsap.fromTo(line, { strokeDasharray: length, strokeDashoffset: length, opacity: 0.35 }, {
              strokeDashoffset: 0, opacity: 1, duration: 0.7, ease: "power2.out",
              scrollTrigger: { trigger: line.closest("svg"), start: "top 92%", once: true },
            });
          }
          for (const chapter of element.querySelectorAll<HTMLElement>("[data-ruby-border], [data-ruby-itinerary]")) {
            gsap.fromTo(chapter, { "--ruby-draw": 0 }, {
              "--ruby-draw": 1, ease: "none",
              scrollTrigger: { trigger: chapter, start: "top 84%", end: "bottom 64%", scrub: 0.45 },
            });
          }
          for (const petals of element.querySelectorAll<HTMLElement>("[data-ruby-petals]")) {
            gsap.fromTo(petals.children, { y: -28, rotation: -22, opacity: 0 }, {
              y: 176, rotation: 72, opacity: 0.68, ease: "none", stagger: 0.045,
              scrollTrigger: { trigger: petals.parentElement, start: "top 92%", end: "bottom top", scrub: 0.75 },
            });
          }
        }, element);
        revert = () => media.revert();
      }).catch(() => {});
    return () => {
      cancelled = true;
      revert?.();
      element.removeEventListener("toggle", playPaper, true);
    };
  }, [opened]);

  const micNote = status === "listening" ? "Blow gently toward your microphone."
    : status === "denied" || status === "unavailable" ? "Microphone unavailable. Swipe the glitter or tap to reveal."
      : status === "requesting" ? "Waiting for microphone permission."
        : "Microphone audio stays on this device.";

  return (
    <main className={styles.root} ref={root} data-ruby-phase={phase}>
      <div className={styles.content} inert={mounted && !opened}>{children}</div>
      {!opened && (
        <section className={styles.gate} aria-label="Open Aditya and Meera’s invitation">
          <div className={styles.gateStage}>
            <div className={styles.curtain} aria-hidden="true"><i /><i /></div>
            <video ref={video} className={styles.film} src={assets + "/opening.mp4"} muted playsInline preload="none" aria-hidden="true"
              onPlaying={playFilm} onEnded={finishFilm} onError={fallback} />
            {phase === "cover" && (
              <>
                <GlitterSurface variant="ruby" progress={progress} active={mounted} onSweep={delta => {
                  if (!effects.current) prepareSound();
                  advance(delta);
                }} />
                <div className={styles.gateCopy}>
                  <p>The Ruby Romance</p>
                  <span>Blow to reveal our love story.</span>
                </div>
                <div className={styles.gateControls}>
                  <button type="button" className={styles.micButton} data-ruby-mic
                    disabled={!mounted || status === "requesting" || status === "listening"}
                    onClick={() => { prepareSound(); void start(); }}>
                    <Mic size={17} strokeWidth={1.7} aria-hidden="true" />
                    {status === "listening" ? "Microphone on" : "Enable microphone"}
                  </button>
                  <button type="button" className={styles.tapButton} data-ruby-reveal
                    disabled={!mounted} onClick={() => { prepareSound(); enter(true); }}>Tap to reveal</button>
                  <p aria-live="polite" className={styles.micNote}>{micNote}</p>
                </div>
              </>
            )}
          </div>
          {phase !== "cover" && (
            <>
              <p role="status" className={styles.srOnly}>Opening the invitation.</p>
              <button type="button" className={styles.skip} onClick={() => enter(false)}>Skip animation</button>
            </>
          )}
        </section>
      )}
      <audio ref={audio} src={assets + "/soundtrack.mp3"} preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      {soundReady && (
        <button type="button" className={styles.music} aria-label={playing ? "Mute music" : "Play music"}
          onClick={() => {
            if (playing) audio.current?.pause();
            else { prepareSound(); beginMusic(false); }
          }}>
          {playing ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
        </button>
      )}
      <noscript><style>{`.${styles.gate}{display:none!important}.${styles.heroText}{opacity:1!important}`}</style></noscript>
    </main>
  );
}

export function WeddingCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.floor((weddingTime - Date.now()) / 1000)));
    update();
    const tick = window.setInterval(update, 1000);
    return () => window.clearInterval(tick);
  }, []);
  if (remaining === 0) return <p className={styles.weddingToday}>The wedding day has arrived.</p>;

  const units = [
    ["Days", remaining === null ? null : Math.floor(remaining / 86400)],
    ["Hours", remaining === null ? null : Math.floor(remaining / 3600) % 24],
    ["Minutes", remaining === null ? null : Math.floor(remaining / 60) % 60],
    ["Seconds", remaining === null ? null : remaining % 60],
  ] as const;
  return <div className={styles.countdown} role="timer" aria-label="Time until the wedding ceremony">
    {units.map(([unit, value]) => <span key={unit}><strong>{value === null ? "–" : String(value).padStart(2, "0")}</strong>{unit}</span>)}
  </div>;
}

export function WeddingRsvp() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attendance = new FormData(event.currentTarget).get("attendance");
    if (attendance === "yes" || attendance === "no") setAnswer(attendance);
  }

  return (
    <section className={styles.rsvp} aria-labelledby="ruby-rsvp-title">
      <h2 id="ruby-rsvp-title">Will you join us?</h2>
      <p>This is a sample RSVP. Your response stays on this page.</p>
      {answer ? (
        <div className={styles.response} aria-live="polite">
          <p>{answer === "yes" ? "We’re delighted you’ll join us." : "Thank you for letting us know."}</p>
          <button type="button" onClick={() => setAnswer(null)}>Change response</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <fieldset>
            <legend className={styles.srOnly}>RSVP response</legend>
            <label><input name="attendance" type="radio" value="yes" required />Joyfully accept</label>
            <label><input name="attendance" type="radio" value="no" required />Regretfully decline</label>
          </fieldset>
          <button className={styles.rsvpButton} type="submit">Send sample RSVP</button>
        </form>
      )}
    </section>
  );
}
