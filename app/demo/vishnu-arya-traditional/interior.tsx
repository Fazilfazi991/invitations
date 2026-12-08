"use client";

import { ArrowLeft, ArrowRight, CalendarDays, Flower2, MapPin } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import styles from "./interior.module.css";

const media = "/invitations/vishnu-arya/traditional";
const weddingDay = "2027-02-14";
const ceremonyTime = Date.parse(`${weddingDay}T11:00:00+05:30`);
const photographs = [
  { image: "album-onam.webp", alt: "Vishnu and Arya arranging an Onam pookalam", year: "2019", title: "A first hello", note: "They met while helping to lay a pookalam at a college Onam celebration. Vishnu stayed to help Arya finish the last ring of flowers." },
  { image: "album-courtyard.webp", alt: "Vishnu and Arya taking a walk through a Kerala courtyard", year: "2022", title: "A story of their own", note: "Calls between busy days turned into Sunday walks and a shared habit of saving each other a book to read." },
  { image: "album-sundays.webp", alt: "Vishnu and Arya sharing tea in a Kerala courtyard", year: "2026", title: "The quiet yes", note: "Over tea in a familiar courtyard, they decided that the everyday life they had made together was the one they wanted to keep." },
] as const;

export function Garlands({ className }: { className?: string }) {
  return (
    <div className={`${styles.garland} ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 488 89" preserveAspectRatio="xMidYMin meet">
        <path data-tr-ornament d="M2 9Q121 111 244 10Q367 111 486 9" pathLength="1" />
        <path data-tr-ornament d="M3 10Q120 120 244 10Q369 120 485 10" pathLength="1" />
        <g data-tr-jasmine>
          {Array.from({ length: 38 }, (_, index) => {
            const x = 10 + index * 12.65;
            const t = x < 244 ? x / 244 : (x - 244) / 244;
            const y = 8 + 218 * t * (1 - t);
            return <g key={index} transform={`translate(${x} ${y}) rotate(${(t - .5) * 52})`}><ellipse cx="-2.5" cy="2" rx="3.5" ry="6.3" /><ellipse cx="2.5" cy="3.9" rx="3.25" ry="6" /><circle cy="1" r="1.08" /></g>;
          })}
          {[7, 244, 481].map(x => <g key={x} transform={`translate(${x} 11)`}><path d="M0 0v58" /><ellipse cy="33" rx="4.5" ry="9" /><ellipse cy="46" rx="4" ry="9" /><ellipse cy="57" rx="3.4" ry="8" /><circle cy="68" r="2.6" /></g>)}
        </g>
      </svg>
    </div>
  );
}

export function Lamp({ className }: { className?: string }) {
  const metal = useId();
  return <svg className={`${styles.lamp} ${className ?? ""}`} viewBox="0 0 72 117" aria-hidden="true">
    <defs>
      <linearGradient id={metal}><stop stopColor="#684129" /><stop offset=".26" stopColor="#c18b46" /><stop offset=".54" stopColor="#efd193" /><stop offset=".72" stopColor="#b57c3e" /><stop offset="1" stopColor="#673d20" /></linearGradient>
    </defs>
    <g data-tr-light className={styles.flame}>
      <ellipse cx="36" cy="29" rx="19" ry="18" fill="#f1b353" opacity=".22" />
      <path d="M34 40c-13-1-14-10-7-18 4-5 7-10 7-16 8 9 13 16 12 23-1 7-5 11-12 11Z" fill="#ffc980" />
      <path d="M35 38c-7 0-7-6-2-12 2-3 4-7 4-10 4 6 6 10 5 15-1 4-3 7-7 7Z" fill="#fff5c1" />
    </g>
    <path d="M7 41h58l-9 10c-4 5-12 6-16 9l2 32c1 5 4 7 7 9l13 2 3 8H7l3-8 13-2c3-2 6-4 7-9l2-32c-4-3-12-4-16-9Z" fill={`url(#${metal})`} stroke="#8e5931" strokeWidth="1.4" />
    <path d="M9 44h54M27 55h18m-14 9h11M29 94h15m-21 8h26m-40 6h55" fill="none" stroke="#ffdb91" strokeOpacity=".75" strokeWidth="1.1" />
  </svg>;
}

export function Pookalam() {
  return (
    <svg className={styles.pookalam} viewBox="0 0 180 180" aria-hidden="true">
      <circle cx="90" cy="90" r="77" pathLength="1" data-tr-ornament />
      <circle cx="90" cy="90" r="62" pathLength="1" data-tr-ornament />
      <g data-tr-blossoms>{Array.from({ length: 16 }, (_, index) =>
        <g key={index} transform={`rotate(${index * 22.5} 90 90)`}><path d="M90 20q-12 16 0 29 12-13 0-29Z" fill={index % 2 ? "#bd7253" : "#e4b579"} /><path d="M90 49q-10 14 0 25 10-11 0-25Z" fill={index % 2 ? "#e4aa6f" : "#ab5b49"} /></g>,
      )}</g>
      <circle cx="90" cy="90" r="14" fill="#973f3e" /><circle cx="90" cy="90" r="6" fill="#edc790" />
    </svg>
  );
}

export function Border({ className }: { className?: string }) {
  return <svg className={`${styles.ornamentalBorder} ${className ?? ""}`} viewBox="0 0 400 420" preserveAspectRatio="none" aria-hidden="true">
    <path data-tr-ornament pathLength="1" vectorEffect="non-scaling-stroke" d="M18 403V112c0-61 53-92 116-92h132c63 0 116 31 116 92v291H18Zm9-9V113c0-54 49-84 107-84h132c58 0 107 30 107 84v281H27Z" />
    <path data-tr-ornament pathLength="1" vectorEffect="non-scaling-stroke" d="M200 15c-13-14-28-11-36 0 10-5 19-2 25 3m11-3c13-14 28-11 36 0-10-5-19-2-25 3M39 394q-5-23 12-23 7 0 6 7c-1 6-9 5-9 0m313 16q5-23-12-23-7 0-6 7c1 6 9 5 9 0" />
  </svg>;
}

export function FallingFlowers() {
  return <div aria-hidden="true" className={styles.fallingFlowers} data-tr-falling>
    {Array.from({ length: 8 }, (_, index) => <i key={index} />)}
  </div>;
}

export function StoryAlbum() {
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{ page: number; direction: 1 | -1; key: number }>();
  const scene = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const sequence = useRef(0);
  const current = photographs[page];
  const headingId = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const album = scene.current;
    const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!album || network?.saveData) return;
    const prefetch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      for (const memory of photographs.slice(1)) {
        const picture = new Image();
        picture.src = `${media}/${memory.image}`;
      }
      prefetch.disconnect();
    }, { rootMargin: "100px" });
    prefetch.observe(album);
    return () => prefetch.disconnect();
  }, []);

  function change(next: number) {
    if (next < 0 || next >= photographs.length || next === page) return;
    window.clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTurn(undefined);
    else {
      setTurn({ page, direction: next > page ? 1 : -1, key: ++sequence.current });
      timer.current = window.setTimeout(() => setTurn(undefined), 620);
    }
    setPage(next);
  }

  return (
    <section ref={scene} className={styles.albumScene} id="their-story" aria-labelledby={headingId} data-tr-chapter>
      <Garlands />
      <div className={styles.sceneHeading}>
        <h2 id={headingId}>Our beautiful<br />moments</h2>
      </div>
      <div className={styles.album}>
        <div className={styles.albumSpread}>
          <div className={styles.albumPicture}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${media}/${current.image}`} alt={current.alt} width={720} height={880} loading="lazy" />
            {turn && (
              <div key={turn.key} className={styles.turningLeaf} data-turn={turn.direction} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${media}/${photographs[turn.page].image}`} alt="" width={720} height={880} />
              </div>
            )}
          </div>
          <div className={styles.albumCopy} aria-live="polite" aria-atomic="true">
            <time dateTime={current.year}>{current.year}</time>
            <h3>{current.title}</h3>
            <p>{current.note}</p>
          </div>
        </div>
        <div className={styles.albumControls}>
          <button type="button" onClick={() => change(page - 1)} disabled={page === 0} aria-label="Previous album page"><ArrowLeft size={18} aria-hidden="true" /></button>
          <span aria-hidden="true">{page + 1} / {photographs.length}</span>
          <button type="button" onClick={() => change(page + 1)} disabled={page === photographs.length - 1} aria-label="Next album page"><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}

