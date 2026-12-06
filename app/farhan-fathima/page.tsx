import { QuranVerse } from "./verse";
import type { Metadata } from "next";
import { preload } from "react-dom";
import { MapPin, CalendarPlus, ChevronDown } from "lucide-react";
import { assets, events, families, invitationUrl } from "./details";
import { InvitationExperience, Countdown, ShareInvitation } from "./experience";
import { ScratchKeepsake } from "./scratch";
import { PersonalLetter, WeddingCalendar } from "./keepsakes";
import { BloomMargin, FountainWater, StationeryBorder } from "./decor";
import "./invitation.css";
import "./stationery.css";

const title = "Farhan & Fathima | Wedding Invitation";
const description = "Together with their families, Farhan and Fathima invite you to celebrate their Nikkah on 20 December and reception on 21 December 2026.";
const thumbnail = new URL(assets + "/share-courtyard.jpg", invitationUrl).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: invitationUrl },
  openGraph: { type: "website", title, description, url: invitationUrl, images: [{ url: thumbnail, width: 1200, height: 630, alt: "Farhan and Fathima, 20 December 2026. Embossed olive doors framing a floral courtyard and an ivory and gold F & F seal." }] },
  twitter: { card: "summary_large_image", title, description, images: [thumbnail] },
  robots: { index: false, follow: false },
};

