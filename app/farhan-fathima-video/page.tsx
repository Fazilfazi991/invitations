import type { Metadata } from "next";
import { CalendarPlus, ChevronDown, MapPin } from "lucide-react";
import { assets, events, families, invitationUrl, nikkahStart } from "../farhan-fathima/details";
import { Countdown, ShareInvitation } from "../farhan-fathima/experience";
import { CinematicInvitation, FilmBackdrop } from "./cinematic";
import "../farhan-fathima/invitation.css";
import "./film.css";

const url = invitationUrl + "-video";
const title = "Farhan & Fathima | A Courtyard at Dusk";
const description = "Join Farhan and Fathima for their Nikkah on 20 December and reception on 21 December 2026.";
const image = new URL(assets + "/film-share.jpg", url).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: false, follow: false },
};

function StarRule() {
  return <div className="ff-film-rule" data-ff-divider aria-hidden="true"><i /></div>;
}

export default function VideoInvitation() {
  return (
    <CinematicInvitation>
      <header className="ff-film-hero ff-scene" aria-labelledby="ff-film-title">
        <FilmBackdrop />
        <div className="ff-film-frame" aria-hidden="true" />
        <div className="ff-film-heading">
          <p className="ff-arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="ff-label">Together with their families</p>
          <h1 id="ff-film-title"><span>Farhan</span><span className="ff-film-amp">&amp;</span><span>Fathima</span></h1>
          <StarRule />
          <time dateTime={nikkahStart}>20 December 2026</time>
          <p className="ff-film-intro">Request the pleasure of your company at the celebration of their marriage.</p>
        </div>
        <a href="#ff-film-events" className="ff-film-explore ff-label">Wedding details <ChevronDown size={16} aria-hidden="true" /></a>
      </header>

      <section id="ff-film-events" className="ff-film-program ff-scene" data-ff-scene aria-labelledby="ff-film-program-title">
        <span data-ff-parallax className="ff-scene-art ff-film-paper-florals" aria-hidden="true" />
        <div className="ff-wrap">
          <StarRule />
          <h2 id="ff-film-program-title" data-ff-reveal>Our celebrations</h2>
          <div className="ff-film-program-grid">
            {events.map((event) => (
              <article className="ff-film-event" key={event.name} data-ff-reveal data-ff-panel aria-label={event.name}>
                <time dateTime={event.dateTime} aria-label={event.date}>{event.dateTime.slice(8, 10)} <span>December</span></time>
                <div className="ff-film-event-copy">
                  <h3>{event.name}</h3>
                  <p>{event.date}{event.time && <> · {event.time}</>}</p>
                  <p><strong>{event.venue}</strong><br />{event.address}</p>
                  <div className="ff-film-actions">
                    <a className="ff-button ff-button-primary" href={event.map} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" />{event.mapLabel}</a>
                    <a className="ff-button" href={assets + "/" + event.calendar} download><CalendarPlus size={16} aria-hidden="true" />Add to calendar</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Countdown />

      <section className="ff-film-families ff-scene" data-ff-scene aria-labelledby="ff-film-family-title">
        <div className="ff-wrap ff-film-family-folio">
          <div className="ff-film-family-art" data-ff-bloom aria-hidden="true" />
          <div className="ff-film-family-copy">
            <StarRule />
            <h2 id="ff-film-family-title" data-ff-reveal>With their families</h2>
            {families.map((person) => (
              <div key={person.name} className="ff-film-family-entry" data-ff-reveal>
                <p className="ff-label">{person.role}</p>
                <h3>{person.name}</h3>
                <p>{person.parents}</p>
                {"address" in person && <p>{person.address}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="ff-film-finale ff-scene" data-ff-scene>
        <span className="ff-scene-art ff-closing-art" data-ff-parallax aria-hidden="true" />
        <div className="ff-wrap" data-ff-reveal>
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