export function LotusGarden() {
  const [opened, setOpened] = useState(false);
  const [filmVisible, setFilmVisible] = useState(false);
  const [bloomComplete, setBloomComplete] = useState(false);
  const buttonId = useId();
  const video = useRef<HTMLVideoElement>(null);
  const watchdog = useRef(0);

  useEffect(() => () => window.clearTimeout(watchdog.current), []);

  function complete() {
    window.clearTimeout(watchdog.current);
    video.current?.pause();
    setBloomComplete(true);
    setFilmVisible(false);
  }

  function open() {
    if (opened) return;
    setOpened(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !video.current) {
      complete();
      return;
    }
    const film = video.current;
    film.src = `${media}/lotus-pond.mp4`;
    watchdog.current = window.setTimeout(complete, 1800);
    void film.play().catch(complete);
  }

  return (
    <section className={styles.lotusScene} aria-labelledby="traditional-lotus-title" data-tr-chapter data-bloom-complete={bloomComplete}>
      <div className={styles.lotusArt} aria-hidden="true" data-tr-depth>
        <video ref={video} muted playsInline preload="none" onPlaying={event => {
          window.clearTimeout(watchdog.current);
          const duration = event.currentTarget.duration;
          watchdog.current = window.setTimeout(complete, Number.isFinite(duration) ? duration * 1000 + 1000 : 8500);
          setFilmVisible(true);
        }} onEnded={complete} onError={complete} data-playing={filmVisible} />
      </div>
      <div className={styles.silkEdges} aria-hidden="true"><i data-tr-silk="left" /><i data-tr-silk="right" /></div>
      <FallingFlowers />
      <div className={styles.lotusContent}>
        <h2 id="traditional-lotus-title">Let love bloom.</h2>
        <button type="button" onClick={open} aria-disabled={opened} aria-expanded={opened} aria-controls={buttonId} className={styles.lotusButton} aria-label={opened ? "Lotus in bloom" : "Touch the lotus to bloom"}>
          <Flower2 size={19} aria-hidden="true" /> {opened ? "In bloom" : "Touch the lotus"}
        </button>
        <div className={styles.lotusNote} id={buttonId} aria-live="polite">
          {opened && <p>Through every season,<br />I’d choose you.</p>}
        </div>
      </div>
    </section>
  );
}

