"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const source = "/studio/flagships/cinematic-scenes";
const FilmContext = createContext<(video: HTMLVideoElement) => void>(() => {});
type Scene = "courtyard" | "bloom";
type Phase = "idle" | "loading" | "playing" | "paused" | "ended" | "unavailable";

export function CinematicProgramme({ children }: { children: ReactNode }) {
  const current = useRef<HTMLVideoElement | null>(null);

  function claim(video: HTMLVideoElement) {
    if (current.current !== video) current.current?.pause();
    current.current = video;
  }

  return <FilmContext.Provider value={claim}>{children}</FilmContext.Provider>;
}

export function CinemaFilm({ scene, primary = false }: { scene: Scene; primary?: boolean }) {
  const claim = useContext(FilmContext);
  const frame = useRef<HTMLElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const decoded = useRef(false);
  const [motion, setMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const still = source + "/" + scene + "-first.webp";
  const last = source + "/" + scene + "-last.webp";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const network = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };
    }).connection;
    const update = () => {
      const downlink = network?.downlink;
      const allow = !media.matches && !network?.saveData
        && !["slow-2g", "2g"].includes(network?.effectiveType ?? "")
        && !(downlink && downlink < 1);
      if (!allow) clip.current?.pause();
      setMotion(allow);
    };
    update();
    media.addEventListener("change", update);
    network?.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      network?.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!frame.current) return;
    const pauseWhenHidden = () => { if (document.hidden) clip.current?.pause(); };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.18) clip.current?.pause();
    }, { threshold: 0.18 }) : null;
    observer?.observe(frame.current);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  async function toggle() {
    const video = clip.current;
    if (!video || !motion) return;
    if (phase === "playing" || phase === "loading") {
      video.pause();
      setPhase("paused");
      return;
    }

    claim(video);
    setPhase("loading");
    if (!video.hasAttribute("src")) {
      video.src = source + "/" + scene + ".mp4";
      setLoaded(true);
    } else if (video.ended) {
      video.currentTime = 0;
    }
    try {
      await video.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setPhase("unavailable");
    }
  }

  const visible = phase === "playing" || (phase === "paused" && decoded.current);
  const playing = phase === "playing" || phase === "loading";
  const label = playing ? "Pause scene" : phase === "ended" ? "Replay scene" : phase === "paused" ? "Resume scene" : primary ? "Play the opening" : "Play the floral scene";

  return (
    <figure ref={frame} className="cine-film" data-scene={scene} data-phase={phase} data-playing={visible}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={still} alt={primary ? "A sunlit stone arch, rose garden and fountain" : "Cream and blush roses against ornamental brass"}
        width={480} height={854} loading={primary ? "eager" : "lazy"} fetchPriority={primary ? "high" : "auto"} />
      {loaded && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="cine-final-frame" src={last} width={480} height={854} alt="" aria-hidden="true" />
      )}
      {motion && (
        <video ref={clip} muted playsInline preload="none" poster={still} aria-hidden="true"
          onPlaying={() => { decoded.current = true; setPhase("playing"); }}
          onPause={() => { if (!clip.current?.ended) setPhase((value) => value === "unavailable" ? value : "paused"); }}
          onEnded={() => setPhase("ended")}
          onError={() => setPhase("unavailable")} />
      )}
      <figcaption className="cine-scene-label"><span aria-hidden="true">{primary ? "I" : "II"}</span> {primary ? "The garden" : "In bloom"}</figcaption>
      {motion && phase !== "unavailable" && (
        <button className="cine-film-control" type="button" onClick={toggle}>
          {playing ? <Pause size={16} aria-hidden="true" /> : phase === "ended" ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {label}
        </button>
      )}
      <p className="sr-only" role="status">{phase === "unavailable" ? "The film is unavailable. You can still read the invitation." : ""}</p>
    </figure>
  );
}
