"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useRoyalStory } from "./royal-story";
import "./playback.css";

const royalAssets = "/invitations/farhan-fathima-video";
const soundtrack = "/invitations/farhan-fathima/reel-wedding-audio.mp3";
const openingFilm = royalAssets + "/royal-opening.mp4";
const openingPoster = royalAssets + "/royal-opening-poster.webp";
const reduceMotion = "(prefers-reduced-motion: reduce)";

type Scene = "couple" | "finale";
type GateState = "closed" | "loading" | "playing" | "revealing" | "open";
type Network = EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };
type FilmSettings = { active: Scene | null; paused: boolean; toggle: () => void };
const Film = createContext<FilmSettings | null>(null);

function connection() {
  return (navigator as Navigator & { connection?: Network }).connection;
}

function mayPlayVideo() {
  const network = connection();
  return !window.matchMedia(reduceMotion).matches
    && !network?.saveData
    && !["slow-2g", "2g", "3g"].includes(network?.effectiveType ?? "")
    && !(network?.downlink !== undefined && network.downlink > 0 && network.downlink < 1);
}

function filmAsset(scene: Scene, suffix: ".mp4" | "-poster.webp") {
  return royalAssets + "/royal-" + scene + suffix;
}

function useSoundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const intended = useRef(true);
  const pending = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  function play() {
    const player = audio.current;
    if (!intended.current || !player?.paused || pending.current) return;
    pending.current = true;
    player.volume = 0.38;
    void player.play().then(() => {
      if (!intended.current) player.pause();
    }).catch((error: unknown) => {
      if (!(error instanceof DOMException && ["NotAllowedError", "AbortError"].includes(error.name))) {
        setUnavailable(true);
      }
    }).finally(() => {
      pending.current = false;
    });
  }

  function toggle() {
    if (playing) {
      intended.current = false;
      audio.current?.pause();
    } else {
      intended.current = true;
      setUnavailable(false);
      play();
    }
  }

  const track = (
    <audio ref={audio} src={soundtrack} preload="none" loop
      onPlaying={() => { setPlaying(true); setUnavailable(false); }}
      onPause={() => setPlaying(false)}
      onError={() => { setPlaying(false); setUnavailable(true); }} />
  );

  return { play, playing, toggle, track, unavailable };
}

