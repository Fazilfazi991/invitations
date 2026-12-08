"use client";

import { ArrowDownToLine, ArrowLeft, ArrowRight, Heart, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { media } from "./experience";
import styles from "./heaven.module.css";

const ceremony = Date.parse("2027-02-28T11:00:00+05:30");
const shareUrl = "https://wa.me/?text=" + encodeURIComponent("Join Joel and Anna in Heaven & Forever https://occazn.com/demo/christian-heaven-forever");
const memories = [
  { file: "album-meeting.webp", alt: "Illustration of Joel and Anna meeting in a flower garden", title: "The first hello", copy: "A summer afternoon in Kottayam. One shared umbrella, and a conversation we never wanted to end." },
  { file: "album-proposal.webp", alt: "Illustration of Joel proposing to Anna among evening garden lights", title: "The quiet yes", copy: "Under the garden lights, Joel asked a question we had both been carrying. Anna answered before he could finish." },
  { file: "album-wedding.webp", alt: "Illustration of the fictional couple in wedding attire", title: "The day we dreamed of", copy: "An aisle of white roses, a promise before God, and a day made more beautiful by the people who share it." },
] as const;

export function Pearls() {
  return <div className={styles.pearls} data-heaven-drift aria-hidden="true">
    {Array.from({ length: 8 }, (_, index) => <i key={index} />)}
  </div>;
}

export function Butterfly({ position }: { position: "left" | "right" }) {
  return <svg className={styles.butterfly} data-position={position} data-heaven-bloom aria-hidden="true" viewBox="0 0 58 46">
    <g stroke="#8580a4" strokeWidth="1.1" fill="#e5d5f3">
      <path d="M28 22C24 9 13 3 4 7c-5 8-1 16 9 17-9 1-12 8-6 13 4 3 15 0 21-10Z" />
      <path d="M30 22C34 9 45 3 54 7c5 8 1 16-9 17 9 1 12 8 6 13-4 3-15 0-21-10Z" />
    </g>
    <path d="M29 20v14m0-13c1-6 3-8 7-10m-7 10c-1-6-3-8-7-10M7 9c10 1 15 6 19 13m25-13c-10 1-15 6-19 13" stroke="#777093" strokeWidth="1.1" fill="none" />
  </svg>;
}

export function GardenArch() {
  return <svg className={styles.arch} aria-hidden="true" viewBox="0 0 400 436" preserveAspectRatio="none">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <path pathLength="1" data-heaven-line vectorEffect="non-scaling-stroke" d="M20 420V190C20 89 100 22 200 22s180 67 180 168v230H20Z" />
      <path pathLength="1" data-heaven-line vectorEffect="non-scaling-stroke" d="M29 410V189c0-92 77-158 171-158s171 66 171 158v221H29Z" />
      <path pathLength="1" data-heaven-line vectorEffect="non-scaling-stroke" d="M28 181C8 145 23 114 53 103c-38 32-7 48-16 69m305-69c30 11 45 42 25 78m-10-9c-9-21 22-37-16-69M182 27c4-9 9-13 18-16 9 3 14 7 18 16" />
    </g>
    <g data-heaven-bloom fill="#f8edf5" stroke="#a58bad" strokeWidth=".7">
      {[["36", "133"], ["51", "102"], ["347", "105"], ["365", "134"], ["175", "29"], ["226", "29"]].map(([x,y]) =>
        <g transform={`translate(${x} ${y})`} key={x}>
          <path d="M0-3C-3-15-13-10-9-4c-10-3-14 7-5 9-5 5 4 13 9 6 2 10 12 9 13 0 6 6 13-1 7-7 6-4 2-12-6-9 3-7-6-10-9 2Z" />
          <circle r="2.8" fill="#a890af" stroke="none" />
        </g>
      )}
    </g>
  </svg>;
}

export function Album() {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<{ index: number; direction: -1 | 1; key: number }>();
  const book = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef(0);
  const key = useRef(0);
  const chapter = memories[index];
  const id = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!book.current) return;
    const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (network?.saveData) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      for (const scene of memories.slice(1)) {
        const picture = new Image();
        picture.src = media + "/" + scene.file;
      }
      observer.disconnect();
    }, { rootMargin: "100px" });
    observer.observe(book.current);
    return () => observer.disconnect();
  }, []);

  function show(next: number) {
    if (next < 0 || next >= memories.length || next === index) return;
    window.clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTurn(undefined);
    else {
      setTurn({ index, direction: next > index ? 1 : -1, key: ++key.current });
      timer.current = window.setTimeout(() => setTurn(undefined), 640);
    }
    setIndex(next);
  }
  return (
    <section id="heaven-album" className={styles.albumScene} data-heaven-scene aria-labelledby={id} ref={book}>
      <div className={styles.sceneTitle}><h2 id={id}>Our beautiful moments</h2></div>
      <Butterfly position="left" /><Butterfly position="right" />
      <div className={styles.albumBook}>
        <div className={styles.albumPhoto}
          onPointerDown={event => { drag.current = { x: event.clientX, y: event.clientY }; }}
          onPointerCancel={() => { drag.current = null; }}
          onPointerUp={event => {
            const from = drag.current;
            drag.current = null;
            if (!from || Math.abs(event.clientX - from.x) < 42 || Math.abs(event.clientY - from.y) > Math.abs(event.clientX - from.x)) return;
            show(index + (event.clientX > from.x ? -1 : 1));
          }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media + "/" + chapter.file} alt={chapter.alt} width={720} height={850} loading="lazy" draggable={false} />
          {turn && <span key={turn.key} className={styles.albumTurn} data-direction={turn.direction} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media + "/" + memories[turn.index].file} alt="" width={720} height={850} draggable={false} />
          </span>}
        </div>
        <div className={styles.albumCopy} aria-live="polite" aria-atomic="true">
          <div key={index}><h3>{chapter.title}</h3><p>{chapter.copy}</p></div>
        </div>
      </div>
      <div className={styles.albumControls}>
        <button type="button" data-heaven-cue="paper" onClick={() => show(index - 1)} disabled={index === 0} aria-label="Previous album page"><ArrowLeft size={18} aria-hidden="true" /></button>
        <span aria-hidden="true">{index + 1} / {memories.length}</span>
        <button type="button" data-heaven-cue="paper" onClick={() => show(index + 1)} disabled={index === memories.length - 1} aria-label="Next album page"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </section>
  );
}

