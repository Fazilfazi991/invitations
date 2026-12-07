"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { ArrowDown, Check } from "lucide-react";
import type { DemoOpening as Opening } from "./collection";

export function DemoOpening({ opening, image, alt, initials }: { opening: Opening; image: string; alt: string; initials: string }) {
  const [opened, setOpened] = useState(false);
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (opened || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpened(true);
  }
  return (
    <div className="studio-demo-stage" data-opening={opening} data-open={opened}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="studio-demo-art" src={image} alt={alt} width={720} height={960} fetchPriority="high" />
      <div className="studio-demo-opening" aria-hidden="true">
        <span className="studio-demo-leaf studio-demo-leaf-a" />
        <span className="studio-demo-leaf studio-demo-leaf-b" />
        <span className="studio-demo-seal">{initials}</span>
      </div>
      <a className="studio-demo-open" href="#invitation-details" onClick={open}>
        {opened ? "Invitation details" : "Open invitation"} <ArrowDown size={15} aria-hidden="true" />
      </a>
    </div>
  );
}

const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

export function DemoCountdown({ date }: { date: string }) {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const target = Date.parse(date);
    const update = () => setSeconds(Math.max(0, Math.ceil((target - Date.now()) / 1000)));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [date]);

  if (seconds === 0) return <p className="studio-demo-countdown-label">Thank you for celebrating with us.</p>;

  const counts = seconds === null ? [] : [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ];

  return (
    <div className="studio-demo-countdown" aria-label="Sample wedding countdown">
      <p className="studio-demo-label">Counting down</p>
      <dl>
        {units.map((unit, index) => (
          <div key={unit}><dt>{unit}</dt><dd>{counts[index]?.toString().padStart(2, "0") ?? "–"}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export function DemoRsvp() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <section className="studio-demo-rsvp" aria-labelledby="sample-rsvp-title">
      <p className="studio-demo-label">A guest interaction</p>
      <h2 id="sample-rsvp-title">Try a sample RSVP</h2>
      <p>This is a demonstration. Responses stay on this page.</p>
      <div className="studio-demo-reply" role="group" aria-label="Sample RSVP options">
        <button type="button" aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>{answer === "yes" && <Check size={16} aria-hidden="true" />} Joyfully accept</button>
        <button type="button" aria-pressed={answer === "no"} onClick={() => setAnswer("no")}>{answer === "no" && <Check size={16} aria-hidden="true" />} Regretfully decline</button>
      </div>
      <p className="studio-demo-response" role="status">{answer ? "Sample response selected." : ""}</p>
    </section>
  );
}
