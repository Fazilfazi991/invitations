"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { InvitationMusic } from "../farhan-fathima/music";
import { useInvitationStory } from "../farhan-fathima/story";
import { assets } from "../farhan-fathima/details";

type Scene = "ivory-garden" | "ivory-bloom";
const Film = createContext<{ active: Scene | null; paused: boolean; toggle: () => void } | null>(null);

export function CinematicInvitation({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [supported, setSupported] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<Scene | null>(null);
  useInvitationStory(root, true);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const network = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };
    }).connection;
    const update = () => setSupported(
      "IntersectionObserver" in window
      && !media.matches
      && !network?.saveData
      && !["slow-2g", "2g", "3g"].includes(network?.effectiveType ?? "")
      && !(network?.downlink !== undefined && network.downlink > 0 && network.downlink < 1),
    );
    update();
    media.addEventListener("change", update);
    network?.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      network?.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || !supported) return;

    const panes = [...element.querySelectorAll<HTMLElement>("[data-film-scene]")];
    const visible = new Map<HTMLElement, number>();
    const sync = () => {
      let selected: Scene | null = null;
      let mostVisible = 0.24;
      if (!document.hidden) {
        for (const [pane, ratio] of visible) {
          const name = pane.dataset.filmScene;
          if ((name === "ivory-garden" || name === "ivory-bloom") && ratio >= mostVisible) {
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
    }, { threshold: [0, 0.24, 0.45, 0.65, 0.9, 1] });
    panes.forEach((pane) => observer.observe(pane));
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [supported]);

  return (
    <>
      <Film.Provider value={supported ? { active, paused, toggle: () => setPaused((value) => !value) } : null}>
        <main ref={root} className="ff-site ff-film">{children}</main>
      </Film.Provider>
      <InvitationMusic />
    </>
  );
}

function ScenePlayer({ scene, onFailure }: { scene: Scene; onFailure: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;

    // Assign the source after React has torn down any previous scene player.
    player.muted = true;
    player.src = assets + "/" + scene + ".mp4";
    void player.play().catch(() => {});
    return () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
  }, [scene]);

  return (
    <video className="ff-film-video" data-playing={playing} ref={video}
      aria-hidden="true" tabIndex={-1} muted playsInline loop preload="none"
      poster={assets + "/" + scene + "-poster.webp"}
      onPlaying={() => setPlaying(true)} onError={onFailure} />
  );
}

export function FilmScene({ scene, className, eager = false }: { scene: Scene; className?: string; eager?: boolean }) {
  const film = useContext(Film);
  const visible = film?.active === scene;
  const [failed, setFailed] = useState(false);

  return (
    <div className={["ff-film-scene", className].filter(Boolean).join(" ")} data-film-scene={scene}>
      {/* Width and height reserve a stable crop before the media arrives. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ff-film-poster" src={assets + "/" + scene + "-poster.webp"} alt="" width={480} height={854}
        decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
      {visible && !film.paused && !failed && <ScenePlayer scene={scene} onFailure={() => setFailed(true)} />}
      {visible && !failed && (
        <button className="ff-film-motion" type="button" aria-label={film.paused ? "Resume film motion" : "Pause film motion"} onClick={film.toggle}>
          {film.paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