function Countdown() {
  const read = () => {
    const t = Math.max(0, Math.floor((ceremony - Date.now()) / 1000));
    return [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60];
  };
  const [values, setValues] = useState<number[]>();
  useEffect(() => {
    setValues(read());
    const interval = window.setInterval(() => setValues(read()), 1000);
    return () => window.clearInterval(interval);
  }, []);
  return <dl className={styles.countdown} aria-live="off" aria-label="Countdown to the wedding ceremony">
    {["Days", "Hours", "Minutes", "Seconds"].map((label, index) =>
      <div key={label}><dt>{label}</dt><dd>{values ? String(values[index]).padStart(2, "0") : "—"}</dd></div>,
    )}
  </dl>;
}

export function DateEnvelope() {
  const [opened, setOpened] = useState(false);
  const id = useId();
  return (
    <section id="heaven-date" className={styles.dateScene} data-heaven-scene aria-labelledby="heaven-date-title" data-envelope-open={opened}>
      <GardenArch /><Pearls />
      <div className={styles.sceneTitle}><h2 id="heaven-date-title">Save the date</h2></div>
      <div className={styles.dateObject}>
        <div className={styles.dateBlooms} aria-hidden="true">
          {["left", "right"].map(side => <svg key={side} data-side={side} viewBox="0 0 95 117">
            <path d="M33 113C27 69 36 41 72 21M34 100C59 87 72 51 73 25M38 83C30 63 26 58 11 52" fill="none" stroke="#92899a" strokeWidth="1.5" />
            {[[10,52],[42,67],[55,39],[72,20]].map(([x,y],index) =>
              <g key={x} transform={`translate(${x} ${y})`}>
                <path d="M0-3C-3-15-13-10-9-4c-10-3-14 7-5 9-5 5 4 13 9 6 2 10 12 9 13 0 6 6 13-1 7-7 6-4 2-12-6-9 3-7-6-10-9 2Z" fill={index % 2 ? "#fff8f2" : "#efcddf"} stroke="#b799b6" strokeWidth=".85" />
                <circle r="2.7" fill="#c5a0b8" />
              </g>,
            )}
          </svg>)}
        </div>
        <span className={styles.dateBacking} aria-hidden="true" />
        <div className={styles.dateCard} id={id} aria-hidden={!opened}>
          <Heart size={18} strokeWidth={1.35} aria-hidden="true" />
          <p>Sunday</p>
          <time dateTime="2027-02-28"><b>28</b> February 2027</time>
          <p>Kottayam, Kerala</p>
        </div>
        <span className={styles.dateFlap} aria-hidden="true" />
        <span className={styles.datePocket} aria-hidden="true" />
        <button type="button" className={styles.dateControl} aria-label={opened ? "Close the date envelope" : "Open the date envelope"} aria-controls={id} aria-expanded={opened}
          data-heaven-cue="chime" onClick={() => setOpened(value => !value)}>
          <span aria-hidden="true">J <em>&amp;</em> A</span>
        </button>
      </div>
      <div className={styles.dateDetails} inert={!opened}>
        <Countdown />
        <a className={styles.link} href="/demo/christian-heaven-forever/calendar.ics" download><ArrowDownToLine size={15} aria-hidden="true" /> Save both events to your calendar</a>
      </div>
    </section>
  );
}

