"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link2, MessageCircle } from "lucide-react";
import Cover from "./cover";
import { PreviewMusic } from "./music";
import { useInvitationStory } from "./story";
import { couple, events, invitationUrl, weddingStart } from "./details";

const target = Date.parse(weddingStart);
const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

export function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.ceil((target - Date.now()) / 1000)));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const remaining = seconds === null ? [] : [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ];

  return (
    <section className="sig-countdown sig-scene" data-sig-scene aria-labelledby="sig-countdown-title">
      <span className="sig-scene-art sig-clock-art" data-sig-parallax aria-hidden="true" />
      <div className="sig-wrap">
        <h2 id="sig-countdown-title" data-sig-reveal>Countdown to the Nikkah</h2>
        <div className="sig-count-items">
          {units.map((unit, index) => (
            <div key={unit}>
              <span className="sig-count-value">{remaining[index]?.toString().padStart(2, "0") ?? "–"}</span>
              <span className="sig-label">{unit}</span>
            </div>
          ))}
        </div>
        <p>{seconds === 0 ? "Thank you for keeping us in your duas." : `${events[0].date} · ${events[0].time}`}</p>
      </div>
    </section>
  );
}

export function ShareInvitation() {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState(false);
  const text = `Experience ${couple}’s fictional wedding invitation from Occazn. ${invitationUrl}`;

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
    <div className="sig-share">
      <div className="sig-share-actions">
        <a className="sig-button" href={"https://wa.me/?text=" + encodeURIComponent(text)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />Share on WhatsApp</a>
        <button className="sig-button" type="button" onClick={copy}><Link2 size={17} aria-hidden="true" />Copy link</button>
      </div>
      {manual && <input aria-label="Invitation link" readOnly value={invitationUrl} onFocus={(event) => event.currentTarget.select()} />}
      <p className="sig-status" role="status">{status}</p>
    </div>
  );
}

export function InvitationExperience({ children }: { children: ReactNode }) {
  const [cover, setCover] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [opened, setOpened] = useState(false);
  const main = useRef<HTMLElement>(null);
  useInvitationStory(main, opened);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!cover || !mounted) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = originalOverflow; };
  }, [cover, mounted]);

  function open() {
    setCover(false);
    setOpened(true);
    requestAnimationFrame(() => document.getElementById("sig-title")?.focus({ preventScroll: true }));
  }

  return (
    <>
      <main ref={main} className="sig-site" inert={cover && mounted}>
        {children}
      </main>
      {cover && <Cover onOpen={open} pending={!mounted} contentRoot={main} />}
      {opened && <PreviewMusic />}
      <noscript><style>{".sig-gate { display: none; }"}</style></noscript>
    </>
  );
}
