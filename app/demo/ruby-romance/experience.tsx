"use client";

import { Mic, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { GlitterSurface, useLocalBlow } from "../magic-interaction";
import styles from "./ruby.module.css";

const assets = "/invitations/ruby-romance";
const motionQuery = "(prefers-reduced-motion: no-preference)";
const weddingTime = Date.parse("2027-02-21T10:30:00+05:30");
type Phase = "cover" | "loading" | "film" | "curtain" | "dissolve" | "entered";
type Effect = "glitter" | "curtain";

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
  const duration = 0.53;
  const sample = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const wave = sample.getChannelData(0);
  for (let index = 0; index < wave.length; index++) wave[index] = (Math.random() * 2 - 1) * 0.58;
  const sound = context.createBufferSource();
  sound.buffer = sample;
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 540;
  const level = context.createGain();
  level.gain.setValueAtTime(0.0001, start);
  level.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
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
  const { status, start, stop } = useLocalBlow(() => enter(true));

  function change(next: Phase) {
    window.clearTimeout(timer.current);
    phaseRef.current = next;
    setPhase(next);
  }

  function unlock() {
    video.current?.pause();
    window.scrollTo({ top: 0, behavior: "instant" });
    change("entered");
  }

  function fallback() {
    if (phaseRef.current !== "loading" && phaseRef.current !== "film") return;
    video.current?.pause();
    change("curtain");
    timer.current = window.setTimeout(unlock, 720);
  }

  function finishFilm() {
    if (phaseRef.current !== "film") return;
    change("dissolve");
    timer.current = window.setTimeout(unlock, 180);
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
    timer.current = window.setTimeout(fallback, 1350);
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
    timer.current = window.setTimeout(finishFilm, Number.isFinite(duration) && duration > 0 ? duration * 1000 + 600 : 4300);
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
    const sceneCue = new Audio();
    sceneCue.volume = 0.38;
    const playSceneCue = (event: MouseEvent) => {
      const summary = event.target instanceof Element ? event.target.closest("summary") : null;
      const details = summary?.parentElement;
      if (!(details instanceof HTMLDetailsElement) || details.open || audio.current?.paused !== false) return;
      const cue = details.dataset.sceneSound;
      const file = cue === "box" ? "clasp" : cue === "bloom" || cue === "paper" ? cue : null;
      if (!file) return;
      sceneCue.src = assets + "/" + file + ".mp3";
      void sceneCue.play().catch(() => {});
    };
    const track = audio.current;
    const silenceCue = () => sceneCue.pause();
    element.addEventListener("click", playSceneCue);
    track?.addEventListener("pause", silenceCue);
    const finale = element.querySelector("footer");
    const finalSwell = new IntersectionObserver(([entry]) => {
      if (!track || track.paused) return;
      const from = track.volume;
      const to = entry.isIntersecting ? 0.72 : 0.56;
      const start = performance.now();
      window.cancelAnimationFrame(volumeFrame.current);
      function easeVolume(now: number) {
        if (!track || track.paused) return;
        const progress = Math.min(1, (now - start) / 1600);
        track.volume = from + (to - from) * progress;
        if (progress < 1) volumeFrame.current = window.requestAnimationFrame(easeVolume);
      }
      volumeFrame.current = window.requestAnimationFrame(easeVolume);
    }, { threshold: 0.45 });
    if (finale) finalSwell.observe(finale);
    return () => {
      finalSwell.disconnect();
      element.removeEventListener("click", playSceneCue);
      track?.removeEventListener("pause", silenceCue);
      silenceCue();
    };
  }, [opened]);

  const micNote = status === "listening" ? "Listening · Give it a little blow"
    : status === "denied" || status === "unavailable" ? "You can still tap or swipe."
      : status === "requesting" ? "Allow microphone access to blow." : "";

  function tapReveal() {
    prepareSound();
    enter(true);
  }

  return (
    <main className={styles.root} ref={root} data-ruby-phase={phase}>
      <div className={styles.content} inert={mounted && !opened}>{children}</div>
      {!opened && (
        <section className={styles.gate} aria-label="Open Aditya and Meera’s invitation">
          <div className={styles.gateStage}>
            <div className={styles.curtain} aria-hidden="true"><i /><i /></div>
            <video ref={video} className={styles.film} src={assets + "/curtain-reveal.mp4"} muted playsInline preload="metadata" aria-hidden="true"
              onPlaying={playFilm} onEnded={finishFilm} onError={fallback} />
            {phase === "cover" && (
              <>
                <GlitterSurface variant="ruby" progress={progress} active={mounted} onTap={tapReveal} onSweep={delta => {
                  if (!effects.current) prepareSound();
                  advance(delta);
                }} />
                <div className={styles.gateCopy}>
                  <p>The Ruby Romance</p>
                  <span>Blow a little magic...</span>
                </div>
                <div className={styles.gateControls}>
                  <button type="button" className={styles.micButton} data-ruby-mic
                    aria-label={status === "listening" ? "Stop listening" : "Enable microphone"}
                    aria-pressed={status === "listening"}
                    disabled={!mounted || status === "requesting" || status === "unavailable"}
                    onClick={() => {
                      if (status === "listening") stop();
                      else { prepareSound(); void start(); }
                    }}>
                    <Mic size={18} strokeWidth={1.55} aria-hidden="true" />
                  </button>
                  <button type="button" className={styles.tapButton} data-ruby-reveal
                    disabled={!mounted} onClick={tapReveal}>Tap to reveal</button>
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
      <noscript><style>{`.${styles.gate}{display:none!important}`}</style></noscript>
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
