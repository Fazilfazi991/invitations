import type { Metadata } from "next";
import { MapPin, CalendarPlus, ChevronDown } from "lucide-react";
import { assets, events, invitationUrl } from "./details";
import { InvitationExperience, Countdown, ShareInvitation } from "./experience";
import "./invitation.css";

const title = "Farhan & Fathima | Wedding Invitation";
const description = "Together with their families, Farhan and Fathima invite you to celebrate their Nikkah on 20 December and reception on 21 December 2026.";
const thumbnail = new URL(assets + "/share-olive.jpg", invitationUrl).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: invitationUrl },
  openGraph: { type: "website", title, description, url: invitationUrl, images: [{ url: thumbnail, width: 1200, height: 630, alt: "Farhan and Fathima, 20 December 2026. An olive envelope with an F & F wax seal and an ivory card with embossed flowers." }] },
  twitter: { card: "summary_large_image", title, description, images: [thumbnail] },
  robots: { index: false, follow: false },
};

function Ornament() {
  return <div className="ff-ornament" aria-hidden="true"><span /></div>;
}

export default function FarhanFathimaInvitation() {
  return (
    <InvitationExperience>
      <section className="ff-hero" aria-labelledby="ff-title">
        <div className="ff-hero-art" aria-hidden="true" />
        <div className="ff-arch" aria-hidden="true" />
        <div className="ff-petals" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="ff-hero-content">
          <p className="ff-arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="ff-label">Together with their families</p>
          <h1 id="ff-title" tabIndex={-1} className="ff-names"><span>Farhan</span><span className="ff-amp">&amp;</span><span>Fathima</span></h1>
          <Ornament />
          <time className="ff-hero-date" dateTime="2026-12-20">20 December 2026</time>
          <p className="ff-welcome">Request the pleasure of your company<br className="hidden sm:block" /> at the celebration of their marriage.</p>
        </div>
        <a className="ff-scroll" href="#ff-families">Explore the invitation <ChevronDown size={17} aria-hidden="true" /></a>
      </section>

      <section className="ff-families ff-paper" id="ff-families" aria-labelledby="ff-families-title">
        <div className="ff-wrap">
          <Ornament />
          <h2 data-ff-reveal id="ff-families-title">With their families</h2>
          <div className="ff-family-grid grid md:grid-cols-2">
            <div data-ff-reveal>
              <p className="ff-label">The groom</p>
              <h3>Farhan KP</h3>
              <p>Son of Abdul Khayyoom C and Shahida KP</p>
              <p>Murshida’s Hiltop Road, Thaliparamba</p>
            </div>
            <div data-ff-reveal>
              <p className="ff-label">The bride</p>
              <h3>Fathima Salam AV</h3>
              <p>Daughter of Abdul Salam PV and Fousiya AV</p>
            </div>
          </div>
        </div>
      </section>

      <Countdown />

      <section className="ff-event-section ff-paper" aria-labelledby="ff-events-title">
        <div className="ff-wrap">
          <Ornament />
          <h2 data-ff-reveal id="ff-events-title">The celebrations</h2>
          <div className="ff-events grid md:grid-cols-2">
            {events.map((event) => (
              <article key={event.name} className="ff-event" data-ff-reveal aria-label={event.name}>
                <header>
                  <h3>{event.name}</h3>
                  <time dateTime={event.dateTime}>{event.date}</time>
                  {event.time && <p>{event.time}</p>}
                </header>
                <Ornament />
                <div className="ff-venue"><strong>{event.venue}</strong><p>{event.address}</p></div>
                <div className="ff-actions">
                  <a className="ff-button ff-button-primary" href={event.map} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" size={16} />{event.mapLabel}</a>
                  <a className="ff-button" href={assets + "/" + event.calendar} download><CalendarPlus aria-hidden="true" size={16} />Add to calendar</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="ff-closing">
        <div className="ff-wrap" data-ff-reveal>
          <Ornament />
          <h2>With love and duas</h2>
          <p>Your presence would mean so much to us as we begin this new chapter. Please keep us in your duas and join our families in celebrating.</p>
          <p className="ff-signature">Farhan &amp; Fathima</p>
          <ShareInvitation />
        </div>
      </footer>
    </InvitationExperience>
  );
}
