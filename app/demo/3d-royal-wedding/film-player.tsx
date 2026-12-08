"use client";

import { useRef, useState } from "react";
import styles from "./royal.module.css";

export function FilmPlayer({ src, poster }: { src: string; poster: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const [opened, setOpened] = useState(false);
  const [failed, setFailed] = useState(false);

  async function play() {
    setOpened(true);
    if (!player.current) return;
    player.current.controls = true;
    try {
      await player.current.play();
    } catch {
      player.current.focus();
    }
  }

  return (
    <div className={styles.player}>
      <video ref={player} src={src} poster={poster} controls={opened} playsInline preload="none"
        tabIndex={opened ? 0 : -1} aria-label="Play Arjun and Ananya’s 3D invitation film" onError={() => setFailed(true)} />
      {!opened && !failed && (
        <button type="button" className={styles.playButton} onClick={play}>
          <span aria-hidden="true">▶</span> Watch invitation
        </button>
      )}
      {failed && <div role="status" className={styles.fail}>The player couldn’t load. <a href={src}>Open the film</a></div>}
    </div>
  );
}