function Ornament({ opening = false }: { opening?: boolean }) {
  return (
    <div className="ff-ornament" data-ff-divider={!opening || undefined} data-ff-entrance={opening || undefined} aria-hidden="true">
      <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M16 2 20 8 27 5 24 12 30 16 24 20 27 27 20 24 16 30 12 24 5 27 8 20 2 16 8 12 5 5 12 8Z" />
        <path d="M16 9 23 16 16 23 9 16Z" />
        <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}

function VineBorder({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 90 320" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path data-ff-ink pathLength="1" d="M8 312C80 280 12 236 51 195S88 123 41 83 21 28 51 7" />
      <path data-ff-ink pathLength="1" d="M39 267C22 263 11 250 10 235c14 3 28 13 29 32Zm7-48c5-18 22-27 39-27-7 16-19 24-39 27Zm17-58c-16-5-28-18-29-34 16 6 27 17 29 34Zm-6-56C55 89 64 72 80 65c-1 17-9 31-23 40ZM32 52C19 48 9 38 6 24c14 5 23 14 26 28Z" />
      <path data-ff-ink pathLength="1" d="M51 7c5 2 7 7 5 11-5-1-9-4-11-10 2-2 4-2 6-1Z" />
    </svg>
  );
}

function Petals({ closing = false }: { closing?: boolean }) {
  return (
    <div className={closing ? "ff-petals ff-petals-evening" : "ff-petals"} aria-hidden="true">
      <i /><i /><i /><i /><i /><i />
    </div>
  );
}

export default function FarhanFathimaInvitation() {
  preload(assets + "/garden-doors.webp", { as: "image", fetchPriority: "high" });
  preload(assets + "/pinyon.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <InvitationExperience>
      <section className="ff-hero ff-scene" aria-labelledby="ff-title">
        <div className="ff-hero-art" data-ff-parallax aria-hidden="true">
          <picture>
            <source media="(max-width: 530px)" srcSet={assets + "/garden-courtyard-mobile.webp"} />
            {/* The painted landscape is decorative full-bleed media. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ff-courtyard-media" src={assets + "/garden-courtyard.webp"} alt="" fetchPriority="high" />
          </picture>
          <FountainWater />
        </div>
        <div className="ff-hero-foreground" data-ff-parallax="foreground" aria-hidden="true" />
        <div className="ff-arch" aria-hidden="true" />
        <Petals />
        <div className="ff-hero-content">
          <p className="ff-arabic" data-ff-entrance lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="ff-label" data-ff-entrance>Together with their families</p>
          <h1 id="ff-title" tabIndex={-1} className="ff-names" data-ff-entrance><span>Farhan</span><span className="ff-amp">&amp;</span><span>Fathima</span></h1>
          <Ornament opening />
          <div>
            <time className="ff-hero-date" data-ff-entrance dateTime="2026-12-20">20 December 2026</time>
            <p className="ff-welcome" data-ff-entrance>Request the pleasure of your company<br className="hidden sm:block" /> at the celebration of their marriage.</p>
          </div>
        </div>
        <a className="ff-scroll" data-ff-entrance href="#ff-quran-verse">Explore the invitation <ChevronDown size={17} aria-hidden="true" /></a>
      </section>

      <QuranVerse />

      <section className="ff-families ff-paper ff-scene" data-ff-scene id="ff-families" aria-labelledby="ff-families-title">
        <span className="ff-scene-art ff-family-art" data-ff-parallax aria-hidden="true" />
        <VineBorder className="ff-vine ff-vine-left" />
        <div className="ff-wrap">
          <Ornament />
          <h2 data-ff-reveal id="ff-families-title">With their families</h2>
          <div className="ff-family-folio">
            <figure className="ff-couple-vignette" data-ff-arch>
              <StationeryBorder />
              {/* This illustration is symbolic, not a portrait of the couple. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assets + "/ivory-relief.webp"} alt="" loading="lazy" width="680" height="860" />
            </figure>
            <div className="ff-family-grid">
              {families.map((person) => (
                <div key={person.name} className="ff-family-card" data-ff-reveal data-ff-panel>
                  <p className="ff-label">{person.role}</p>
                  <h3>{person.name}</h3>
                  <p>{person.parents}</p>
                  {"address" in person && <p>{person.address}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PersonalLetter />
      <ScratchKeepsake />

      <Countdown />

      <section className="ff-event-section ff-paper ff-scene" data-ff-scene aria-labelledby="ff-events-title">
        <span className="ff-scene-art ff-event-art" data-ff-parallax aria-hidden="true" />
        <VineBorder className="ff-vine ff-vine-right" />
        <div className="ff-wrap">
          <Ornament />
          <h2 data-ff-reveal id="ff-events-title">The celebrations</h2>
          <div className="ff-celebration-folio">
            <div className="ff-events">
              {events.map((event) => (
                <article key={event.name} className="ff-event" data-ff-reveal data-ff-panel aria-label={event.name}>
                  <header>
                    <h3>{event.name}</h3>
                    <time dateTime={event.dateTime}>{event.date}</time>
                    {event.time && <p>{event.time}</p>}
                  </header>
                  <div className="ff-venue"><strong>{event.venue}</strong><p>{event.address}</p></div>
                  <div className="ff-actions">
                    <a className="ff-stationery-link" href={assets + "/" + event.calendar} download><CalendarPlus aria-hidden="true" size={16} />Add to calendar</a>
                  </div>
                </article>
              ))}
            </div>
            <WeddingCalendar />
          </div>
        </div>
      </section>

      <section className="ff-location ff-scene" data-ff-scene aria-labelledby="ff-location-title">
        <div className="ff-wrap ff-location-layout">
          <div className="ff-location-art" aria-hidden="true">
            <StationeryBorder />
            <BloomMargin />
          </div>
          <div className="ff-location-copy">
            <Ornament />
            <h2 data-ff-reveal id="ff-location-title">Join us there</h2>
            {events.map((event) => (
              <article key={event.name} className="ff-location-row" data-ff-reveal aria-label={event.name + " venue"}>
                <p className="ff-label">{event.name}</p>
                <h3>{event.venue}</h3>
                <p>{event.address}</p>
                <a className="ff-stationery-link" aria-label={"Get Directions to " + event.venue} href={event.map} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" size={16} />{event.mapLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="ff-closing ff-scene" data-ff-scene>
        <span className="ff-scene-art ff-closing-art" data-ff-parallax aria-hidden="true" />
        <div className="ff-lantern-scene" data-ff-bloom aria-hidden="true" />
        <Petals closing />
        <div className="ff-wrap">
          <div className="ff-closing-letter" data-ff-reveal data-ff-panel>
            <StationeryBorder compact />
            <Ornament />
            <h2>With love and duas</h2>
            <p>May Allah bless this marriage with love, mercy, and barakah. Your presence would mean so much to us as we begin this new chapter. Please keep us in your duas.</p>
            <p className="ff-signature">Farhan &amp; Fathima</p>
            <ShareInvitation />
          </div>
        </div>
      </footer>
    </InvitationExperience>
  );
}