export function CinematicInvitation({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const gate = useRef<HTMLElement>(null);
  const openingVideo = useRef<HTMLVideoElement>(null);
  const watchdog = useRef<ReturnType<typeof setTimeout> | null>(null);
  const motion = useRef<Promise<typeof import("gsap")> | null>(null);
  const life = useRef(false);
  const started = useRef(false);
  const revealing = useRef(false);
  const framePresented = useRef(false);
  const cleanupMotion = useRef<(() => void) | undefined>(undefined);
  const [gateState, setGateState] = useState<GateState>("closed");
  const [hydrated, setHydrated] = useState(false);
  const [hasOpeningFrame, setHasOpeningFrame] = useState(false);
  const [supported, setSupported] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<Scene | null>(null);
  const soundtrackControl = useSoundtrack();
  const opened = gateState === "open";
  useRoyalStory(root, opened);

  const clearWatchdog = useCallback(() => {
    if (watchdog.current !== null) clearTimeout(watchdog.current);
    watchdog.current = null;
  }, []);

  const finish = useCallback(() => {
    if (!life.current) return;
    setGateState("open");
    window.requestAnimationFrame(() => {
      root.current?.querySelector<HTMLElement>("#ff-film-title")?.focus({ preventScroll: true });
    });
  }, []);

  const reveal = useCallback(async (instant = false) => {
    if (revealing.current || !life.current) return;
    revealing.current = true;
    clearWatchdog();
    openingVideo.current?.pause();

    if (instant || window.matchMedia(reduceMotion).matches) {
      finish();
      return;
    }

    setGateState("revealing");
    // A network or animation failure must not trap the invitation behind an inert cover.
    watchdog.current = setTimeout(finish, 1050);
    try {
      const { gsap } = await (motion.current ?? import("gsap"));
      if (!life.current || !gate.current || !root.current) return;
      const overlay = gate.current;
      const introduction = [...root.current.querySelectorAll<HTMLElement>("[data-film-intro]")];
      if (introduction.length) gsap.set(introduction, { opacity: 0, y: 9 });
      cleanupMotion.current = () => {
        animation.kill();
        gsap.set(introduction, { clearProps: "opacity,transform" });
      };
      const animation = gsap.timeline({
        onComplete: () => {
          clearWatchdog();
          gsap.set(introduction, { clearProps: "opacity,transform" });
          finish();
        },
      });
      animation.to(overlay, { opacity: 0, duration: 0.53, ease: "sine.inOut" });
      if (introduction.length) {
        animation.to(introduction, { opacity: 1, y: 0, duration: 0.44, ease: "power2.out", stagger: 0.075 }, 0.14);
      }
    } catch {
      clearWatchdog();
      finish();
    }
  }, [clearWatchdog, finish]);

  useEffect(() => {
    life.current = true;
    setHydrated(true);
    // A native hash navigation may occur before the hydration-ready state is painted.
    const skipOnHash = () => {
      if (window.location.hash !== "#ff-film-title") return;
      started.current = true;
      void reveal(true);
    };
    window.addEventListener("hashchange", skipOnHash);
    skipOnHash();
    const preference = window.matchMedia(reduceMotion);
    const network = connection();
    const update = () => {
      const playable = mayPlayVideo();
      setSupported(playable);
      if (!preference.matches && !motion.current) {
        motion.current = import("gsap");
        void motion.current.catch(() => {});
      }
      if (!playable && started.current && !revealing.current) void reveal(preference.matches);
    };
    update();
    preference.addEventListener("change", update);
    network?.addEventListener("change", update);
    return () => {
      life.current = false;
      clearWatchdog();
      cleanupMotion.current?.();
      window.removeEventListener("hashchange", skipOnHash);
      preference.removeEventListener("change", update);
      network?.removeEventListener("change", update);
    };
  }, [clearWatchdog, reveal]);

  useEffect(() => {
    if (!hydrated || opened) return;
    const restoreOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = restoreOverflow; };
  }, [hydrated, opened]);

  function open(event?: MouseEvent<HTMLAnchorElement>, skip = false) {
    event?.preventDefault();
    if (!hydrated || revealing.current) return;
    soundtrackControl.play();

    if (skip) {
      started.current = true;
      void reveal(true);
      return;
    }
    if (started.current) return;
    started.current = true;
    if (!mayPlayVideo()) {
      void reveal(true);
      return;
    }

    const player = openingVideo.current;
    if (!player) {
      void reveal();
      return;
    }
    setGateState("loading");
    watchdog.current = setTimeout(() => void reveal(), 2500);
    player.muted = true;
    player.src = openingFilm;
    void player.play().catch(() => void reveal());
  }

  function openingStarted() {
    const player = openingVideo.current;
    if (!player || framePresented.current || revealing.current) return;
    framePresented.current = true;
    const present = () => {
      if (!life.current || revealing.current) return;
      setHasOpeningFrame(true);
      setGateState("playing");
      clearWatchdog();
      const duration = Number.isFinite(player.duration) ? player.duration * 1000 : 6000;
      watchdog.current = setTimeout(() => void reveal(), duration + 1300);
    };
    if (typeof player.requestVideoFrameCallback === "function") player.requestVideoFrameCallback(present);
    else window.requestAnimationFrame(present);
  }

  useEffect(() => {
    const element = root.current;
    if (!element || !opened || !supported || !window.IntersectionObserver) return;
    const panes = [...element.querySelectorAll<HTMLElement>("[data-film-scene]")];
    const visible = new Map<HTMLElement, number>();
    const sync = () => {
      let selected: Scene | null = null;
      let mostVisible = 0.27;
      if (!document.hidden) {
        for (const [pane, ratio] of visible) {
          const name = pane.dataset.filmScene;
          if ((name === "couple" || name === "finale") && ratio >= mostVisible) {
            selected = name;
            mostVisible = ratio;
          }
        }
      }
      setActive(selected);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target as HTMLElement, entry.intersectionRatio);
      sync();
    }, { threshold: [0, 0.27, 0.45, 0.65, 0.9, 1] });
    panes.forEach((pane) => observer.observe(pane));
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [opened, supported]);

  function toggle() { setPaused(value => !value); }
  const settings = opened && supported ? { active, paused, toggle } : null;

  return (
    <>
      <Film.Provider value={settings}>
        <main ref={root} className="ff-site ff-film ff-fairytale" inert={hydrated && !opened} data-film-open={opened}>
          {children}
        </main>
      </Film.Provider>
      {!opened && (
        <section ref={gate} className="ff-cinema-gate" aria-label="Wedding invitation opening"
          aria-busy={gateState === "loading"} data-state={gateState} data-frame={hasOpeningFrame}>
          <div className="ff-cinema-reel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ff-cinema-still" src={openingPoster} alt="" width={480} height={854}
              fetchPriority="high" decoding="sync" />
            <video className="ff-cinema-opening-video" ref={openingVideo} muted playsInline preload="none"
              aria-hidden="true" tabIndex={-1} onPlaying={openingStarted}
              onEnded={() => void reveal()} onError={() => { if (started.current) void reveal(); }} />
            <div className="ff-cinema-edge" aria-hidden="true" />
            {(gateState === "closed" || gateState === "loading") && (
              <button className="ff-cinema-clasp" type="button" disabled={!hydrated || gateState === "loading"} onClick={() => open()}>
                <span className="ff-cinema-monogram" aria-hidden="true">F<span>&amp;</span>F</span>
                <span className="ff-cinema-prompt">{hydrated && gateState !== "loading" ? "Open the invitation" : "Preparing invitation"}</span>
              </button>
            )}
          </div>
          <a className="ff-cinema-skip" href="#ff-film-title" onClick={e => { if (hydrated) open(e, true); }}>
            Skip opening
          </a>
        </section>
      )}
      {soundtrackControl.track}
      {opened && (
        <div className="ff-cinema-music">
          {soundtrackControl.unavailable && <span role="status">Music unavailable</span>}
          <button type="button" aria-label={soundtrackControl.playing ? "Pause music" : "Play music"} onClick={soundtrackControl.toggle}>
            {soundtrackControl.playing ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          </button>
        </div>
      )}
      <noscript><style>{".ff-cinema-gate { display: none; }"}</style></noscript>
    </>
  );
}

