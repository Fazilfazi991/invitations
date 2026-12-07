"use client";

import { CalendarPlus, MapPin, MessageCircle, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./guest-tools.module.css";

type GuestToolsProps = {
  title: string;
  starts: string;
  venue: string;
  location?: string;
  music?: string;
  opened?: boolean;
};

const cues: Record<string, readonly [frequency: number, end: number, duration: number]> = {
  page: [300, 95, .14],
  magic: [880, 1320, .32],
  bell: [659, 880, .45],
  door: [144, 72, .25],
  pop: [210, 80, .14],
  seal: [390, 120, .12],
  camera: [680, 160, .08],
};

const calendarDate = (value: number) => new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const calendarText = (value: string) => value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([;,])/g, "\\$1");

export function GuestTools({ title, starts, venue, location, music, opened = false }: GuestToolsProps) {
  const pathname = usePathname();
  const track = music || `/studio/collection/${pathname.split("/").filter(Boolean).at(-1)}/soundtrack.mp3`;
  const source = useRef<HTMLAudioElement>(null);
  const context = useRef<AudioContext | null>(null);
  const wanted = useRef(false);
  const usedOpeningGesture = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState<number>();
  const [response, setResponse] = useState<"yes" | "no">();
  const eventTime = new Date(starts).getTime();
  const left = now === undefined ? null : Math.max(0, Math.floor((eventTime - now) / 1000));
  const canonical = `https://occazn.com${pathname}`;

  useEffect(() => {
    const audio = source.current;
    const key = `occazn-demo-rsvp:${pathname}`;
    try {
      const saved = sessionStorage.getItem(key);
      if (saved === "yes" || saved === "no") setResponse(saved);
    } catch {}
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || !audio) return;
      const button = event.target.closest<HTMLElement>("[data-invitation-open], [data-invitation-sound]");
      if (!button) return;
      if (button.hasAttribute("data-invitation-open") && !usedOpeningGesture.current) {
        usedOpeningGesture.current = true;
        wanted.current = true;
        void audio.play().catch(() => {});
      }
      const cue = cues[button.dataset.invitationSound ?? ""];
      if (!wanted.current || !cue || typeof AudioContext !== "function") return;
      try {
        const player = context.current ?? new AudioContext();
        context.current = player;
        const [start, finish, duration] = cue;
        const moment = player.currentTime;
        const tone = player.createOscillator();
        const volume = player.createGain();
        tone.type = button.dataset.invitationSound === "page" ? "triangle" : "sine";
        tone.frequency.setValueAtTime(start, moment);
        tone.frequency.exponentialRampToValueAtTime(finish, moment + duration);
        volume.gain.setValueAtTime(.001, moment);
        volume.gain.exponentialRampToValueAtTime(.06, moment + .025);
        volume.gain.exponentialRampToValueAtTime(.001, moment + duration);
        tone.connect(volume).connect(player.destination);
        void player.resume().catch(() => {});
        tone.start(moment);
        tone.stop(moment + duration);
      } catch {}
    }
    function visibility() {
      if (document.hidden) audio?.pause();
      else if (wanted.current) void audio?.play().catch(() => {});
    }
    document.addEventListener("click", handleClick, true);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("visibilitychange", visibility);
      audio?.pause();
      if (context.current) void context.current.close().catch(() => {});
      context.current = null;
    };
  }, [pathname]);

  useEffect(() => {
    if (!opened || usedOpeningGesture.current) return;
    usedOpeningGesture.current = true;
    wanted.current = true;
    void source.current?.play().catch(() => {});
  }, [opened]);

  function toggleMusic() {
    const audio = source.current;
    if (!audio) return;
    wanted.current = audio.paused;
    if (audio.paused) void audio.play().catch(() => {});
    else audio.pause();
  }

  function downloadCalendar() {
    if (!Number.isFinite(eventTime)) return;
    const file = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Occazn//Invitation demo//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT", `UID:${pathname.replaceAll("/", "-")}@occazn.com`, `DTSTAMP:${calendarDate(Date.now())}`,
      `DTSTART:${calendarDate(eventTime)}`, `SUMMARY:${calendarText(title)}`,
      `LOCATION:${calendarText([venue, location].filter(Boolean).join(", "))}`, `URL:${canonical}`,
      "DESCRIPTION:This is a fictional Occazn showcase event.", "END:VEVENT", "END:VCALENDAR", "",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([file], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "occazn-invitation.ics";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function respond(answer: "yes" | "no") {
    setResponse(answer);
    try { sessionStorage.setItem(`occazn-demo-rsvp:${pathname}`, answer); } catch {}
  }

  return (
    <section className={styles.tools} aria-label="Guest information">
      {left !== null && Number.isFinite(left) && left > 0 && (
        <div className={styles.clock} role="timer" aria-label="Countdown to the celebration">
          {[
            [Math.floor(left / 86400), "Days"], [Math.floor(left / 3600) % 24, "Hours"],
            [Math.floor(left / 60) % 60, "Minutes"], [left % 60, "Seconds"],
          ].map(([value, unit]) => <span key={unit}><strong>{String(value).padStart(2, "0")}</strong>{unit}</span>)}
        </div>
      )}
      <div className={styles.actions}>
        {location && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`} target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden /> Map of {location}</a>}
        <button type="button" onClick={downloadCalendar}><CalendarPlus size={17} aria-hidden /> Add to calendar</button>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${title} · An Occazn invitation preview ${canonical}`)}`} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden /> Share on WhatsApp</a>
      </div>
      <div className={styles.rsvp}>
        <p>Try the RSVP</p>
        <div className={styles.actions}>
          <button type="button" aria-pressed={response === "yes"} onClick={() => respond("yes")}>Joyfully accept</button>
          <button type="button" aria-pressed={response === "no"} onClick={() => respond("no")}>Regretfully decline</button>
        </div>
        <small>This is a fictional celebration. Your RSVP stays in this tab.</small>
      </div>
      <audio ref={source} src={track} loop preload="none" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      <button className={styles.music} type="button" onClick={toggleMusic} aria-label={playing ? "Mute invitation music" : "Unmute invitation music"}>
        {playing ? <Volume2 size={20} aria-hidden /> : <VolumeX size={20} aria-hidden />}
      </button>
    </section>
  );
}
