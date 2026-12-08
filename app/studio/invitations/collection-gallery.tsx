"use client";

import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { invitationCategories, invitationLibrary } from "./library";
import styles from "./collection-gallery.module.css";

function CollectionPreview({ slug, assetPath, alt, title }: { slug: string; assetPath?: string; alt: string; title: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(false);
  const path = assetPath ?? `/studio/collection/${slug}`;

  useEffect(() => {
    const screen = stage.current;
    const film = video.current;
    if (!screen || !film || typeof IntersectionObserver === "undefined") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function playback() {
      if (!film) return;
      if (!visible || document.hidden || motion.matches) {
        film.pause();
        if (!film.muted) { film.muted = true; setSound(false); }
        return;
      }
      if (!film.hasAttribute("src")) film.src = `${path}/preview.mp4`;
      void film.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      playback();
    }, { threshold: .5 });
    function otherSound(event: Event) {
      if ((event as CustomEvent<HTMLVideoElement>).detail === film) return;
      if (film && !film.muted) { film.muted = true; setSound(false); }
    }
    observer.observe(screen);
    document.addEventListener("visibilitychange", playback);
    motion.addEventListener("change", playback);
    window.addEventListener("occazn:preview-sound", otherSound);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", playback);
      motion.removeEventListener("change", playback);
      window.removeEventListener("occazn:preview-sound", otherSound);
      film.pause();
    };
  }, [path]);

  function toggleSound() {
    const film = video.current;
    if (!film) return;
    const unmute = film.muted;
    if (unmute) window.dispatchEvent(new CustomEvent("occazn:preview-sound", { detail: film }));
    film.muted = !unmute;
    setSound(unmute);
  }

  return (
    <div className={styles.media} ref={stage}>
      <img src={`${path}/${assetPath ? "opening" : "cover"}.webp`} alt={alt} width={540} height={960} loading="lazy" decoding="async" />
        <video ref={video} muted={!sound} playsInline loop preload="none" aria-hidden="true" data-ready={ready}
          onPlaying={(event) => {
            const film = event.currentTarget;
            if (typeof film.requestVideoFrameCallback === "function") film.requestVideoFrameCallback(() => setReady(true));
            else setReady(true);
          }}
          onError={() => setReady(false)} />
      {ready && <button type="button" onClick={toggleSound} className={styles.audio} aria-label={`${sound ? "Mute" : "Unmute"} ${title} preview`}>
        {sound ? <Volume2 size={17} aria-hidden /> : <VolumeX size={17} aria-hidden />}
      </button>}
    </div>
  );
}

export function CollectionGallery({ readySlugs }: { readySlugs: readonly string[] }) {
  const [category, setCategory] = useState<(typeof invitationCategories)[number]>("All Invitations");
  const items = invitationLibrary.filter(item => readySlugs.includes(item.slug) && (
    category === "All Invitations" || item.categories.some(group => group === category)
  ));
  return (
    <section className={styles.collection} aria-labelledby="studio-collection-title">
      <header className={styles.heading}>
        <h3 id="studio-collection-title">The invitation collection</h3>
        <p>Explore a different world for every celebration.</p>
      </header>
      <div className={styles.filters} role="group" aria-label="Filter invitations by occasion">
        {invitationCategories.map(group => (
          <button key={group} type="button" aria-pressed={category === group} onClick={() => setCategory(group)}>{group}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} invitations</p>
      <ul className={styles.gallery} data-studio-collection-grid>
        {items.map(item => <li className={styles.card} key={item.slug}>
          <CollectionPreview {...item} />
          <div className={styles.copy}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <Link href={item.href ?? `/creations/${item.slug}`} prefetch={false} aria-label={`Experience the Invitation · ${item.title}`}>
              Experience the Invitation <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </li>)}
      </ul>
      {items.length === 0 && <p className={styles.empty}>Explore all invitations to see the current collection.</p>}
    </section>
  );
}
