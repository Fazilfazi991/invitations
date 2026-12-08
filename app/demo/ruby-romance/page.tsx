import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CalendarDays, Heart, MapPin, MessageCircle } from "lucide-react";
import { AtmosphereFilm } from "../atmosphere-film";
import { RubyExperience, WeddingCountdown, WeddingRsvp } from "./experience";
import styles from "./ruby.module.css";

const assets = "/invitations/ruby-romance";
const invitationUrl = "https://occazn.com/demo/ruby-romance";
const shareUrl = "https://wa.me/?text=" + encodeURIComponent("Aditya & Meera’s wedding invitation\n" + invitationUrl);
const weddingDate = "2027-02-21";
const venue = "The Emberglass Conservatory";
const events = [
  { title: "Wedding ceremony", time: "10:30 AM", dateTime: weddingDate + "T10:30:00+05:30", description: "Join us as we exchange vows, followed by lunch with our families." },
  { title: "Reception", time: "6:30 PM", dateTime: weddingDate + "T18:30:00+05:30", description: "Return for dinner, music and a dance or two under the candlelight." },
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

function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 29" width="144" height="24" fill="none" aria-hidden="true">
      <path data-ruby-etched d="M3 19c33-11 43-11 68-2 9 3 15-4 19-12 4 8 10 15 19 12 25-9 35-9 68 2M33 17c9-8 23-7 32-2m82 2c-9-8-23-7-32-2M90 12l4 6-4 6-4-6z" stroke="currentColor" strokeWidth="1"/>
      <path data-ruby-etched d="M13 17c3-6 3-9-2-12m156 12c-3-6-3-9 2-12M53 17c-3 3-5 6-4 9m78-9c3 3 5 6 4 9" stroke="currentColor" strokeWidth=".8"/>
    </svg>
  );
}

function Petals() {
  return <div className={styles.petals} data-ruby-petals aria-hidden="true">
    {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
  </div>;
}

function WeddingCalendar() {
  return (
    <details className={styles.calendar}>
      <summary className={styles.calendarSummary} data-ruby-date-toggle>
        <CalendarDays size={17} aria-hidden="true" />
        <span className={styles.dateClosed}>Reveal the date</span>
        <span className={styles.dateOpen}>Hide the date</span>
      </summary>
      <div className={styles.calendarInside}>
        <p>February <span>2027</span></p>
        <table aria-label="February 2027. The wedding is on Sunday the 21st.">
          <thead><tr>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => <th scope="col" key={day}>{day}</th>)}</tr></thead>
          <tbody>{[0, 1, 2, 3].map(week => <tr key={week}>
            {[1, 2, 3, 4, 5, 6, 7].map(day => {
              const number = week * 7 + day;
              return <td key={day}>{number === 21 ? <time dateTime={weddingDate} className={styles.markedDate}>21<span className={styles.srOnly}>, wedding day</span></time> : number}</td>;
            })}
          </tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

export default function RubyRomance() {
  return (
    <RubyExperience>
      <section className={styles.hero} aria-labelledby="ruby-names">
        <div className={styles.heroImage} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets + "/hero.webp"} alt="" fetchPriority="high" />
        </div>
        <Petals />
        <div className={styles.heroText}>
          <Flourish className={styles.heroFlourish} />
          <h1 id="ruby-names" tabIndex={-1}>Aditya <em>&amp;</em> Meera</h1>
          <p><time dateTime={weddingDate}>Sunday, 21 February 2027</time></p>
          <a className={styles.scrollLink} href="#ruby-letter" aria-label="Scroll to the love letter"><ArrowDown size={19} aria-hidden="true" /></a>
        </div>
      </section>

      <section className={styles.letterSection} id="ruby-letter" aria-labelledby="ruby-letter-title">
        <div className={styles.silk} data-ruby-silk aria-hidden="true" />
        <div className={styles.chapterWrap}>
          <Flourish className={styles.flourish} />
          <h2 id="ruby-letter-title">A letter from us</h2>
          <details className={styles.letter} data-ruby-letter>
            <summary data-ruby-letter-toggle>
              <span className={styles.envelopeFlap} aria-hidden="true" />
              <span className={styles.waxSeal} aria-hidden="true"><Heart size={25} strokeWidth={1.3} /></span>
              <span className={styles.letterClosed}>Break the seal</span>
              <span className={styles.letterOpen}>Fold the letter</span>
            </summary>
            <div className={styles.letterPaper}>
              <p>Dear family and friends,</p>
              <p>We met at a friend’s dinner and were still talking when the last candle went out. Years later, the evenings we remember best are still the ones spent around a table with the people we love.</p>
              <p>We would love for you to be at ours as we begin our marriage.</p>
              <span>Aditya &amp; Meera</span>
            </div>
          </details>
        </div>
      </section>

      <section className={styles.families} aria-labelledby="ruby-families-title">
        <figure className={styles.portrait} data-ruby-portrait>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets + "/portrait.webp"} alt="Illustration of Aditya and Meera together in wedding attire" width={768} height={960} loading="lazy" />
        </figure>
        <div className={styles.familyText}>
          <Flourish className={styles.flourish} />
          <h2 id="ruby-families-title">Together with our families</h2>
          <div className={styles.familyPair}>
            <div><h3>Aditya</h3><p>Son of Anil and Nandita Rao</p></div>
            <div><h3>Meera</h3><p>Daughter of Vivek and Anjali Menon</p></div>
          </div>
        </div>
      </section>

      <section className={styles.dateSection} aria-labelledby="ruby-date-title">
        <div className={styles.dateFrame} data-ruby-border>
          <Flourish className={styles.flourish} />
          <h2 id="ruby-date-title">Save the date</h2>
          <WeddingCalendar />
          <WeddingCountdown />
        </div>
      </section>

      <section className={styles.programme} aria-labelledby="ruby-programme-title">
        <Flourish className={styles.flourish} />
        <h2 id="ruby-programme-title">The wedding day</h2>
        <ol className={styles.itinerary} data-ruby-itinerary>
          {events.map(({ title, time, dateTime, description }) => <li key={title}>
            <time dateTime={dateTime}>{time}<span>IST</span></time>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>)}
        </ol>
        <div className={styles.venue}>
          <MapPin size={17} aria-hidden="true" />
          <h3>{venue}</h3>
          <p>14 Lantern Court, Rosefield Gardens, Kochi</p>
          <small>Fictional venue and address for this invitation demo.</small>
        </div>
      </section>

      <WeddingRsvp />

      <footer className={styles.closing} aria-label="From Aditya and Meera">
        <AtmosphereFilm invitation="ruby-romance" />
        <Petals />
        <Flourish className={styles.flourish} />
        <p>We’ll save you a seat.</p>
        <strong>Aditya &amp; Meera</strong>
        <div className={styles.closingLinks}>
          <a href={shareUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp <MessageCircle size={15} aria-hidden="true" /></a>
          <a href="/#creations">Explore invitations by Occazn <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </RubyExperience>
  );
}
