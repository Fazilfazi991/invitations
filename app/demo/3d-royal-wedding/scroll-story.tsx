"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./royal.module.css";

export function ScrollStory({ children, score }: { children: ReactNode; score: string }) {
  const story = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [motion, setMotion] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [music, setMusic] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(preference.matches);
    apply();
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const root = story.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const allowMotion = motion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    const videos = sections.map(section => section.querySelector<HTMLVideoElement>("[data-scene-video]"));
    const ratios = new Map<HTMLElement, number>();
    let active = -1;

    const show = () => {
      const visible = sections.map((section, index) => ({ index, ratio: ratios.get(section) ?? 0 }));
      const best = visible.sort((a, b) => b.ratio - a.ratio)[0];
      const next = !document.hidden && best && best.ratio >= 0.17 ? best.index : -1;
      if (active === next) return;
      active = next;
      sections.forEach((section, index) => {
        const current = index === next;
        const video = videos[index];
        section.dataset.current = String(current);
        if (current) section.dataset.visited = "true";
        if (!video) return;
        if (!current || !allowMotion) {
          video.pause();
          video.closest<HTMLElement>("[data-scene-frame]")?.removeAttribute("data-playing");
          return;
        }
        if (!video.hasAttribute("src") && video.dataset.src) video.src = video.dataset.src;
        video.muted = true;
        void video.play().catch(() => { /* The still image remains if autoplay is blocked. */ });
      });
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => ratios.set(entry.target as HTMLElement, entry.intersectionRatio));
      show();
    }, { threshold: [0, .17, .3, .45, .6, .8, 1] });

    const playing = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) {
        const video = event.target;
        if (!video.hasAttribute("data-scene-video")) {
          if (video.closest("[data-full-film]")) audio.current?.pause();
          return;
        }
        if (video.closest<HTMLElement>("[data-chapter]")?.dataset.current === "true" && allowMotion) {
          video.closest<HTMLElement>("[data-scene-frame]")?.setAttribute("data-playing", "true");
        } else video.pause();
      }
    };
    const onError = (event: Event) => {
      if (event.target instanceof HTMLVideoElement)
        event.target.closest<HTMLElement>("[data-scene-frame]")?.removeAttribute("data-playing");
    };
    root.addEventListener("playing", playing, true);
    root.addEventListener("error", onError, true);
    document.addEventListener("visibilitychange", show);
    sections.forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      root.removeEventListener("playing", playing, true);
      root.removeEventListener("error", onError, true);
      document.removeEventListener("visibilitychange", show);
      sections.forEach((section, index) => {
        videos[index]?.pause();
        section.removeAttribute("data-current");
        section.querySelector("[data-scene-frame]")?.removeAttribute("data-playing");
      });
    };
  }, [motion, reduced]);

  async function toggleMusic() {
    const track = audio.current;
    if (!track) return;
    if (!track.paused) {
      track.pause();
      return;
    }
    story.current?.querySelector<HTMLVideoElement>("[data-full-film] video")?.pause();
    try { await track.play(); } catch { setMusic(false); }
  }

  return (
    <div ref={story} data-royal-story className={styles.story}>
      {children}
      <div className={styles.controls} aria-label="Invitation playback settings">
        <audio ref={audio} src={score} loop preload="none" onPlay={() => setMusic(true)} onPause={() => setMusic(false)} onError={() => setMusic(false)} />
        <button type="button" aria-pressed={music} onClick={toggleMusic}>
          <span aria-hidden="true">♫</span> Music {music ? "on" : "off"}
        </button>
        {!reduced && <button type="button" aria-pressed={!motion} onClick={() => setMotion(value => !value)}>
          {motion ? "Pause scenes" : "Resume scenes"}
        </button>}
      </div>
    </div>
  );
}
