"use client";

import { ArrowDown, ArrowUpRight, BookOpenText, CalendarDays, Check, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { type CSSProperties, type FormEvent, useEffect, useId, useRef, useState } from "react";
import styles from "./sacred.module.css";

export const media = "/invitations/christian-sacred-promise";
export const motionQuery = "(prefers-reduced-motion: no-preference)";

const ceremonyTime = "2027-02-28T11:00:00+05:30";
const receptionTime = "2027-02-28T12:30:00+05:30";
const demoDate = "2027-02-28";
const directions = "https://www.google.com/maps/search/?api=1&query=Kottayam%2C+Kerala";
const canonical = "https://occazn.com/demo/christian-sacred-promise";

function calendarHref() {
  const entries = [
    { id: "ceremony", time: "20270228T053000Z", title: "Joel & Anna — Wedding ceremony", location: "St. Raphael’s Chapel, Rosebrook, Kottayam" },
    { id: "reception", time: "20270228T070000Z", title: "Joel & Anna — Wedding reception", location: "The Ivory Grove Hall, Kottayam" },
  ];
  const escapeIcs = (value: string) => value.replace(/[\\,;]/g, match => `\\${match}`);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Occazn//The Sacred Promise//EN", "CALSCALE:GREGORIAN",
    ...entries.flatMap(event => ["BEGIN:VEVENT", `UID:sacred-promise-${event.id}@occazn.com`, "DTSTAMP:20261208T000000Z",
      `DTSTART:${event.time}`, `SUMMARY:${escapeIcs(event.title)}`, `LOCATION:${escapeIcs(event.location)}`,
      "DESCRIPTION:Fictional wedding demonstration by Occazn.", "END:VEVENT"]), "END:VCALENDAR", ""].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

const share = `https://wa.me/?text=${encodeURIComponent(`Joel & Anna · The Sacred Promise\nSunday, 28 February 2027 · Kottayam, Kerala\n${canonical}`)}`;

export function GothicLine({ className = "" }: { className?: string }) {
  return <svg className={`${styles.gothicLine} ${className}`} viewBox="0 0 168 46" fill="none" aria-hidden="true">
    <path data-sacred-ink pathLength="1" d="M2 32h41c16 0 29-17 41-28 12 11 25 28 41 28h41M2 37h49c12 0 21-8 33-16 12 8 21 16 33 16h49M77 33l7 9 7-9M84 6v13M79 11h10" />
    <path d="M23 29l7 5-7 5-7-5Zm122 0 7 5-7 5-7-5Z" />
  </svg>;
}

function Botanical({ className = "" }: { className?: string }) {
  const petalId = useId();
  return <svg className={`${styles.botanical} ${className}`} viewBox="0 0 180 246" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id={petalId}><stop stopColor="#fff9eb" /><stop offset=".7" stopColor="#f1dfc5" /><stop offset="1" stopColor="#be9271" /></radialGradient>
    </defs>
    <path data-sacred-ink pathLength="1" d="M19 239C70 206 73 143 98 92c15-30 30-42 52-53M49 211c30 3 61-4 89-31M73 164c-4-27-12-46-34-62m61-25c-10-15-9-34 1-56" stroke="#9a784a" strokeWidth="1.3" />
    <g fill="#9a9a74" fillOpacity=".48" stroke="#7d7655" strokeWidth=".6">
      <path d="M54 203c-12-24-28-32-42-26 15 3 20 21 42 26ZM74 165c13-21 31-25 42-19-13 0-19 12-42 19ZM81 136c-15-5-29-19-29-31 15 6 27 25 29 31ZM108 92c18-22 39-28 47-25-10 3-17 23-47 25ZM109 196c1-14 11-26 25-28-4 12-12 20-25 28Z" />
    </g>
    {[[-1, 40, 94], [1, 145, 45], [1, 139, 176]].map(([sign, x, y], index) => <g key={index} transform={`translate(${x} ${y}) scale(${sign} 1)`}>
      <g data-sacred-bloom fill={`url(#${petalId})`} stroke="#af895d" strokeWidth=".52">
        <path d="M0-2C-19-18-8-29 3-16 11-30 22-22 15-8 30-5 24 7 10 8 13 23-1 22-5 10-21 12-25-4-9-7Z" />
        <path d="M0-2C-14-10-7-17 0-10 8-20 15-12 8-5 22-5 15 7 7 5 7 17-3 13-4 6-14 8-13 0 0-2Z" />
        <path d="M-5 1c4-3 7-6 11-3 3 4-6 11-11 3Z" fill="#bf9962" />
      </g>
    </g>)}
  </svg>;
}

export function Petals({ finale = false }: { finale?: boolean }) {
  return <div className={`${styles.petals} ${finale ? styles.finalePetals : ""}`} data-sacred-petals aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => <span key={i} style={{ "--petal": i } as CSSProperties}><i /></span>)}
  </div>;
}

