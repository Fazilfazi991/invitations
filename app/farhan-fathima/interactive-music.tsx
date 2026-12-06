"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { assets } from "./details";

export function InteractiveMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const pending = useRef(false);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [failed, setFailed] = useState(false);

  async function play() {
    const player = audio.current;
    if (!player || !wanted.current || !player.paused || pending.current) return;
    pending.current = true;
    player.volume = 0.38;
    try {
      await player.play();
      if (!wanted.current) player.pause();
    } catch (error) {
      if (!(error instanceof DOMException && ["NotAllowedError", "AbortError"].includes(error.name))) {
        setFailed(true);
      }
    } finally {
      pending.current = false;
    }
  }

  useEffect(() => {
    // Keep play() inside the trusted click, before the opening awaits GSAP.
    const startOnOpen = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(".ff-gate-button")) void play();
    };
    document.addEventListener("click", startOnOpen, true);
    return () => document.removeEventListener("click", startOnOpen, true);
  }, []);

  function toggle() {
    if (playing) {
      wanted.current = false;
      setEnabled(false);
      audio.current?.pause();
    } else {
      wanted.current = true;
      setEnabled(true);
      setFailed(false);
      void play();
    }
  }

  return (
    <div className="ff-player">
      <audio ref={audio} src={assets + "/ivory-garden-prelude.mp3"} preload="none" loop
        onPlaying={() => { setPlaying(true); setFailed(false); }}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      {failed && <span role="status">Music unavailable</span>}
      <button type="button" aria-label={playing ? "Pause music" : "Play music"}
        title={enabled && !playing && !failed ? "Music starts when the invitation opens" : undefined}
        onClick={toggle}>
        {enabled && !failed ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
