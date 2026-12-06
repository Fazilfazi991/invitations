"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import { assets } from "./details";

type PlayMode = "autoplay" | "gesture" | "return";

export function InvitationMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const wantsMusic = useRef(true);
  const request = useRef(0);
  const pending = useRef<PlayMode | null>(null);
  const resumeOnReturn = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [wanted, setWanted] = useState(true);
  const [failed, setFailed] = useState(false);

  const play = useCallback(async (mode: PlayMode) => {
    const player = audio.current;
    if (!player || !wantsMusic.current || document.hidden || !player.paused) return;
    if (pending.current && (mode !== "gesture" || pending.current === "gesture")) return;

    const id = ++request.current;
    pending.current = mode;
    player.volume = 0.38;
    try {
      await player.play();
      if (!wantsMusic.current || document.hidden) player.pause();
    } catch (error) {
      if (id === request.current && mode === "gesture" &&
          (!(error instanceof DOMException) || !["NotAllowedError", "AbortError"].includes(error.name))) {
        setFailed(true);
      }
    } finally {
      if (id === request.current) pending.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    wantsMusic.current = false;
    resumeOnReturn.current = false;
    setWanted(false);
    ++request.current;
    pending.current = null;
    audio.current?.pause();
  }, []);

  const requestPlay = useCallback(() => {
    wantsMusic.current = true;
    setWanted(true);
    setFailed(false);
    void play("gesture");
  }, [play]);

  useEffect(() => {
    void play("autoplay");
    const resume = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".ff-player")) return;
      if (event instanceof KeyboardEvent && !["Enter", " "].includes(event.key)) return;
      void play("gesture");
    };
    const onVisibility = () => {
      const player = audio.current;
      if (document.hidden) {
        if (player && !player.paused) {
          resumeOnReturn.current = wantsMusic.current;
          player.pause();
        }
      } else if (resumeOnReturn.current) {
        resumeOnReturn.current = false;
        void play("return");
      }
    };
    document.addEventListener("click", resume, true);
    document.addEventListener("keydown", resume, true);
    document.addEventListener("visibilitychange", onVisibility);
    const media = navigator.mediaSession;
    if (media) {
      try {
        media.setActionHandler("play", requestPlay);
        media.setActionHandler("pause", pause);
      } catch {
        // Some in-app browsers expose Media Session without supporting every action.
      }
    }
    return () => {
      document.removeEventListener("click", resume, true);
      document.removeEventListener("keydown", resume, true);
      document.removeEventListener("visibilitychange", onVisibility);
      if (media) {
        try {
          media.setActionHandler("play", null);
          media.setActionHandler("pause", null);
        } catch {
          // Optional platform media controls.
        }
      }
    };
  }, [pause, play, requestPlay]);

  return (
    <div className="ff-player">
      <audio ref={audio} src={assets + "/reel-wedding-audio.mp3"} preload="none" loop
        onPlaying={() => { setPlaying(true); setFailed(false); }}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      {failed && <span role="status">Music unavailable</span>}
      <button type="button" aria-label={playing ? "Pause music" : "Play music"}
        title={wanted && !playing && !failed ? "Music is ready to play" : undefined}
        onClick={() => playing ? pause() : requestPlay()}>
        {playing ? <Volume2 size={20} aria-hidden="true" /> : wanted && !failed
          ? <Music2 size={20} aria-hidden="true" />
          : <VolumeX size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