function ScenePlayer({ scene, onFailure }: { scene: Scene; onFailure: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    player.muted = true;
    player.src = filmAsset(scene, ".mp4");
    void player.play().catch(() => {});
    return () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
  }, [scene]);

  return (
    <video className="ff-film-video" data-playing={playing} ref={video} aria-hidden="true" tabIndex={-1}
      muted loop playsInline preload="none" poster={filmAsset(scene, "-poster.webp")}
      onPlaying={() => {
        const player = video.current;
        if (player && typeof player.requestVideoFrameCallback === "function") {
          player.requestVideoFrameCallback(() => setPlaying(true));
        } else {
          setPlaying(true);
        }
      }} onError={onFailure} />
  );
}

export function FilmScene({ scene, className, eager = false }: { scene: Scene; className?: string; eager?: boolean }) {
  const film = useContext(Film);
  const visible = film?.active === scene;
  const [failed, setFailed] = useState(false);

  return (
    <div className={["ff-film-scene", className].filter(Boolean).join(" ")} data-film-scene={scene}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ff-film-poster" src={filmAsset(scene, "-poster.webp")} alt="" width={480} height={854}
        decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "low" : "auto"} />
      {visible && !film.paused && !failed && <ScenePlayer scene={scene} onFailure={() => setFailed(true)} />}
      {visible && !failed && (
        <button className="ff-film-motion" type="button" aria-label={film.paused ? "Resume film motion" : "Pause film motion"} onClick={film.toggle}>
          {film.paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