function countdown() {
  const seconds = Math.max(0, Math.floor((ceremonyTime - Date.now()) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}

function WeddingCountdown() {
  const [values, setValues] = useState<number[]>();
  useEffect(() => {
    const tick = () => setValues(countdown());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <dl className={styles.countdown} aria-label="Countdown to the wedding ceremony" aria-live="off" role="timer">
      {["Days", "Hours", "Minutes", "Seconds"].map((label, index) => (
        <div key={label}><dt>{label}</dt><dd>{values ? String(values[index]).padStart(2, "0") : "—"}</dd></div>
      ))}
    </dl>
  );
}

export function SaveTheDate() {
  const [marked, setMarked] = useState(false);
  return (
    <section className={styles.dateScene} id="wedding-date" aria-labelledby="traditional-date-title" data-tr-chapter>
      <Garlands />
      <Border />
      <div className={styles.dateContent}>
        <h2 id="traditional-date-title">Save the date</h2>
        <time dateTime={weddingDay}>Sunday, 14 February 2027</time>
        <div className={styles.calendar} data-marked={marked}>
          <p>February <span>2027</span></p>
          <div className={styles.calendarGrid} role="group" aria-label="February 2027">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(day => <span className={styles.weekDay} key={day}>{day}</span>)}
            {Array.from({ length: 28 }, (_, index) => index + 1).map(day => day === 14 ? (
              <button key={day} type="button" aria-label="Mark Sunday, 14 February 2027" aria-pressed={marked} onClick={() => setMarked(value => !value)} className={styles.weddingNumber}>
                <svg viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M22 3c5 0 5 6 8 7s8 0 10 4-4 6-4 9 5 7 3 11-7 2-10 3-3 5-7 5-5-5-9-6-8 0-10-4 3-6 3-10-4-6-2-10 7-2 10-3 3-6 8-6Z" /></svg>
                <span>14</span>
              </button>
            ) : <span key={day}>{day}</span>)}
          </div>
          <div className={styles.calendarPrompt} aria-live="polite">{marked ? "Our wedding day" : "Tap the 14th to mark our day"}</div>
        </div>
        <WeddingCountdown />
        <a className={styles.textLink} href="#ceremonies"><CalendarDays size={16} aria-hidden="true" /> Wedding programme</a>
      </div>
    </section>
  );
}

export function RibbonLetter() {
  return (
    <section className={styles.letterScene} id="wedding-letter" aria-labelledby="traditional-letter-title" data-tr-chapter>
      <Garlands />
      <div className={styles.letterInner}>
        <h2 id="traditional-letter-title">A letter for you</h2>
        <details className={styles.letter}>
          <summary>
            <span className={styles.envelope} aria-hidden="true">
              <i className={styles.envelopeFlap} /><i className={styles.ribbonBand} /><i className={styles.ribbonBow} />
              <svg className={styles.letterJasmine} viewBox="0 0 104 76" focusable="false">
                <path d="M14 70Q31 44 84 18M30 54L19 32m27 11 4-26m13 17 16 13" fill="none" stroke="#b48f5c" strokeWidth="1.1" />
                {[{x:22,y:30},{x:51,y:17},{x:80,y:18},{x:80,y:48}].map(({x,y}) => (
                  <g key={x + "-" + y} transform={`translate(${x} ${y})`}>
                    <path d="M0 0C-16-3-11-14-4-8-6-19 6-17 6-8c8-7 15 5 5 8 13 5 4 16-4 8-2 10-14 7-13-2-9 5-15-7-2-8Z" fill="#fff0cb" stroke="#c69a6d" strokeWidth=".55" />
                    <circle r="2" fill="#d4a667" />
                  </g>
                ))}
              </svg>
              <span className={styles.waxSeal}>V <span>&amp;</span> A</span>
            </span>
            <span className={styles.letterClosed}>Untie the ribbon</span><span className={styles.letterOpen}>Fold the letter</span>
          </summary>
          <div className={styles.letterPaper}>
            <p>Dear friends and family,</p>
            <p>Some of you have known us since childhood. Some of you met us only recently. All of you have a place in this day. We would love to look up from the ceremony and see your familiar faces around us.</p>
            <p>With love,<br /><em>Vishnu &amp; Arya</em></p>
          </div>
        </details>
      </div>
    </section>
  );
}

export function VenueAndRsvp() {
  const [response, setResponse] = useState<"accept" | "decline">();
  const [confirmed, setConfirmed] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (response) setConfirmed(true);
  }
  return (
    <section className={styles.venueScene} id="venue" aria-labelledby="traditional-venue" data-tr-chapter>
      <Border />
      <div className={styles.venueInner}>
        <MapPin size={24} strokeWidth={1.4} aria-hidden="true" />
        <h2 id="traditional-venue">Sree Lakshmi<br />Convention Centre</h2>
        <p>Thrissur, Kerala</p>
        <p className={styles.insetNote}>Fictional venue for this invitation demo.</p>
        <a className={styles.textLink} href="https://www.google.com/maps/search/?api=1&query=Thrissur%2C%20Kerala" target="_blank" rel="noopener noreferrer">Explore Thrissur on Maps</a>
        <form className={styles.rsvp} onSubmit={submit}>
          <h3>Can you join us?</h3>
          <p className={styles.insetNote}>This is a sample RSVP. Your response stays on this page.</p>
          <fieldset>
            <legend className={styles.screenReader}>Your reply</legend>
            <label><input name="attendance" type="radio" required value="accept" checked={response === "accept"} onChange={() => { setResponse("accept"); setConfirmed(false); }} />Joyfully accept</label>
            <label><input name="attendance" type="radio" required value="decline" checked={response === "decline"} onChange={() => { setResponse("decline"); setConfirmed(false); }} />Regretfully decline</label>
          </fieldset>
          <button type="submit">Confirm sample response</button>
          <p className={styles.replyStatus} role="status">{confirmed ? response === "accept" ? "Thank you. We’ll save you a seat." : "Thank you for letting us know." : ""}</p>
        </form>
      </div>
    </section>
  );
}

export function GardenFinale() {
  const video = useRef<HTMLVideoElement>(null);
  const [filmVisible, setFilmVisible] = useState(false);
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      if (!inView || document.hidden || motion.matches) {
        film.pause();
        return;
      }
      if (!film.hasAttribute("src")) film.src = `${media}/garden-finale.mp4`;
      void film.play().catch(() => setFilmVisible(false));
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: .15 });
    observer.observe(film);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      film.pause();
    };
  }, []);
  return (
    <footer className={styles.finale} data-tr-chapter>
      <div className={styles.finaleArt} aria-hidden="true" data-tr-depth>
        <video ref={video} muted loop playsInline preload="none" data-playing={filmVisible} onPlaying={() => setFilmVisible(true)} onError={() => setFilmVisible(false)} />
      </div>
      <div className={styles.silkEdges} aria-hidden="true"><i data-tr-silk="left" /><i data-tr-silk="right" /></div>
      <Garlands />
      <FallingFlowers />
      <div className={styles.finaleContent}>
        <Lamp />
        <h2>Thank you.</h2>
        <p>We look forward to seeing you in Thrissur.</p>
        <span>Vishnu &amp; Arya</span>
        <a href="/">Discover Occazn</a>
      </div>
    </footer>
  );
}
