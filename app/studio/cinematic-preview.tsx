"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { featuredInvitation } from "./featured-invitation";

export function CinematicPreview() {
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const inView = useRef(false);
  const playbackChoice = useRef<"automatic" | "play" | "pause">("automatic");
  const soundEnabled = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [audible, setAudible] = useState(false);

  function startVideo(player: HTMLVideoElement) {
    if (!player.hasAttribute("src")) player.src = featuredInvitation.video;
    void player.play().catch(() => {});
  }

  function playMusic(player: HTMLAudioElement) {
    void player.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      soundEnabled.current = false;
      setAudible(false);
    });
  }

  useEffect(() => {
    const frame = screen.current;
    const player = video.current;
    const soundtrack = music.current;
    if (!frame || !player || !soundtrack) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      const automatic = playbackChoice.current === "automatic" && !reducedMotion.matches;
      if (inView.current && !document.hidden && (automatic || playbackChoice.current === "play")) {
        startVideo(player);
      } else {
        player.pause();
        soundtrack.pause();
      }
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      inView.current = entry.intersectionRatio >= 0.2;
      syncPlayback();
    }, { threshold: 0.2 });
    observer?.observe(frame);
    if (!observer) inView.current = true;
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    function otherSound(event: Event) {
      if ((event as CustomEvent<HTMLVideoElement>).detail === player) return;
      soundEnabled.current = false;
      soundtrack?.pause();
      setAudible(false);
    }
    window.addEventListener("occazn:preview-sound", otherSound);
    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      window.removeEventListener("occazn:preview-sound", otherSound);
      player.pause();
      soundtrack.pause();
    };
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) {
      playbackChoice.current = "play";
      startVideo(player);
      if (soundEnabled.current && music.current) playMusic(music.current);
    } else {
      playbackChoice.current = "pause";
      player.pause();
      music.current?.pause();
    }
  }

  function toggleSound() {
    const player = video.current;
    const soundtrack = music.current;
    if (!player || !soundtrack) return;
    soundEnabled.current = !soundEnabled.current;
    setAudible(soundEnabled.current);
    if (!soundEnabled.current) {
      soundtrack.pause();
      return;
    }
    if (player.paused) {
      playbackChoice.current = "play";
      startVideo(player);
    }
    window.dispatchEvent(new CustomEvent("occazn:preview-sound", { detail: player }));
    playMusic(soundtrack);
  }

  return (
    <div className="studio-flagship-art">
      <div className="studio-flagship-stage">
        <div className="studio-flagship-halo" aria-hidden="true" data-studio-flagship-drift />
        <img className="studio-flagship-floral" src="/studio/floral-spray.webp" width={540} height={810} alt="" loading="lazy" decoding="async" data-studio-flagship-drift />
        <div className="studio-flagship-screen" ref={screen}>
          <img src={featuredInvitation.poster} width={540} height={960} alt={featuredInvitation.alt} loading="lazy" decoding="async" />
          <video
            ref={video}
            id="studio-cinematic-film"
            muted
            playsInline
            loop
            preload="none"
            aria-hidden="true"
            data-frame-ready={frameReady}
            onPlaying={(event) => {
              const player = event.currentTarget;
              if (document.hidden || (!inView.current && playbackChoice.current === "automatic")) {
                player.pause();
                return;
              }
              setPlaying(true);
              const reveal = () => { if (player.isConnected) setFrameReady(true); };
              if (typeof player.requestVideoFrameCallback === "function") player.requestVideoFrameCallback(reveal);
              else reveal();
              if (soundEnabled.current && music.current?.paused) playMusic(music.current);
            }}
            onPause={() => {
              setPlaying(false);
              music.current?.pause();
            }}
            onError={(event) => {
              event.currentTarget.removeAttribute("src");
              setPlaying(false);
              setFrameReady(false);
              music.current?.pause();
            }}
          />
          <div className="studio-cinematic-controls" role="group" aria-label="Cinematic preview controls">
            <button type="button" onClick={togglePlayback} aria-controls="studio-cinematic-film" aria-label={playing ? "Pause cinematic preview" : "Play cinematic preview"}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button type="button" onClick={toggleSound} aria-controls="studio-cinematic-film" aria-label={audible ? "Mute cinematic preview" : "Unmute cinematic preview"}>
              {audible ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      <audio ref={music} src={featuredInvitation.music} preload="none" loop />
    </div>
  );
}
