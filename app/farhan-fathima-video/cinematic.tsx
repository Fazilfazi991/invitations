"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { InvitationMusic } from "../farhan-fathima/music";
import { useInvitationStory } from "../farhan-fathima/story";
import { assets } from "../farhan-fathima/details";

export function CinematicInvitation({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useInvitationStory(root, true);
  return (
    <>
      <main ref={root} className="ff-site ff-film">{children}</main>
      <InvitationMusic />
    </>
  );
}

export function FilmBackdrop() {
  const frame = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const manuallyPaused = useRef(false);

  useEffect(() => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (network?.saveData || network?.effectiveType?.includes("2g")) return;

    const update = () => setAllowed(!reduceMotion.matches);
    update();
    reduceMotion.addEventListener("change", update);
    return () => reduceMotion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = clip.current;
    const element = frame.current;
    if (!video || !element || !allowed || failed) return;

    const sync = (visible: boolean) => {
      if (visible && !document.hidden && !manuallyPaused.current) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    if (!window.IntersectionObserver) {
      sync(true);
      return;
    }
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync(visible);
    }, { threshold: 0.18 });
    observer.observe(element);
    const onVisibility = () => sync(visible);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      video.pause();
    };
  }, [allowed, failed]);

  function toggle() {
    const video = clip.current;
    if (!video) return;
    manuallyPaused.current = !video.paused;
    if (manuallyPaused.current) video.pause();
    else void video.play().catch(() => {});
  }

  return (
    <div ref={frame} className="ff-film-backdrop">
      {allowed && !failed && (
        <>
          <video ref={clip} className="ff-film-video" data-started={started}
            muted playsInline loop preload="none" aria-hidden="true"
            poster={assets + "/dusk-poster.webp"} src={assets + "/dusk-courtyard.mp4"}
            onPlaying={() => { setStarted(true); setPlaying(true); }}
            onPause={() => setPlaying(false)}
            onError={() => { setPlaying(false); setFailed(true); }}
          />
          <button type="button" className="ff-film-motion" aria-label={playing ? "Pause background film" : "Play background film"} onClick={toggle}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </>
      )}
    </div>
  );
}