export function SceneFilm({ file, enabled, className = "" }: { file: string; enabled: boolean; className?: string }) {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = film.current;
    if (!player || !enabled) return;
    const motion = matchMedia(motionQuery);
    let near = false;
    let visible = false;
    function sync() {
      if (!player) return;
      if (near && motion.matches && !player.hasAttribute("src")) player.src = `${media}/${file}`;
      if (visible && motion.matches && !document.hidden) void player.play().catch(() => {});
      else player.pause();
    }
    const preload = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; sync(); }, { rootMargin: "200px 0px" });
    const playback = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= .17; sync(); }, { threshold: .17 });
    preload.observe(player);
    playback.observe(player);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      preload.disconnect();
      playback.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [enabled, file]);

  return <video ref={film} className={`${styles.sceneFilm} ${className}`} preload="metadata" muted playsInline loop aria-hidden="true"
    onPlaying={event => { event.currentTarget.dataset.playing = "true"; }}
    onError={event => { delete event.currentTarget.dataset.playing; }} />;
}

export function SacredHero({ opened, titleRef }: { opened: boolean; titleRef: React.RefObject<HTMLHeadingElement | null> }) {
  return <section className={styles.hero} data-sacred-chapter aria-labelledby="sacred-title">
    <div className={styles.heroArt} aria-hidden="true">
      <div className={styles.heroPoster} data-sacred-depth />
      <SceneFilm file="hero-motion.mp4" enabled={opened} />
      <div className={styles.stainedLight} data-sacred-prism />
    </div>
    <Petals />
    <div className={styles.heroFrame} aria-hidden="true" />
    <div className={styles.heroWords}>
      <GothicLine />
      <p className={styles.eyebrow}>Together with our families</p>
      <h1 id="sacred-title" ref={titleRef} tabIndex={-1}><span>Joel</span> <em>&amp;</em> <span>Anna</span></h1>
      <p><time dateTime={demoDate}>Sunday, 28 February 2027</time></p>
      <a href="#sacred-promise" aria-label="Continue to a promise before God"><ArrowDown size={17} aria-hidden="true" /></a>
    </div>
  </section>;
}

export function BibleChapter({ sound }: { sound: () => void }) {
  const [opened, setOpened] = useState(false);
  return <section id="sacred-promise" className={`${styles.chapter} ${styles.bibleChapter}`} data-sacred-chapter aria-labelledby="sacred-promise-title">
    <div className={styles.readingLight} data-sacred-prism aria-hidden="true" />
    <Botanical className={styles.bookFlowers} />
    <div className={styles.chapterHeading}>
      <GothicLine />
      <h2 id="sacred-promise-title">A promise before God</h2>
    </div>
    <div className={styles.altar} data-bible-open={opened}>
      <div className={styles.altarCloth} aria-hidden="true" />
      <div className={styles.candles} aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <div className={styles.bibleStage}>
        <div className={styles.bibleVolume}>
          <div className={styles.biblePageLeft} aria-hidden="true"><GothicLine /><span>✧</span></div>
          <div id="sacred-verse" className={styles.biblePageRight} aria-hidden={!opened}>
            <blockquote>“Therefore what God has joined together, let no one separate.”</blockquote>
            <cite>Mark 10:9 · NIV</cite>
          </div>
          <div className={styles.bibleLeaf} aria-hidden="true" />
          <div className={styles.bibleCover} aria-hidden="true">
            <div className={styles.bibleFront}><BookOpenText size={31} strokeWidth={1} /><span>Holy Bible</span><GothicLine /></div>
            <div className={styles.bibleInside}><GothicLine /></div>
          </div>
        </div>
        <button className={styles.bibleControl} type="button" aria-controls="sacred-verse" aria-expanded={opened}
          onClick={() => { if (!opened) sound(); setOpened(!opened); }}>
          <span>{opened ? "Close the Bible" : "Open the Bible"}</span>
        </button>
      </div>
    </div>
    <p className={styles.translationCredit}>Holy Bible, New International Version®, NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.® Used by permission. All rights reserved worldwide.</p>
  </section>;
}

