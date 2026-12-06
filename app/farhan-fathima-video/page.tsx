import { QuranVerse } from "../farhan-fathima/verse";
import type { Metadata } from "next";
import { CalendarPlus, ChevronDown, MapPin } from "lucide-react";
import { assets, events, families, invitationUrl, nikkahStart } from "../farhan-fathima/details";
import { Countdown, ShareInvitation } from "../farhan-fathima/experience";
import { CinematicInvitation, FilmScene } from "./cinematic";
import "../farhan-fathima/invitation.css";
import "./film.css";

const url = invitationUrl + "-video";
const title = "Farhan & Fathima | An Invitation in Bloom";
const description = "Join Farhan and Fathima for their Nikkah on 20 December and reception on 21 December 2026.";
const image = new URL(assets + "/ivory-garden-share.jpg", url).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: false, follow: false },
};

function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={"ff-film-rosette " + className} viewBox="0 0 60 60" fill="none">
      <path d="M30 2l5.7 14.4L50 10l-6.4 14.3L58 30l-14.4 5.7L50 50l-14.3-6.4L30 58l-5.7-14.4L10 50l6.4-14.3L2 30l14.4-5.7L10 10l14.3 6.4L30 2Z" stroke="currentColor" />
      <path d="M30 13l6.4 10.6L47 30l-10.6 6.4L30 47l-6.4-10.6L13 30l10.6-6.4L30 13Z" stroke="currentColor" />
      <circle cx="30" cy="30" r="4" stroke="currentColor" />
    </svg>
  );
}

function StarRule() {
  return <div className="ff-film-rule" data-ff-divider aria-hidden="true"><Rosette /></div>;
}

export default function VideoInvitation() {
  return (
    <CinematicInvitation>
      <header className="ff-film-hero ff-scene" aria-labelledby="ff-film-title">
        <div className="ff-film-hero-layout">
          <div className="ff-film-portico">
            <FilmScene scene="ivory-garden" eager />
          </div>
          <div className="ff-film-heading">
            <p className="ff-arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <p className="ff-film-label">Together with their families</p>
            <h1 id="ff-film-title"><span>Farhan</span><span className="ff-film-amp">&amp;</span><span>Fathima</span></h1>
            <StarRule />
            <time dateTime={nikkahStart}>20 December 2026</time>
            <p className="ff-film-intro">Request the pleasure of your company at the celebration of their marriage.</p>
            <a href="#ff-quran-verse" className="ff-film-explore">Explore the invitation <ChevronDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <QuranVerse />

      <section id="ff-film-events" className="ff-film-program ff-scene" data-ff-scene aria-labelledby="ff-film-program-title">
        <div className="ff-film-vellum">
          <StarRule />
          <h2 id="ff-film-program-title" data-ff-reveal>Our celebrations</h2>
          <div className="ff-film-program-grid">
            {events.map((event) => (
              <article className="ff-film-event" key={event.name} data-ff-reveal data-ff-panel aria-label={event.name}>
                <span className="ff-film-day" aria-hidden="true">{event.dateTime.slice(8, 10)}</span>
                <h3>{event.name}</h3>
                <time dateTime={event.dateTime}>{event.date}</time>
                {event.time && <p className="ff-film-event-time">{event.time}</p>}
                <div className="ff-film-address"><strong>{event.venue}</strong><p>{event.address}</p></div>
                <div className="ff-film-actions">
                  <a className="ff-button ff-button-primary" href={event.map} aria-label={`Get Directions to ${event.venue}`} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" />Get Directions</a>
                  <a className="ff-button" href={assets + "/" + event.calendar} download><CalendarPlus size={16} aria-hidden="true" />Add to calendar</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ff-film-interlude ff-scene" data-ff-scene aria-labelledby="ff-film-interlude-title">
        <div className="ff-film-interlude-layout">
          <div className="ff-film-interlude-arch">
            <FilmScene scene="ivory-bloom" />
          </div>
          <div className="ff-film-interlude-copy" data-ff-reveal>
            <StarRule />
            <h2 id="ff-film-interlude-title">It would mean so much to share this day with you.</h2>
          </div>
        </div>
      </section>

      <Countdown />

      <section className="ff-film-families ff-scene" data-ff-scene aria-labelledby="ff-film-family-title">
        <div className="ff-film-family-folio">
          <div className="ff-film-family-art" data-ff-bloom aria-hidden="true" />
          <div className="ff-film-family-copy">
            <StarRule />
            <h2 id="ff-film-family-title" data-ff-reveal>With their families</h2>
            <div className="ff-film-family-entries">
            {families.map((person) => (
              <div key={person.name} className="ff-film-family-entry" data-ff-reveal>
                <p className="ff-film-label">{person.role}</p>
                <h3>{person.name}</h3>
                <p>{person.parents}</p>
                {"address" in person && <p>{person.address}</p>}
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="ff-film-finale ff-scene" data-ff-scene>
        <div className="ff-film-finale-art" data-ff-parallax aria-hidden="true" />
        <div className="ff-film-finale-note" data-ff-reveal>
          <StarRule />
          <h2>With love and duas</h2>
          <p>May Allah fill our marriage with mercy, love, and barakah. We would be honoured to celebrate with you and grateful for your duas.</p>
          <p className="ff-film-signature">Farhan &amp; Fathima</p>
          <ShareInvitation url={url} />
        </div>
      </footer>
    </CinematicInvitation>
  );
}
