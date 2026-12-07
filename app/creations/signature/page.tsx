import type { Metadata } from "next";
import { preload } from "react-dom";
import { MapPin, CalendarPlus, ChevronDown } from "lucide-react";
import { assets, couple, events, families, invitationUrl, weddingDate } from "./details";
import { InvitationExperience, Countdown, ShareInvitation } from "./experience";
import { ScratchKeepsake } from "./scratch";
import "./invitation.css";

const title = "The Signature Experience | Occazn";
const description = "Open the olive doors to discover Amina and Zayd’s fictional wedding invitation, an interactive portfolio experience by Occazn.";
const thumbnail = new URL("/studio/flagships/signature.webp", invitationUrl).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: invitationUrl },
  openGraph: { type: "website", title, description, url: invitationUrl, images: [{ url: thumbnail, width: 450, height: 800, alt: "Antique gold botanical relief on olive doors, with an ivory A & Z seal." }] },
  twitter: { card: "summary_large_image", title, description, images: [thumbnail] },
  robots: { index: false, follow: false },
};

function Ornament({ opening = false }: { opening?: boolean }) {
  return (
    <div className="sig-ornament" data-sig-divider data-sig-entrance={opening || undefined} aria-hidden="true">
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
      <path data-sig-ink pathLength="1" d="M8 312C80 280 12 236 51 195S88 123 41 83 21 28 51 7" />
      <path data-sig-ink pathLength="1" d="M39 267C22 263 11 250 10 235c14 3 28 13 29 32Zm7-48c5-18 22-27 39-27-7 16-19 24-39 27Zm17-58c-16-5-28-18-29-34 16 6 27 17 29 34Zm-6-56C55 89 64 72 80 65c-1 17-9 31-23 40ZM32 52C19 48 9 38 6 24c14 5 23 14 26 28Z" />
      <path data-sig-ink pathLength="1" d="M51 7c5 2 7 7 5 11-5-1-9-4-11-10 2-2 4-2 6-1Z" />
    </svg>
  );
}

function Petals({ closing = false }: { closing?: boolean }) {
  return (
    <div className={closing ? "sig-petals sig-petals-evening" : "sig-petals"} aria-hidden="true">
      <i /><i /><i /><i /><i /><i />
    </div>
  );
}

export default function SignatureInvitation() {
  preload(assets + "/garden-doors.webp", { as: "image", fetchPriority: "high" });
  return (
    <InvitationExperience>
      <section className="sig-hero sig-scene" aria-labelledby="sig-title">
        <div className="sig-hero-art" data-sig-parallax aria-hidden="true" />
        <div className="sig-hero-foreground" data-sig-parallax="foreground" aria-hidden="true" />
        <div className="sig-arch" data-sig-bloom aria-hidden="true" />
        <Petals />
        <div className="sig-hero-content">
          <p className="sig-arabic" data-sig-entrance lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="sig-label" data-sig-entrance>Together with their families</p>
          <h1 id="sig-title" tabIndex={-1} className="sig-names" data-sig-entrance><span>Amina</span><span className="sig-amp">&amp;</span><span>Zayd</span></h1>
          <Ornament opening />
          <div>
            <time className="sig-hero-date" data-sig-entrance dateTime="2027-06-19">{weddingDate}</time>
            <p className="sig-welcome" data-sig-entrance>Request the pleasure of your company<br className="hidden sm:block" /> at the celebration of their marriage.</p>
          </div>
        </div>
        <a className="sig-scroll" data-sig-entrance href="#sig-families">Explore the invitation <ChevronDown size={17} aria-hidden="true" /></a>
      </section>

      <section className="sig-families sig-paper sig-scene" data-sig-scene id="sig-families" aria-labelledby="sig-families-title">
        <span className="sig-scene-art sig-family-art" data-sig-parallax aria-hidden="true" />
        <VineBorder className="sig-vine sig-vine-left" />
        <div className="sig-wrap">
          <blockquote className="mx-auto mb-10 max-w-md">
            <p className="sig-arabic" lang="ar" dir="rtl">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
            <p className="italic">“And We created you in pairs.”</p>
            <cite className="mt-2 block not-italic">— Qur’an 78:8</cite>
          </blockquote>
          <Ornament />
          <h2 data-sig-reveal id="sig-families-title">With their families</h2>
          <div className="sig-family-grid grid md:grid-cols-2">
            {families.map((person) => (
              <div key={person.name} className="sig-family-card" data-sig-reveal data-sig-panel>
                <p className="sig-label">{person.role}</p>
                <h3>{person.name}</h3>
                <p>{person.parents}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScratchKeepsake />

      <Countdown />

      <section className="sig-event-section sig-paper sig-scene" data-sig-scene aria-labelledby="sig-events-title">
        <span className="sig-scene-art sig-event-art" data-sig-parallax aria-hidden="true" />
        <VineBorder className="sig-vine sig-vine-right" />
        <div className="sig-wrap">
          <Ornament />
          <h2 data-sig-reveal id="sig-events-title">The celebrations</h2>
          <div className="sig-events grid md:grid-cols-2">
            {events.map((event) => (
              <article key={event.name} className="sig-event" data-sig-reveal data-sig-panel aria-label={event.name}>
                <header>
                  <h3>{event.name}</h3>
                  <time dateTime={event.dateTime}>{event.date}</time>
                  {event.time && <p>{event.time}</p>}
                </header>
                <Ornament />
                <div className="sig-venue"><strong>{event.venue}</strong><p>{event.setting}</p></div>
                <div className="sig-actions">
                  <a className="sig-button" href={`${assets}/${event.calendar}`} download><CalendarPlus aria-hidden="true" size={16} />Add to calendar</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sig-location sig-scene" data-sig-scene aria-labelledby="sig-location-title">
        <div className="sig-wrap sig-location-layout">
          <div className="sig-location-art" data-sig-bloom aria-hidden="true">
            <Ornament />
            <span className="sig-folio-curtain sig-folio-curtain-left" data-sig-folio-curtain="-1" />
            <span className="sig-folio-curtain sig-folio-curtain-right" data-sig-folio-curtain="1" />
          </div>
          <div className="sig-location-copy">
            <Ornament />
            <h2 data-sig-reveal id="sig-location-title">Join us there</h2>
            {events.map((event) => (
              <article key={event.name} className="sig-location-row" data-sig-reveal aria-label={event.name + " venue"}>
                <p className="sig-label">{event.name}</p>
                <h3>{event.venue}</h3>
                <p>{event.setting}</p>
              </article>
            ))}
            <a className="sig-button sig-button-primary" href="https://www.google.com/maps/search/?api=1&query=Brighton%2C%20United%20Kingdom" target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" size={16} />Explore Brighton
            </a>
          </div>
        </div>
      </section>

      <footer className="sig-closing sig-scene" data-sig-scene>
        <span className="sig-scene-art sig-closing-art" data-sig-parallax aria-hidden="true" />
        <Petals closing />
        <div className="sig-wrap">
          <div className="sig-closing-letter" data-sig-reveal data-sig-panel>
            <Ornament />
            <h2>With love and duas</h2>
            <p>May Allah bless this marriage with love, mercy, and barakah. Your presence would mean so much to us as we begin this new chapter. Please keep us in your duas.</p>
            <p className="sig-signature">{couple}</p>
            <ShareInvitation />
            <p className="sig-studio-note">A fictional wedding invitation by Occazn.</p>
            <a className="sig-button" href="/#creations">Back to creations</a>
          </div>
        </div>
      </footer>
    </InvitationExperience>
  );
}