function Countdown() {
  const [time, setTime] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setTime(Math.max(0, Math.floor((Date.parse(ceremonyTime) - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const parts = time === null ? ["–", "–", "–", "–"]
    : [Math.floor(time / 86400), Math.floor(time / 3600) % 24, Math.floor(time / 60) % 60, time % 60];
  return <div className={styles.countdown} role="timer" aria-label="Time until the wedding ceremony" aria-live="off">
    {["Days", "Hours", "Minutes", "Seconds"].map((part, i) => <span key={part}><strong>{String(parts[i]).padStart(time === null ? 1 : 2, "0")}</strong>{part}</span>)}
  </div>;
}

export function RingChapter({ sound }: { sound: () => void }) {
  const [opened, setOpened] = useState(false);
  return <section className={`${styles.chapter} ${styles.ringChapter}`} data-sacred-chapter aria-labelledby="sacred-ring-title">
    <div className={styles.ringSilk} data-sacred-silk aria-hidden="true" />
    <Botanical className={styles.ringFlowers} />
    <div className={styles.chapterHeading}><GothicLine /><h2 id="sacred-ring-title">Save our date</h2></div>
    <div className={styles.ringStage} data-rings-open={opened}>
      <div className={styles.ringBox}>
        <div className={styles.ringBoxVelvet} aria-hidden="true" />
        <time id="sacred-date-insert" className={styles.dateInsert} aria-hidden={!opened} dateTime={demoDate}>
          <small>Sunday</small><strong>28</strong><span>February 2027</span>
        </time>
        <div className={styles.ringPair} aria-hidden="true"><i /><i /></div>
        <div className={styles.ringBoxFront} aria-hidden="true"><GothicLine /></div>
        <div className={styles.ringBoxLid} aria-hidden="true"><GothicLine /></div>
        <span className={styles.ringLatch} aria-hidden="true"><Sparkles size={19} strokeWidth={1.05} /></span>
      </div>
      {opened && <div className={styles.ringSparks} aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--spark": i } as CSSProperties} />)}</div>}
      <button className={styles.ringControl} type="button" aria-controls="sacred-date-insert" aria-expanded={opened}
        onClick={() => { if (!opened) sound(); setOpened(!opened); }}>
        <span>{opened ? "Close the ring box" : "Reveal the wedding rings"}</span>
      </button>
    </div>
    <Countdown />
    <a href={calendarHref()} download="Joel-and-Anna-Wedding.ics" className={styles.paperAction}><CalendarDays size={16} aria-hidden="true" /> Add to calendar</a>
  </section>;
}

export function FamilyChapter() {
  return <section className={`${styles.chapter} ${styles.familyChapter}`} data-sacred-chapter aria-labelledby="sacred-family-title">
    <div className={styles.familyMural} data-sacred-depth aria-hidden="true" />
    <div className={styles.chapterHeading}><GothicLine /><h2 id="sacred-family-title">Together with our families</h2></div>
    <div className={styles.familyPanel}>
      <Botanical className={styles.familyLeft} /><Botanical className={styles.familyRight} />
      <section aria-labelledby="sacred-joel">
        <p className={styles.eyebrow}>The groom</p>
        <h3 id="sacred-joel"><span data-sacred-signature>Joel</span><small>Varghese</small></h3>
        <p>Son of Varghese and Lissy Mathew</p>
        <address>Rosebank House, Kottayam</address>
      </section>
      <section aria-labelledby="sacred-anna">
        <p className={styles.eyebrow}>The bride</p>
        <h3 id="sacred-anna"><span data-sacred-signature>Anna</span><small>Joseph</small></h3>
        <p>Daughter of Joseph and Mariam Kuriakose</p>
        <address>Ivory Grove, Kottayam</address>
      </section>
    </div>
  </section>;
}

export function CelebrationChapters({ opened }: { opened: boolean }) {
  return <>
    <section className={styles.ceremonyChapter} data-sacred-chapter aria-labelledby="sacred-ceremony-title">
      <div className={styles.ceremonyArt} aria-hidden="true">
        <div className={styles.ceremonyPoster} data-sacred-depth />
        <SceneFilm file="ceremony.mp4" enabled={opened} />
        <div className={styles.stainedLight} data-sacred-prism />
        <Petals />
      </div>
      <div className={styles.eventWords}>
        <GothicLine />
        <h2 id="sacred-ceremony-title">Wedding ceremony</h2>
        <p className={styles.eventTime}><time dateTime={ceremonyTime}>11:00 AM</time></p>
        <p>St. Raphael’s Chapel</p>
        <p>Rosebrook, Kottayam</p>
        <a className={styles.darkAction} href={directions} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" /> View Kottayam on Maps <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>
    </section>
    <section className={`${styles.chapter} ${styles.receptionChapter}`} data-sacred-chapter aria-labelledby="sacred-reception-title">
      <div className={styles.receptionSilk} data-sacred-silk aria-hidden="true" />
      <div className={styles.receptionArt} data-sacred-depth aria-hidden="true" />
      <Botanical className={styles.receptionFlowers} />
      <div className={styles.receptionWords}>
        <GothicLine />
        <h2 id="sacred-reception-title">Wedding reception</h2>
        <p className={styles.eventTime}><time dateTime={receptionTime}>12:30 PM</time> onwards</p>
        <p>The Ivory Grove Hall</p>
        <p>Kottayam, Kerala</p>
        <small>Fictional venues for this demonstration.</small>
      </div>
    </section>
  </>;
}

export function RsvpChapter() {
  const [choice, setChoice] = useState<"yes" | "no" | null>(null);
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (choice) setSent(true);
  }
  return <section className={`${styles.chapter} ${styles.rsvpChapter}`} data-sacred-chapter aria-labelledby="sacred-rsvp-title">
    <Botanical className={styles.rsvpFlowers} />
    <div className={styles.rsvpPaper}>
      <GothicLine />
      <h2 id="sacred-rsvp-title">Will you join us?</h2>
      <p>Try a sample reply for Joel and Anna.</p>
      {sent ? <div className={styles.rsvpFeedback} role="status">
        <Check size={19} aria-hidden="true" /> {choice === "yes" ? "You selected “Joyfully accept.”" : "You selected “Regretfully decline.”"}
        <button type="button" className={styles.textAction} onClick={() => setSent(false)}>Change sample response</button>
      </div> : <form onSubmit={submit}>
        <fieldset>
          <legend className={styles.srOnly}>Can you attend?</legend>
          <label><input type="radio" name="sacred-rsvp" value="yes" checked={choice === "yes"} onChange={() => setChoice("yes")} required /> Joyfully accept</label>
          <label><input type="radio" name="sacred-rsvp" value="no" checked={choice === "no"} onChange={() => setChoice("no")} /> Regretfully decline</label>
        </fieldset>
        <button type="submit" className={styles.paperAction}>Confirm sample response</button>
      </form>}
      <small>This sample stays on this page.</small>
    </div>
  </section>;
}

export function Finale({ opened }: { opened: boolean }) {
  return <footer className={styles.finaleChapter} data-sacred-chapter data-sacred-finale aria-labelledby="sacred-finale-title">
    <div className={styles.finalePoster} data-sacred-depth aria-hidden="true" />
    <SceneFilm file="finale.mp4" enabled={opened} className={styles.finaleFilm} />
    <Petals finale />
    <div className={styles.finaleWords}>
      <GothicLine />
      <p>We hope you’ll share our joy.</p>
      <h2 id="sacred-finale-title" data-sacred-signature>Joel &amp; Anna</h2>
      <p>May the day be filled with love and all of God’s blessings.</p>
      <a href={share} className={styles.darkAction} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /> Share on WhatsApp</a>
      <small>Fictional wedding invitation by Occazn.</small>
    </div>
  </footer>;
}
