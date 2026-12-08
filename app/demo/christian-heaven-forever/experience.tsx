"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./heaven.module.css";

export const media = "/invitations/christian-heaven-forever";
type Phase = "closed" | "loading" | "film" | "dissolving" | "veil" | "open";
const motion = "(prefers-reduced-motion: no-preference)";

export function HeavenExperience({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(false);
  const livePhase = useRef<Phase>("closed");
  const timer = useRef(0);
  const music = useRef<HTMLAudioElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const effects = useRef<HTMLAudioElement | null>(null);
  const root = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const open = phase === "open";

  function stage(value: Phase) {
    window.clearTimeout(timer.current);
    livePhase.current = value;
    setPhase(value);
  }
  function complete() {
    film.current?.pause();
    window.scrollTo({ top: 0, behavior: "instant" });
    stage("open");
  }
  function veil() {
    if (livePhase.current !== "loading" && livePhase.current !== "film") return;
    film.current?.pause();
    stage("veil");
    timer.current = window.setTimeout(complete, 650);
  }
  function dissolve() {
    if (livePhase.current !== "film") return;
    stage("dissolving");
    timer.current = window.setTimeout(complete, 320);
  }
  function play() {
    const player = music.current;
    if (!player) return;
    player.volume = .55;
    void player.play().catch(() => setSound(false));
  }
  function playCue(kind: "silk" | "paper" | "chime") {
    try {
      const player = effects.current ??= new Audio();
      player.pause();
      player.src = media + "/" + kind + ".mp3";
      player.volume = .22;
      void player.play().catch(() => {});
    } catch {
      // Sound effects are optional.
    }
  }
  function enter(withMotion = true) {
    if (livePhase.current !== "closed") {
      if (!withMotion && livePhase.current !== "open") complete();
      return;
    }
    play();
    if (!withMotion || !window.matchMedia(motion).matches) {
      complete();
      return;
    }
    playCue("silk");
    stage("loading");
    timer.current = window.setTimeout(veil, 1500);
    const player = film.current;
    if (player) {
      if (!player.hasAttribute("src")) player.src = media + "/opening.mp4";
      void player.play().catch(veil);
    } else veil();
  }

  useEffect(() => {
    setReady(true);
    const mql = window.matchMedia(motion);
    if (mql.matches && film.current) film.current.src = media + "/opening.mp4";
    return () => {
      window.clearTimeout(timer.current);
      effects.current?.pause();
    };
  }, []);

  useEffect(() => {
    const main = root.current;
    if (!open || !main) return;
    main.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const cue = (event: MouseEvent) => {
      if (music.current?.paused !== false || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>("[data-heaven-cue]");
      if (control && control.getAttribute("aria-expanded") !== "true" && !control.closest("details[open]")) playCue(control.dataset.heavenCue === "chime" ? "chime" : "paper");
    };
    main.addEventListener("click", cue, true);
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mediaQuery = gsap.matchMedia(main);
      mediaQuery.add(motion, () => {
        for (const scene of main.querySelectorAll<HTMLElement>("[data-heaven-scene]")) {
          const timeline = gsap.timeline({ defaults: { duration: 1, ease: "none" }, scrollTrigger: {
            trigger: scene, start: "top 88%", end: "top 20%", scrub: .52,
          } });
          const animate = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
            const nodes = scene.querySelectorAll(selector);
            if (nodes.length) timeline.fromTo(nodes, from, to, 0);
          };
          animate("[data-heaven-line]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .05 });
          animate("[data-heaven-bloom]", { scale: .55, rotate: -8, opacity: .66, transformOrigin: "50% 80%" }, { scale: 1, rotate: 0, opacity: 1, stagger: .055 });
          animate("[data-heaven-veil]", { xPercent: -7, skewY: -7 }, { xPercent: -52, skewY: 5 });
          animate("[data-heaven-veil-end]", { xPercent: 7, skewY: 7 }, { xPercent: 52, skewY: -5 });
          animate("[data-heaven-depth]", { yPercent: -4, scale: 1.065 }, { yPercent: 3, scale: 1 });
          animate("[data-heaven-ink]", { clipPath: "inset(-25% 66% -30% -5%)" }, { clipPath: "inset(-25% -5% -30% -5%)" });
          animate("[data-heaven-drift] i", { y: -33, rotate: -10, opacity: .2 }, { y: 141, rotate: 75, opacity: .86, stagger: .035 });
        }
        const resized = () => ScrollTrigger.refresh(true);
        main.addEventListener("toggle", resized, true);
        return () => main.removeEventListener("toggle", resized, true);
      });
      cleanup = () => mediaQuery.revert();
    }).catch(() => {});
    return () => {
      disposed = true;
      cleanup?.();
      main.removeEventListener("click", cue, true);
    };
  }, [open]);

  return (
    <main className={styles.root} ref={root} data-heaven-phase={phase}>
      <div className={styles.content} inert={!open}>{children}</div>
      {!open && (
        <section className={styles.gate} aria-label="Open Joel and Anna’s invitation"
          onPointerDown={event => { start.current = { x: event.clientX, y: event.clientY }; }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={event => {
            const down = start.current;
            start.current = null;
            if (ready && down && Math.hypot(event.clientX - down.x, event.clientY - down.y) > 55) enter();
          }}>
          <div className={styles.gateStage}>
            <div className={styles.gateArtwork} aria-hidden="true" />
            <video ref={film} muted playsInline preload="metadata" aria-hidden="true"
              onError={veil} onEnded={dissolve} onPlaying={event => {
                if (livePhase.current !== "loading") return;
                stage("film");
                const duration = event.currentTarget.duration;
                timer.current = window.setTimeout(dissolve, Number.isFinite(duration) ? duration * 1000 + 800 : 9000);
              }} />
          </div>
          {phase === "closed" && <>
            <div className={styles.gateTitle}>
              <p className={styles.kicker}>Heaven &amp; Forever</p>
              <p>Joel <em>&amp;</em> Anna</p>
            </div>
            <button type="button" className={styles.openBow} data-invitation-open aria-label="Open the silk bow" disabled={!ready} onClick={() => enter()}>
              <span className={styles.bowLabel}>
                <i className={styles.bowMark} aria-hidden="true"><i /><i /></i>
                <span>Untie our love story</span>
              </span>
            </button>
          </>}
          <button className={styles.skip} type="button" disabled={!ready} onClick={() => enter(false)}>Read without animation</button>
        </section>
      )}
      <audio ref={music} loop preload="none" src={media + "/soundtrack.mp3"}
        onPlaying={() => setSound(true)} onPause={() => setSound(false)} onError={() => setSound(false)} />
      {open && <button type="button" className={styles.sound} aria-label={sound ? "Mute music" : "Play music"}
        onClick={() => { if (sound) { music.current?.pause(); effects.current?.pause(); } else play(); }}>
        {sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
      </button>}
      <noscript><div className={styles.noScript}>
        <h1>Joel &amp; Anna</h1>
        <p>Sunday, 28 February 2027. Wedding at 11:00 AM IST at St. Raphael’s Chapel, Rosebrook. Reception from 12:30 PM IST at The Ivory Grove Hall, Kottayam.</p>
        <p>Fictional wedding details for an Occazn demonstration.</p>
      </div></noscript>
    </main>
  );
}

export function GardenFilm({ source, art }: { source: string; art: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!player) return;
      if (reduced.matches || document.hidden || !visible || player.closest("[inert]")) {
        player.pause();
        return;
      }
      if (!player.hasAttribute("src")) player.src = media + "/" + source;
      void player.play().catch(() => setPlaying(false));
    }
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .16 });
    const ready = new MutationObserver(sync);
    ready.observe(player.closest("main") ?? player, { attributes: true, attributeFilter: ["data-heaven-phase"] });
    intersection.observe(player);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      intersection.disconnect();
      ready.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [source]);
  return (
    <div aria-hidden="true" className={styles.filmBackdrop} data-heaven-depth>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={media + "/" + art} alt="" width={720} height={1280} loading={art === "hero.webp" ? "eager" : "lazy"} />
      <video ref={video} muted loop playsInline preload="none" data-playing={playing} onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} />
    </div>
  );
}
