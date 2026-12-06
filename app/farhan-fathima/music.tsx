"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { assets } from "./details";

export function InvitationMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const wantsMusic = useRef(true);
  const attempt = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [wanted, setWanted] = useState(true);
  const [failed, setFailed] = useState(false);

  async function play(userInitiated = false) {
    const player = audio.current;
    if (!player || !wantsMusic.current || !player.paused) return;
    const next = ++attempt.current;
    player.volume = 0.38;
    try {
      await player.play();
      if (!wantsMusic.current) player.pause();
    } catch (error) {
      if (next === attempt.current && userInitiated && !(error instanceof DOMException && error.name === "NotAllowedError")) {
        setFailed(true);
      }
    }
  }

  useEffect(() => {
    void play();
    const resume = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".ff-player")) return;
      if (event instanceof KeyboardEvent && !["Enter", " "].includes(event.key)) return;
      void play();
    };
    document.addEventListener("click", resume, true);
    document.addEventListener("keydown", resume, true);
    return () => {
      document.removeEventListener("click", resume, true);
      document.removeEventListener("keydown", resume, true);
    };
  }, []);

  function toggle() {
    if (playing) {
      wantsMusic.current = false;
      setWanted(false);
      ++attempt.current;
      audio.current?.pause();
      return;
    }
    wantsMusic.current = true;
    setWanted(true);
    setFailed(false);
    void play(true);
  }

  return (
    <div className="ff-player">
      <audio ref={audio} src={assets + "/garden-prelude.mp3"} preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      {failed && <span role="status">Music unavailable</span>}
      <button type="button" aria-label={playing ? "Pause music" : "Play music"} onClick={toggle}
        title={wanted && !playing ? "Music will start when you interact" : undefined}>
        {wanted ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
