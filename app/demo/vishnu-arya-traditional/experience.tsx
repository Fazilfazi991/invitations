"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./traditional.module.css";

const artwork = "/invitations/vishnu-arya/traditional";
const motionQuery = "(prefers-reduced-motion: no-preference)";
type Phase = "closed" | "loading" | "film" | "doors" | "dissolve" | "open";

export function TraditionalExperience({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const timer = useRef<number>(0);
  const phaseRef = useRef<Phase>("closed");
  const [phase, setPhase] = useState<Phase>("closed");
  const [playing, setPlaying] = useState(false);
  const opened = phase === "open";

  function transition(next: Phase) {
    window.clearTimeout(timer.current);
    phaseRef.current = next;
    setPhase(next);
  }

  function unlock() {
    transition("open");
    video.current?.pause();
  }

  function slideDoors() {
    if (phaseRef.current !== "loading" && phaseRef.current !== "film") return;
    video.current?.pause();
    transition("doors");
    timer.current = window.setTimeout(unlock, 1050);
  }

  function finishFilm() {
    if (phaseRef.current !== "film") return;
    transition("dissolve");
    timer.current = window.setTimeout(unlock, 300);
  }

  function playMusic() {
    const track = audio.current;
    if (!track) return;
    track.volume = 0.48;
    void track.play().catch(() => setPlaying(false));
  }

  function enter(animate: boolean) {
    if (phaseRef.current === "open") return;
    if (phaseRef.current === "closed") playMusic();
    if (!animate || !window.matchMedia(motionQuery).matches) {
      unlock();
      return;
    }

    const film = video.current;
    transition("loading");
    if (!film || film.error || !film.canPlayType("video/mp4")) {
      slideDoors();
      return;
    }

    timer.current = window.setTimeout(slideDoors, 2400);
    void film.play().catch(slideDoors);
  }

  function playFilm() {
    if (phaseRef.current !== "loading") return;
    transition("film");
    const remaining = video.current?.duration ?? 0;
    timer.current = window.setTimeout(finishFilm, Number.isFinite(remaining) && remaining > 0 ? remaining * 1000 + 900 : 12000);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const element = root.current;
    if (!opened || !element) return;
    element.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add(motionQuery, () => {
          for (const chapter of element.querySelectorAll<HTMLElement>("[data-tr-chapter]")) {
            const timeline = gsap.timeline({
              defaults: { duration: 1, ease: "none" },
              scrollTrigger: { trigger: chapter, start: "top 90%", end: "top 20%", scrub: 0.44 },
            });
            const ornaments = chapter.querySelectorAll("[data-tr-ornament]");
            const jasmine = chapter.querySelectorAll("[data-tr-jasmine]");
            const blossoms = chapter.querySelectorAll("[data-tr-blossoms]");
            const lanterns = chapter.querySelectorAll("[data-tr-light]");
            const handwriting = chapter.querySelectorAll("[data-tr-handwriting]");
            const drift = chapter.querySelectorAll("[data-tr-falling] i");
            const depth = chapter.querySelectorAll("[data-tr-depth]");
            const leftSilk = chapter.querySelector("[data-tr-silk='left']");
            const rightSilk = chapter.querySelector("[data-tr-silk='right']");
            if (ornaments.length) timeline.fromTo(ornaments, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0 }, 0);
            if (jasmine.length) timeline.fromTo(jasmine, { y: -10, scaleY: 0.3, opacity: 0.35 }, { y: 0, scaleY: 1, opacity: 1 }, 0);
            if (blossoms.length) timeline.fromTo(blossoms, { scale: 0.38, rotate: -12, opacity: 0.48 }, { scale: 1, rotate: 0, opacity: 1, transformOrigin: "50% 50%" }, 0);
            if (lanterns.length) timeline.fromTo(lanterns, { scale: 0.45, opacity: 0.32 }, { scale: 1, opacity: 1, stagger: 0.09 }, 0.1);
            if (handwriting.length) timeline.fromTo(handwriting, { clipPath: "inset(-15% 55% -22% -7%)" }, { clipPath: "inset(-15% -7% -22% -7%)" }, 0.15);
            if (drift.length) timeline.fromTo(drift, { y: -60, rotate: -12, opacity: 0.1 }, { y: 142, rotate: 74, opacity: 0.64, stagger: 0.025 }, 0);
            if (depth.length) timeline.fromTo(depth, { yPercent: -3.6, scale: 1.045 }, { yPercent: 3.1, scale: 1 }, 0);
            if (leftSilk) timeline.fromTo(leftSilk, { xPercent: 6, skewY: -3 }, { xPercent: -51, skewY: 4 }, 0);
            if (rightSilk) timeline.fromTo(rightSilk, { xPercent: -6, skewY: 3 }, { xPercent: 51, skewY: -4 }, 0);
          }

          const onToggle = () => ScrollTrigger.refresh();
          element.addEventListener("toggle", onToggle, true);
          return () => element.removeEventListener("toggle", onToggle, true);
        }, element);
        cleanup = () => media.revert();
      }).catch(() => { /* Decorations retain their static design if motion cannot load. */ });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [opened]);

  return (
    <main className={styles.root} ref={root} data-phase={phase}>
      <div className={styles.content} inert={!opened}>{children}</div>
      {!opened && (
        <section className={styles.gate} aria-label="Open Vishnu and Arya’s invitation">
          <div className={styles.cover} aria-hidden="true">
            <div className={styles.doorLeft} />
            <div className={styles.doorRight} />
          </div>
          <video ref={video} className={styles.film} src={artwork + "/opening.mp4"} playsInline muted preload="none" aria-hidden="true"
            onPlaying={playFilm} onEnded={finishFilm} onError={slideDoors} />
          {phase === "closed" && (
            <>
              <div className={styles.coverNames}>
                <p className={styles.kicker}>Traditional Love Story</p>
                <p>Vishnu <em>&amp;</em> Arya</p>
              </div>
              <button className={styles.openButton} type="button" data-invitation-open onClick={() => enter(true)}>
                Open the doors
              </button>
            </>
          )}
          {phase !== "closed" && <p className={styles.screenReader} role="status">Opening the invitation</p>}
          <button type="button" className={styles.skip} onClick={() => enter(false)}>Read without animation</button>
        </section>
      )}
      <audio ref={audio} src="/invitations/vishnu-arya/traditional/soundtrack.mp3" preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      {opened && (
        <button className={styles.music} type="button" aria-label={playing ? "Mute music" : "Play music"}
          onClick={() => { if (playing) audio.current?.pause(); else playMusic(); }}>
          {playing ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
        </button>
      )}
      <noscript>
        <section className={styles.noScript}>
          <h1>Vishnu &amp; Arya</h1>
          <p>Sunday, 14 February 2027. Muhurtham from 11:00 to 11:45 AM IST. Reception from 6:00 PM IST.</p>
          <p>Sree Lakshmi Convention Centre, Thrissur, Kerala. Fictional venue for this invitation demo.</p>
        </section>
      </noscript>
    </main>
  );
}
