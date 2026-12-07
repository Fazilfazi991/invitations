"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type FilmName = "opening" | "closing";

export function StudioFilm({ film }: { film: FilmName }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [source, setSource] = useState("");
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const visible = useRef(false);
  const played = useRef(false);
  const userPaused = useRef(false);
  const poster = `/studio/motion/${film}-start.webp`;

  useEffect(() => {
    const element = frame.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const canPlay = () => !preference.matches && !network?.saveData && !["slow-2g", "2g"].includes(network?.effectiveType ?? "");
    const decide = () => {
      if (!canPlay()) {
        setSource("");
        setShowVideo(false);
        return;
      }
      if (visible.current && !document.hidden) {
        const compact = window.matchMedia("(max-width: 760px)").matches || network?.effectiveType === "3g";
        setSource(existing => existing || `/studio/motion/${film}${compact ? "-mobile" : ""}.mp4`);
        if (!played.current && !userPaused.current) void video.current?.play().catch(() => {});
      } else {
        video.current?.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      decide();
    }, { threshold: .22 });
    observer.observe(element);
    preference.addEventListener("change", decide);
    document.addEventListener("visibilitychange", decide);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", decide);
      document.removeEventListener("visibilitychange", decide);
    };
  }, [film]);

  useEffect(() => {
    if (source && visible.current && !document.hidden && !played.current && !userPaused.current) void video.current?.play().catch(() => {});
  }, [source]);

  function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      userPaused.current = true;
      player.pause();
    } else {
      userPaused.current = false;
      if (player.ended) {
        played.current = false;
        player.currentTime = 0;
      }
      void player.play().catch(() => {});
    }
  }

  return (
    <div className="studio-scene-media" ref={frame}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" width={960} height={540} loading={film === "opening" ? "eager" : "lazy"} fetchPriority={film === "opening" ? "high" : "low"} />
      {source && <video ref={video} src={source} poster={poster} muted playsInline preload="none" aria-hidden="true"
        data-ready={showVideo}
        onPlaying={event => {
          setPlaying(true);
          const player = event.currentTarget;
          const show = () => { if (!player.paused && player.readyState >= 2 && player.isConnected) setShowVideo(true); };
          if (typeof player.requestVideoFrameCallback === "function") player.requestVideoFrameCallback(show);
          else window.requestAnimationFrame(show);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => { played.current = true; setPlaying(false); }}
        onError={() => { setShowVideo(false); setPlaying(false); setUnavailable(true); }}
      />}
      {source && !unavailable && (
        <button className="studio-film-control" type="button" onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} ${film} film`}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
