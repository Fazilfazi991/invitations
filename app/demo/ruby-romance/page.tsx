import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { AtmosphereFilm } from "../atmosphere-film";
import { RubyExperience, WeddingCountdown, WeddingRsvp } from "./experience";
import { DateJewelleryBox, LetterEnvelope, RoseGarden, RubySceneMotion } from "./scenes";
import styles from "./scenes.module.css";

const assets = "/invitations/ruby-romance";
const invitationUrl = "https://occazn.com/demo/ruby-romance";
const shareUrl = "https://wa.me/?text=" + encodeURIComponent("Aditya & Meera’s wedding invitation\n" + invitationUrl);
const weddingDate = "2027-02-21";
const chapters = [
  {
    name: "One more candle",
    image: "story-first.webp",
    alt: "Aditya and Meera sharing a quiet moment by candlelight",
    text: "We met at a friend’s dinner and kept talking until the last candle went out.",
  },
  {
    name: "A table for two",
    image: "story-second.webp",
    alt: "Aditya and Meera together in a rose garden",
    text: "Soon, a long dinner became our favourite way to make an ordinary day feel like an occasion.",
  },
];
const events = [
  { title: "Wedding ceremony", time: "10:30 AM", dateTime: weddingDate + "T10:30:00+05:30", description: "Vows and a wedding lunch with our families." },
  { title: "Reception", time: "6:30 PM", dateTime: weddingDate + "T18:30:00+05:30", description: "Dinner, music and a dance under the candlelight." },
];

export const metadata: Metadata = {
  title: "Aditya & Meera · The Ruby Romance | Occazn",
  description: "Blow a little ruby glitter away and step inside Aditya and Meera’s wedding invitation.",
  alternates: { canonical: invitationUrl },
  openGraph: {
    title: "Aditya & Meera · The Ruby Romance",
    description: "A ruby-red wedding invitation by Occazn.",
    images: [{ url: "https://occazn.com" + assets + "/hero.webp", alt: "A rose-framed wedding stage illuminated by candlelight" }],
  },
};

function Flourish() {
  return (
    <svg className={styles.flourish} viewBox="0 0 180 29" width="144" height="24" fill="none" aria-hidden="true">
      <path data-scene-ink pathLength="1" d="M3 19c33-11 43-11 68-2 9 3 15-4 19-12 4 8 10 15 19 12 25-9 35-9 68 2M33 17c9-8 23-7 32-2m82 2c-9-8-23-7-32-2M90 12l4 6-4 6-4-6z" stroke="currentColor"/>
      <path data-scene-ink pathLength="1" d="M13 17c3-6 3-9-2-12m156 12c-3-6-3-9 2-12M53 17c-3 3-5 6-4 9m78-9c3 3 5 6 4 9" stroke="currentColor" strokeWidth=".8"/>
    </svg>
  );
}

function Petals() {
  return <div className={styles.petals} aria-hidden="true">
    {Array.from({ length: 9 }, (_, index) => <span key={index}><i data-scene-petal /></span>)}
  </div>;
}

function Silk() {
  return <div className={styles.silk} aria-hidden="true"><i data-scene-silk /><i data-scene-silk /></div>;
}

