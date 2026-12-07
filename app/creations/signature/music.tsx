"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { assets } from "./details";

export function PreviewMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }

    setUnavailable(false);
    player.volume = 0.38;
    try {
      await player.play();
    } catch {
      setUnavailable(true);
    }
  }

  return (
    <div className="sig-player">
      <audio ref={audio} src={`${assets}/ivory-garden-prelude.mp3`} preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setUnavailable(true); }} />
      {unavailable && <span role="status">Music unavailable</span>}
      <button type="button" aria-label={playing ? "Pause music" : "Play music"} onClick={toggle}>
        {playing ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
