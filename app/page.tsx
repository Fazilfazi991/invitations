import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Enquiry, FAQs } from "./studio/enquiry";
import { Occasions, Portfolio } from "./studio/portfolio";
import { InvitationPhone, StudioExperience, StudioMotion, StudioNav } from "./studio/experience";
import "./studio/studio.css";

const title = "Occazn | Custom Digital Invitation Studio";
const description = "Occazn designs personalized, interactive digital invitations for weddings and special celebrations. Explore our creations and enquire about a custom invitation.";
const origin = "https://occazn.com";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: origin },
  openGraph: { title, description, url: origin, siteName: "Occazn", type: "website",
    images: [{ url: origin + "/studio/occazn-studio-share.jpg", width: 1200, height: 630, alt: "Occazn custom invitation studio, with silk, ivory flowers and a sealed envelope." }] },
  twitter: { card: "summary_large_image", title, description, images: [origin + "/studio/occazn-studio-share.jpg"] },
};

const process = [
  ["Tell us about your occasion.", "Share your date, the details you want guests to know, and any ideas you already have."],
  ["We create your personalized design.", "We shape the artwork, wording and interactions around the feeling of your celebration."],
  ["Review and approve your invitation.", "Open your draft as a guest would and tell us what you’d like refined."],
  ["Receive your unique invitation link.", "Share it with your guests wherever they’re most likely to see it."],
];

export default function HomePage() {
  return (
    <div className="studio" id="home">
      <a className="studio-skip" href="#studio-main">Skip to content</a>
      <StudioNav />
      <main id="studio-main">
        <section className="studio-hero" aria-labelledby="studio-hero-title">
          <div className="studio-hero-inner">
            <div className="studio-hero-copy">
              <p className="studio-kicker">Personalized. Beautiful. Unforgettable.</p>
              <h1 id="studio-hero-title">Your special day deserves <em>more than an invitation.</em></h1>
              <p className="studio-hero-description">We create personalized, interactive digital invitations that make your celebration unforgettable. Beautifully designed, exclusively for you.</p>
              <div className="studio-actions">
                <a className="studio-button" href="#enquire">Get Your Custom Invitation <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="studio-text-link" href="#creations">Explore Our Creations <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="studio-hero-visual">
              <Image src="/studio/silk-and-stationery.webp" fill priority sizes="(max-width: 820px) 100vw, 56vw" alt="Ivory roses, orchids and a wax-sealed envelope on warm silk" className="studio-hero-image" />
              <div className="studio-hero-rule" aria-hidden="true" />
              <InvitationPhone />
            </div>
          </div>
        </section>
        <Portfolio />
        <Occasions />
        <StudioExperience />
        <section id="how-it-works" className="studio-process">
          <div className="studio-container studio-process-inner">
            <div data-studio-reveal>
              <h2 className="studio-heading">How it works.</h2>
              <p>You bring the occasion. We take care of the invitation.</p>
            </div>
            <ol>
              {process.map(([heading, detail]) => <li key={heading} data-studio-reveal><div><h3>{heading}</h3><p>{detail}</p></div></li>)}
            </ol>
          </div>
        </section>
        <section className="studio-why" aria-labelledby="studio-why-title">
          <div className="studio-container studio-why-inner">
            <div className="studio-why-image">
              <Image src="/studio/occasions/custom.webp" fill sizes="(max-width: 760px) 100vw, 42vw" alt="Burgundy blooms and a silk ribbon on handmade paper" />
            </div>
            <div className="studio-why-copy" data-studio-reveal>
              <h2 className="studio-heading" id="studio-why-title">Made for your celebration.</h2>
              <p>Occazn is a design studio. We create your invitation with you, from the first ideas to the moment it’s ready to share.</p>
              <ul>
                <li>Original artwork and a personal design process</li>
                <li>Interactive openings, letters and cinematic details</li>
                <li>A mobile-first experience on one shareable link</li>
                <li>Personal support through review and delivery</li>
              </ul>
            </div>
          </div>
        </section>
        <Enquiry />
        <FAQs />
        <section className="studio-closing">
          <div className="studio-container" data-studio-reveal>
            <h2>Let’s make your first impression <em>unforgettable.</em></h2>
            <p>Your celebration is one of a kind. Your invitation should be too.</p>
            <a href="#enquire" className="studio-button studio-button-light">Let’s Create Your Invitation <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <footer className="studio-footer">
        <div className="studio-container">
          <a href="#home" aria-label="Occazn home"><Image src="/brand/occazn-logo-clean.webp" width={117} height={39} alt="Occazn" /></a>
          <a href="mailto:hello@occazn.com">hello@occazn.com</a>
          <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
        </div>
      </footer>
      <StudioMotion />
    </div>
  );
}
