"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link2, MessageCircle, Volume2, VolumeX } from "lucide-react";
import Cover from "./cover";
import { assets, invitationUrl, nikkahStart } from "./details";

const target = Date.parse(nikkahStart);
const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

export function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.ceil((target - Date.now()) / 1000)));
    update();
    const interval = window.setInterval(update, 250);
    return () => window.clearInterval(interval);
  }, []);

  const remaining = seconds === null ? [] : [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ];

  return (
    <section className="ff-countdown" aria-labelledby="ff-countdown-title">
      <div className="ff-wrap">
        <h2 id="ff-countdown-title" data-ff-reveal>Countdown to the Nikkah</h2>
        <div className="ff-count-items">
          {units.map((unit, index) => (
            <div key={unit}>
              <span className="ff-count-value">{remaining[index]?.toString().padStart(2, "0") ?? "–"}</span>
              <span className="ff-label">{unit}</span>
            </div>
          ))}
        </div>
        <p>{seconds === 0 ? "Thank you for keeping us in your duas." : "Sunday, 20 December 2026 · 11:00 AM IST"}</p>
      </div>
    </section>
  );
}

export function ShareInvitation() {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState(false);
  const text = "Together with their families, Farhan & Fathima invite you to celebrate their wedding. " + invitationUrl;

  async function copy() {
    try {
      await navigator.clipboard.writeText(invitationUrl);
      setManual(false);
      setStatus("Invitation link copied.");
    } catch {
      setManual(true);
      setStatus("Select the invitation link to copy it.");
    }
  }

  return (
    <div className="ff-share">
      <div className="ff-share-actions">
        <a className="ff-button" href={"https://wa.me/?text=" + encodeURIComponent(text)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />Share on WhatsApp</a>
        <button className="ff-button" type="button" onClick={copy}><Link2 size={17} aria-hidden="true" />Copy link</button>
      </div>
      {manual && <input aria-label="Invitation link" readOnly value={invitationUrl} onFocus={(event) => event.currentTarget.select()} />}
      <p className="ff-status" role="status">{status}</p>
    </div>
  );
}

export function InvitationExperience({ children }: { children: ReactNode }) {
  const [cover, setCover] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const main = useRef<HTMLElement>(null);
  const audioRequest = useRef(0);

  useEffect(() => {
    setCover(true);
  }, []);

  useEffect(() => {
    if (!cover) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = originalOverflow; };
  }, [cover]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (cover || preference.matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("ff-revealed");
        observer.unobserve(target);
      });
    }, { threshold: 0.15 });
    main.current?.querySelectorAll("[data-ff-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [cover]);

  function open() {
    setCover(false);
    requestAnimationFrame(() => document.getElementById("ff-title")?.focus({ preventScroll: true }));
  }

  async function toggleAudio() {
    const player = audio.current;
    if (!player) return;
    const request = ++audioRequest.current;
    if (!player.paused) {
      player.pause();
      return;
    }
    setAudioError(false);
    try {
      player.volume = 0.38;
      await player.play();
    } catch {
      if (request === audioRequest.current) setAudioError(true);
    }
  }

  return (
    <>
      <main ref={main} className="ff-site" inert={cover}>
        {children}
        <audio ref={audio} src={assets + "/garden-prelude.mp3"} preload="none" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true); }} />
        <div className="ff-player">
          {audioError && <span role="status">Music unavailable</span>}
          <button type="button" aria-label={playing ? "Pause music" : "Play music"} onClick={toggleAudio}>
            {playing ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          </button>
        </div>
      </main>
      {cover && <Cover onOpen={open} />}
    </>
  );
}
