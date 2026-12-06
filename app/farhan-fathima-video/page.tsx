import type { Metadata } from "next";
import { ArrowDown, CalendarPlus, MapPin } from "lucide-react";
import { assets, events, families, invitationUrl, nikkahStart } from "../farhan-fathima/details";
import { ShareInvitation } from "../farhan-fathima/experience";
import { CinematicInvitation, FilmScene, HeroArtwork } from "./cinematic";
import { FlowerArch, RosePetals, SilkPassage } from "./procession";
import "./film.css";
import "./procession.css";
import "./stationery.css";
import "../farhan-fathima/invitation.css";

const url = invitationUrl + "-video";
const title = "Farhan & Fathima | A Pearl-Bound Promise";
const description = "A cinematic invitation to the wedding celebrations of Farhan and Fathima, 20 and 21 December 2026.";
const image = new URL("/invitations/farhan-fathima-video/royal-cover-share.jpg", url).href;
const imageAlt = "An F & F pearl clasp on ivory silk, framed by ivory roses and jasmine.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, images: [{ url: image, width: 1200, height: 630, alt: imageAlt }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: imageAlt }] },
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
    <section className="ff-royal-keepsake ff-royal-save" aria-labelledby="ff-royal-save-title">
      <PearlRule />
      <h2 id="ff-royal-save-title">Save the date</h2>
      <details className="ff-royal-disclosure ff-royal-envelope">
        <summary className="ff-stationery-control">
          <span className="ff-stationery-envelope-back" aria-hidden="true" />
          <span className="ff-stationery-envelope-pocket" aria-hidden="true" />
          <span className="ff-stationery-envelope-flap" aria-hidden="true" />
          <Seal />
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
    <section className="ff-royal-keepsake ff-royal-letter" aria-labelledby="ff-royal-letter-title">
      <h2 id="ff-royal-letter-title">A letter for you</h2>
      <details className="ff-royal-disclosure ff-royal-letter-fold">
        <summary className="ff-stationery-control">
          <span className="ff-stationery-letter-cover" aria-hidden="true">
            <span className="ff-stationery-letter-inscription">Farhan &amp; Fathima</span>
          </span>
          <span className="ff-stationery-ribbon" aria-hidden="true">
            <span className="ff-stationery-ribbon-left" />
            <span className="ff-stationery-ribbon-right" />
            <span className="ff-stationery-ribbon-knot" />
          </span>
          <span className="ff-royal-disclosure-prompt">
            <span className="when-closed">Unfold the letter</span><span className="when-open">Fold the letter</span>
          </span>
        </summary>
        <div className="ff-stationery-letter-expansion">
          <div className="ff-royal-letter-sheet">
            <div className="ff-stationery-letter-greeting">
              <p className="ff-royal-salutation">Assalamu alaikum,</p>
              <p>Together with our families, we request the pleasure of your company at the celebration of our marriage. It would mean so much to share this day with you.</p>
            </div>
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
        </div>
      </details>
    </section>
  );
}

function Programme() {
  return (
    <section id="ff-film-events" className="ff-royal-programme" aria-labelledby="ff-royal-programme-title">
      <SilkPassage scene="programme" />
      <div className="ff-royal-programme-inner">
        <div className="ff-royal-programme-title">
          <PearlRule />
          <h2 id="ff-royal-programme-title">The celebrations</h2>
        </div>
        <div className="ff-royal-programme-leaves">
          <FlowerArch scene="programme" />
          {events.map((event) => (
            <article key={event.name} className="ff-royal-programme-leaf" aria-label={event.name} data-royal-programme-leaf>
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
      <header className="ff-cinema-stage ff-royal-couple" aria-labelledby="ff-film-title">
        <HeroArtwork />
        <div className="ff-royal-couple-copy">
          <p className="ff-royal-arabic" dir="rtl" lang="ar" data-film-intro>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <h1 id="ff-film-title" tabIndex={-1} data-film-intro>
            <span>Farhan</span><span className="ff-royal-amp">&amp;</span><span>Fathima</span>
          </h1>
          <div className="ff-royal-hero-rule" data-film-intro><PearlRule /></div>
          <p className="ff-royal-invite-line" data-film-intro>Together with their families, they invite you to celebrate their marriage.</p>
        </div>
        <a className="ff-royal-continue" href="#ff-quran-verse" data-film-intro><ArrowDown size={19} aria-hidden="true" /><span className="sr-only">Continue to the verse</span></a>
      </header>

      <div className="ff-royal-procession">
        <section id="ff-quran-verse" className="ff-royal-verse" aria-labelledby="ff-royal-verse-title">
          <SilkPassage scene="verse" />
          <div className="ff-royal-verse-copy">
            <FlowerArch scene="verse" />
            <RosePetals />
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
          <SilkPassage scene="keepsake" />
          <SaveTheDate />
          <PersonalLetter />
        </div>

        <Programme />
        <SilkPassage scene="finale" />
      </div>

      <footer className="ff-royal-finale">
        <div className="ff-royal-finale-film"><FilmScene scene="finale" /></div>
        <div className="ff-royal-finale-wash" aria-hidden="true" />
        <div className="ff-royal-finale-dissolve" aria-hidden="true" data-royal-finale-mask />
        <RosePetals />
        <div className="ff-royal-finale-copy">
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