function GoldGlints() {
  return <div className={styles.goldGlints} aria-hidden="true">
    {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
  </div>;
}

function Arch() {
  return <svg className={styles.arch} viewBox="0 0 520 630" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path data-scene-ink pathLength="1" d="M11 616V242C11 144 41 92 100 64 146 40 229 34 260 12c31 22 114 28 160 52 59 28 89 80 89 178v374M18 616V244C18 152 50 99 104 72c48-24 119-26 156-51 37 25 108 27 156 51 54 27 86 80 86 172v372" />
    <path data-scene-ink pathLength="1" d="M11 604h29m-29-10h19m479 10h-29m29-10h-19M260 45l7 11-7 11-7-11 7-11Z" />
  </svg>;
}

export default function RubyRomance() {
  return (
    <RubyExperience>
      <div className={styles.scenes} data-ruby-scenes>
        <RubySceneMotion />
        <section className={styles.hero} data-ruby-scene aria-labelledby="ruby-names">
          <div className={styles.heroImage} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assets + "/hero.webp"} alt="" fetchPriority="high" data-scene-depth />
          </div>
          <Silk />
          <Petals />
          <GoldGlints />
          <div className={styles.heroType}>
            <Flourish />
            <p className={styles.eyebrow}>Together with our families</p>
            <h1 id="ruby-names" tabIndex={-1}><span>Aditya</span> <em>&amp;</em> <span>Meera</span></h1>
            <p className={styles.heroDate}><time dateTime={weddingDate}>Sunday, 21 February 2027</time></p>
            <a className={styles.scrollLink} href="#ruby-rose-garden" aria-label="Continue to the rose garden"><ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <RoseGarden petals={<Petals />} flourish={<Flourish />} />

        <section className={styles.story} data-ruby-scene aria-labelledby="ruby-story-title">
          <Silk />
          <header>
            <Flourish />
            <h2 id="ruby-story-title">Our love story</h2>
          </header>
          <div className={styles.storyThread} aria-hidden="true">
            <svg viewBox="0 0 360 650" fill="none" preserveAspectRatio="none">
              <path data-scene-ink pathLength="1" d="M191 2C235 69 56 77 74 179s242 88 208 231c-20 86-165 115-101 239" />
              <path data-scene-ink pathLength="1" d="M191 2C271 80 35 90 71 190s237 93 197 213c-20 61-165 146-87 246" />
            </svg>
          </div>
          <div className={styles.chapters}>
            {chapters.map(({ name, image, alt, text }, index) => (
              <article className={styles.chapter} key={name} data-ruby-scene>
                <figure className={styles.photograph} data-scene-photo>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={assets + "/" + image} alt={alt} width={640} height={800} loading="lazy" />
                </figure>
                <div className={styles.chapterWriting}>
                  <p className={styles.eyebrow}>Chapter {index + 1}</p>
                  <h3 data-scene-script>{name}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.dateScene} data-ruby-scene aria-labelledby="ruby-date-title">
          <Silk />
          <Flourish />
          <h2 id="ruby-date-title">Save the date</h2>
          <DateJewelleryBox />
          <WeddingCountdown />
        </section>

        <section className={styles.letterScene} id="ruby-letter" data-ruby-scene aria-labelledby="ruby-letter-title">
          <Silk />
          <Petals />
          <Flourish />
          <h2 id="ruby-letter-title">A letter from our hearts</h2>
          <LetterEnvelope />
        </section>

        <section className={styles.celebrations} data-ruby-scene aria-labelledby="ruby-programme-title">
          <div className={styles.celebrationArt} data-scene-depth aria-hidden="true" />
          <div className={styles.celebrationArch}>
            <Arch />
            <div className={styles.families}>
              <p className={styles.eyebrow}>Together with our families</p>
              <div className={styles.familyPair}>
                <div><h3>Aditya Rao</h3><p>Son of Anil and Nandita Rao</p></div>
                <div><h3>Meera Menon</h3><p>Daughter of Vivek and Anjali Menon</p></div>
              </div>
            </div>
            <Flourish />
            <h2 id="ruby-programme-title">The wedding day</h2>
            <ol className={styles.itinerary}>
              {events.map(({ title, time, dateTime, description }) => <li key={title}>
                <time dateTime={dateTime}>{time} IST</time>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>)}
            </ol>
            <div className={styles.venue}>
              <MapPin size={16} aria-hidden="true" />
              <h3>The Emberglass Conservatory</h3>
              <p>14 Lantern Court, Rosefield Gardens, Kochi</p>
              <small>Fictional venue and address for this demo.</small>
            </div>
          </div>
        </section>

        <WeddingRsvp />

        <footer className={styles.finale} data-ruby-scene aria-label="From Aditya and Meera">
          <div className={styles.finaleArt} data-scene-depth aria-hidden="true" />
          <AtmosphereFilm invitation="ruby-romance" />
          <Silk />
          <Petals />
          <GoldGlints />
          <div className={styles.finaleCurtains} aria-hidden="true">
            <i data-scene-curtain="left" /><i data-scene-curtain="right" />
          </div>
          <div className={styles.finaleText}>
            <Flourish />
            <p>We’ll save you a seat.</p>
            <strong data-scene-script>Aditya &amp; Meera</strong>
            <div className={styles.closingLinks}>
              <a href={shareUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp <MessageCircle size={15} aria-hidden="true" /></a>
              <a href="/#creations">Explore invitations by Occazn <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </footer>
      </div>
    </RubyExperience>
  );
}
