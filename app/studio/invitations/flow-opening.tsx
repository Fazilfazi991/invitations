"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./flow-opening.module.css";

export function FlowOpening({ active, path, className }: { active: boolean; path: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!active || !player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (network?.saveData) return;
    const timer = window.setTimeout(() => {
      if (player.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        player.pause();
        setDone(true);
      }
    }, 2300);
    player.poster = `${path}/flow-start.webp`;
    player.src = `${path}/flow-opening.mp4`;
    void player.play().catch(() => setDone(true));
    return () => {
      window.clearTimeout(timer);
      player.pause();
    };
  }, [active, path]);

  function finish() {
    video.current?.pause();
    setDone(true);
  }

  return (
    <div className={`${styles.scene} ${className ?? ""}`} data-studio-flow-scene data-visible={active && visible && !done}>
      <video ref={video} muted playsInline preload="none" aria-hidden="true"
        onPlaying={(event) => {
          const player = event.currentTarget;
          if (typeof player.requestVideoFrameCallback === "function") player.requestVideoFrameCallback(() => setVisible(true));
          else setVisible(true);
        }}
        onError={finish}
        onEnded={finish}
      />
      {active && visible && !done && <button type="button" onClick={finish}>Skip film</button>}
    </div>
  );
}
