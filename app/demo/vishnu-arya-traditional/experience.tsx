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
          for (const lotus of element.querySelectorAll<HTMLElement>("[data-tr-lotus]")) {
            Array.from(lotus.children).forEach((petal, index) => {
              const rotate = (index - 2) * 30;
              gsap.fromTo(petal, { rotate: rotate * 0.17, scaleY: 0.5, opacity: 0.5 }, {
                rotate, scaleY: 1, opacity: 1, ease: "none",
                scrollTrigger: { trigger: lotus, start: "top 91%", end: "top 59%", scrub: 0.42 },
              });
            });
          }

          for (const garland of element.querySelectorAll<HTMLElement>("[data-tr-garland]")) {
            gsap.fromTo(garland, { rotation: 6, y: -10 }, {
              rotation: -5, y: 16, ease: "none",
              scrollTrigger: { trigger: garland.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
            });
          }

          for (const section of element.querySelectorAll<HTMLElement>("[data-tr-border], [data-tr-timeline]")) {
            gsap.fromTo(section, { "--traditional-draw": 0 }, {
              "--traditional-draw": 1, ease: "none",
              scrollTrigger: { trigger: section, start: "top 86%", end: "bottom 59%", scrub: 0.35 },
            });
          }

          for (const title of element.querySelectorAll<HTMLElement>("[data-tr-timeline] h3")) {
            gsap.fromTo(title, { y: 7, opacity: 0.72 }, {
              y: 0, opacity: 1, duration: 0.48, ease: "power2.out",
              scrollTrigger: { trigger: title, start: "top 90%", once: true },
            });
          }

          for (const image of element.querySelectorAll<HTMLElement>("[data-tr-parallax] img")) {
            gsap.fromTo(image, { yPercent: -4.5 }, {
              yPercent: 4.5, ease: "none",
              scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.45 },
            });
          }

          for (const flame of element.querySelectorAll<HTMLElement>("[data-tr-flame]")) {
            gsap.fromTo(flame, { scale: 0.55, opacity: 0.25 }, {
              scale: 1, opacity: 1, ease: "none",
              scrollTrigger: { trigger: flame, start: "top 90%", end: "top 55%", scrub: 0.35 },
            });
          }

          for (const drift of element.querySelectorAll<HTMLElement>("[data-tr-petals]")) {
            gsap.fromTo(drift.children, { yPercent: -60, rotation: 0, opacity: 0 }, {
              y: 140, rotation: 125, opacity: 0.65, stagger: 0.09, ease: "none",
              scrollTrigger: { trigger: drift.parentElement, start: "top bottom", end: "top 10%", scrub: 0.55 },
            });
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
