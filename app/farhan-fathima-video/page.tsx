import type { Metadata } from "next";
import { ArrowDown, CalendarPlus, MapPin } from "lucide-react";
import { assets, events, families, invitationUrl, nikkahStart } from "../farhan-fathima/details";
import { ShareInvitation } from "../farhan-fathima/experience";
import { CinematicInvitation, FilmScene } from "./cinematic";
import "./film.css";
import "../farhan-fathima/invitation.css";

const url = invitationUrl + "-video";
const title = "Farhan & Fathima | A Pearl-Bound Promise";
const description = "A cinematic invitation to the wedding celebrations of Farhan and Fathima, 20 and 21 December 2026.";
const image = new URL("/invitations/farhan-fathima-video/royal-share.jpg", url).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: false, follow: false },
};

function PearlRule({ className = "" }: { className?: string }) {
  return (
    <div className={`ff-royal-rule ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 34" fill="none">
        <path d="M24 4v26M12 17h24M24 4c0 7-5 13-12 13 7 0 12 6 12 13 0-7 5-13 12-13C29 17 24 11 24 4Z" />
        <circle cx="24" cy="17" r="3" fill="currentColor" stroke="none" />
        <circle cx="6" cy="17" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="42" cy="17" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}

function Seal() {
  return <span className="ff-royal-seal" aria-hidden="true"><span>F</span><small>&amp;</small><span>F</span></span>;
}

function SaveTheDate() {
  return (
    <section className="ff-royal-keepsake ff-royal-save" aria-labelledby="ff-royal-save-title" data-film-reveal>
      <PearlRule />
      <h2 id="ff-royal-save-title">Save the date</h2>
      <details className="ff-royal-disclosure ff-royal-envelope">
        <summary>
          <span className="ff-royal-envelope-shell" aria-hidden="true">
            <span className="ff-royal-envelope-pocket" />
            <span className="ff-royal-envelope-flap" />
            <Seal />
          </span>
          <span className="ff-royal-disclosure-prompt">
            <span className="when-closed">Open the envelope</span><span className="when-open">Close the envelope</span>
          </span>
        </summary>
        <div className="ff-royal-date-slip">
          <PearlRule />
          <time dateTime={nikkahStart}><span>20</span> December 2026</time>
          <p>The day our families come together.</p>
        </div>
      </details>
    </section>
  );
}

function PersonalLetter() {
  return (
    <section className="ff-royal-keepsake ff-royal-letter" aria-labelledby="ff-royal-letter-title" data-film-reveal>
      <h2 id="ff-royal-letter-title">A letter for you</h2>
      <details className="ff-royal-disclosure ff-royal-letter-fold">
        <summary>
          <span className="ff-royal-letter-shell" aria-hidden="true">
            <span className="ff-royal-letter-ribbon" />
            <span className="ff-royal-letter-crease" />
            <Seal />
          </span>
          <span className="ff-royal-disclosure-prompt">
            <span className="when-closed">Unfold the letter</span><span className="when-open">Fold the letter</span>
          </span>
        </summary>
        <div className="ff-royal-letter-sheet">
          <p className="ff-royal-salutation">Assalamu alaikum,</p>
          <p>Together with our families, we request the pleasure of your company at the celebration of our marriage. It would mean so much to share this day with you.</p>
          <PearlRule />
          <div className="ff-royal-families">
            {families.map((person) => (
              <div key={person.name}>
                <h3>{person.name}</h3>
                <p>{person.parents}</p>
                {"address" in person && <p>{person.address}</p>}
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}

function Programme() {
  return (
    <section id="ff-film-events" className="ff-royal-programme" aria-labelledby="ff-royal-programme-title">
      <div className="ff-royal-programme-inner">
        <div className="ff-royal-programme-title" data-film-reveal>
          <PearlRule />
          <h2 id="ff-royal-programme-title">The celebrations</h2>
        </div>
        <div className="ff-royal-programme-leaves">
          {events.map((event) => (
            <article key={event.name} className="ff-royal-programme-leaf" aria-label={event.name} data-film-reveal>
              <p className="ff-royal-programme-day" aria-hidden="true">{event.dateTime.slice(8, 10)}</p>
              <h3>{event.name}</h3>
              <time dateTime={event.dateTime}>{event.date}</time>
              {event.time && <p className="ff-royal-event-time">{event.time}</p>}
              <div className="ff-royal-venue"><strong>{event.venue}</strong><p>{event.address}</p></div>
              <div className="ff-royal-event-actions">
                <a href={event.map} aria-label={`Get Directions to ${event.venue}`} target="_blank" rel="noopener noreferrer"><MapPin size={15} aria-hidden="true" />Get Directions</a>
                <a href={assets + "/" + event.calendar} download><CalendarPlus size={15} aria-hidden="true" />Add to calendar</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function VideoInvitation() {
  return (
    <CinematicInvitation>
      <header className="ff-royal-couple" aria-labelledby="ff-film-title">
        <div className="ff-royal-couple-film"><FilmScene scene="couple" eager /></div>
        <div className="ff-royal-couple-mask" aria-hidden="true" />
        <div className="ff-royal-couple-copy">
          <p className="ff-royal-arabic" dir="rtl" lang="ar" data-film-intro>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <h1 id="ff-film-title" tabIndex={-1} data-film-intro>
            <span>Farhan</span><span className="ff-royal-amp">&amp;</span><span>Fathima</span>
          </h1>
          <PearlRule />
          <p className="ff-royal-invite-line" data-film-intro>Together with their families, they invite you to celebrate their marriage.</p>
          <a className="ff-royal-continue" href="#ff-quran-verse"><ArrowDown size={19} aria-hidden="true" /><span className="sr-only">Continue to the verse</span></a>
        </div>
      </header>

      <section id="ff-quran-verse" className="ff-royal-verse" aria-labelledby="ff-royal-verse-title">
        <div className="ff-royal-verse-sash" aria-hidden="true" />
        <svg className="ff-royal-verse-silk" viewBox="0 0 720 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-film-verse-silk>
          <defs>
            <linearGradient id="ff-royal-silk" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#c7a878" stopOpacity="0" />
              <stop offset=".46" stopColor="#f6e5ca" stopOpacity=".9" />
              <stop offset=".64" stopColor="#c7a878" stopOpacity=".72" />
              <stop offset="1" stopColor="#e7cfac" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-58 44C99 119 175 111 202-24l30 1C191 142 112 158-58 87Z" fill="url(#ff-royal-silk)" />
          <path d="M782 388c-160-62-249-16-264 97l-31 1c22-144 114-192 295-143Z" fill="url(#ff-royal-silk)" />
          <path d="M-52 59C110 136 176 123 215-18M777 367c-169-56-241-16-276 120" fill="none" stroke="#a58455" strokeOpacity=".48" strokeWidth="1.15" />
        </svg>
        <div className="ff-royal-verse-copy" data-film-reveal>
          <h2 id="ff-royal-verse-title" className="sr-only">Qur’an 78:8</h2>
          <PearlRule />
          <blockquote>
            <p className="ff-royal-verse-arabic" lang="ar" dir="rtl">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
            <p className="ff-royal-translation">“And We created you in pairs.”</p>
            <cite>Qur’an 78:8</cite>
          </blockquote>
        </div>
      </section>

      <div className="ff-royal-keepsakes">
        <SaveTheDate />
        <PersonalLetter />
      </div>

      <Programme />

      <footer className="ff-royal-finale">
        <div className="ff-royal-finale-film"><FilmScene scene="finale" /></div>
        <div className="ff-royal-finale-wash" aria-hidden="true" />
        <div className="ff-royal-finale-copy" data-film-reveal>
          <PearlRule />
          <h2>With love and duas</h2>
          <p>May Allah fill our marriage with mercy, love, and barakah. Your presence would make our celebration even more special. Please keep us in your duas.</p>
          <p className="ff-royal-signature">Farhan &amp; Fathima</p>
          <ShareInvitation url={url} />
        </div>
      </footer>
    </CinematicInvitation>
  );
}
