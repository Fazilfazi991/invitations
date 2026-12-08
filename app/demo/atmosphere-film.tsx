"use client";

import { useEffect, useRef, useState } from "react";

export function AtmosphereFilm({ invitation }: { invitation: "ruby-romance" | "birthday-magic" }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!player) return;
      if (!visible || document.hidden || motion.matches) {
        player.pause();
        if (motion.matches) setPlaying(false);
        return;
      }
      if (!player.hasAttribute("src")) player.src = `/invitations/${invitation}/atmosphere.mp4`;
      void player.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    observer.observe(player);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [invitation]);

  return <video ref={video} aria-hidden="true" muted playsInline loop preload="none"
    onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)}
    style={{
      position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
      objectPosition: "50% 56%", zIndex: -1, pointerEvents: "none",
      opacity: playing ? (invitation === "ruby-romance" ? .31 : .21) : 0,
    }} />;
}