export function SilkLetter() {
  return (
    <section id="heaven-letter" className={styles.letterScene} data-heaven-scene aria-labelledby="heaven-letter-title">
      <div className={styles.veils} aria-hidden="true"><i data-heaven-veil /><i data-heaven-veil-end /></div>
      <div className={styles.sceneTitle}><h2 id="heaven-letter-title">A letter for you</h2></div>
      <details className={styles.letter}>
        <summary data-heaven-cue="paper">
          <span className={styles.letterCover} aria-hidden="true">
            <i className={styles.letterFold} /><i className={styles.letterRibbon} />
            <span className={styles.letterSeal}>J &amp; A</span>
          </span>
          <span className={styles.letterClosed}>Untie the letter</span><span className={styles.letterOpened}>Fold the letter</span>
        </summary>
        <div className={styles.letterPaper}>
          <p>Dear friends and family,</p>
          <p>With grateful hearts and the blessings of our families, we invite you to share our wedding day. We would love to look down the aisle and see you there.</p>
          <dl className={styles.familyNames}>
            <div><dt>Joel Varghese</dt><dd>Son of Varghese and Lissy Mathew</dd><dd>Rosebank House, Kottayam</dd></div>
            <div><dt>Anna Joseph</dt><dd>Daughter of Joseph and Mariam Kuriakose</dd><dd>Ivory Grove, Kottayam</dd></div>
          </dl>
          <p className={styles.signoff}>With love,<br />Joel &amp; Anna</p>
        </div>
      </details>
    </section>
  );
}

export function Reply() {
  const [selection, setSelection] = useState<"yes" | "no">();
  const [saved, setSaved] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selection) setSaved(true);
  }
  return (
    <section className={styles.replyScene} data-heaven-scene aria-labelledby="heaven-rsvp">
      <GardenArch />
      <div className={styles.replyInner}>
        <h2 id="heaven-rsvp">Will you be there?</h2>
        <p>This is a sample RSVP. Your response stays on this page.</p>
        <form onSubmit={submit}>
          <fieldset>
            <legend className={styles.screenReader}>Attendance</legend>
            <label><input type="radio" required name="attendance" checked={selection === "yes"} onChange={() => { setSelection("yes"); setSaved(false); }} />Joyfully accept</label>
            <label><input type="radio" required name="attendance" checked={selection === "no"} onChange={() => { setSelection("no"); setSaved(false); }} />Regretfully decline</label>
          </fieldset>
          <button className={styles.action} type="submit">Confirm sample response</button>
          <p role="status" className={styles.replyStatus}>{saved ? (selection === "yes" ? "Thank you. We’ll save you a seat." : "Thank you for letting us know.") : ""}</p>
        </form>
        <a className={styles.link} href={shareUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> Share on WhatsApp</a>
      </div>
    </section>
  );
}

export function Directions() {
  return <a className={styles.link} href="https://www.google.com/maps/search/?api=1&query=Kottayam%2C%20Kerala" target="_blank" rel="noopener noreferrer">
    <MapPin size={16} aria-hidden="true" /> Explore Kottayam on Maps
  </a>;
}
