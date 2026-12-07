import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { Enquiry, FAQs } from "./studio/enquiry";
import { Occasions, Portfolio } from "./studio/portfolio";
import { StudioExperience, StudioMotion, StudioNav } from "./studio/experience";
import { featuredInvitation } from "./studio/featured-invitation";
import { StudioFilm } from "./studio/film";
import { isStudioDeliveryConfigured } from "./studio/studio-delivery";
import { studioContact } from "./studio/studio-contact";
import "./studio/studio.css";
import "./studio/premiere.css";

const title = "Occazn | Custom Digital Invitation Studio";
const description = "Occazn designs personalized, interactive digital invitations for weddings and special celebrations. Explore our creations and enquire about a custom invitation.";
const origin = "https://occazn.com";
const whatsappMessage = "Hello Occazn! I’d like to enquire about a custom invitation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: origin },
  openGraph: { title, description, url: origin, siteName: "Occazn", type: "website",
    images: [{ url: origin + "/studio/occazn-premiere-share.jpg", width: 1200, height: 630, alt: "Occazn custom invitation studio, with a lilac envelope, silk and blush roses." }] },
  twitter: { card: "summary_large_image", title, description, images: [origin + "/studio/occazn-premiere-share.jpg"] },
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
              <h1 id="studio-hero-title">Not just an invitation. <em>The first wow of your celebration.</em></h1>
              <p className="studio-hero-description">We create magical, personalized digital invitations your guests will remember. Our studio designs yours from start to finish.</p>
              <div className="studio-actions">
                <a className="studio-button" href="#enquire">Get Your Custom Invitation <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="studio-text-link" href="#creations">Explore Our Creations <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <article className="studio-hero-feature" aria-labelledby="studio-hero-feature-title">
              <Image
                src={featuredInvitation.cover}
                alt="Farhan and Fathima’s F & F pearl clasp on ivory silk, with roses in the corners"
                width={1200}
                height={630}
                sizes="(max-width: 760px) 94vw, (max-width: 1300px) 50vw, 640px"
                priority
              />
              <div className="studio-hero-feature-copy">
                <p className="studio-kicker">Featured wedding invitation</p>
                <h2 id="studio-hero-feature-title">{featuredInvitation.title}</h2>
                <Link className="studio-text-link" href={featuredInvitation.href} prefetch={false}>
                  Open the video invitation <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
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
        <Enquiry directDelivery={isStudioDeliveryConfigured()} />
        <FAQs />
        <section className="studio-closing">
          <div className="studio-container studio-closing-inner">
            <div data-studio-reveal>
              <h2>Let’s make your first impression <em>unforgettable.</em></h2>
              <p>Your celebration is one of a kind. Your invitation should be too.</p>
              <a href="#enquire" className="studio-button studio-button-light">Let’s Create Your Invitation <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="studio-closing-art">
              <StudioFilm film="closing" />
              <div className="studio-hero-rule" aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>
      <footer className="studio-footer">
        <div className="studio-container">
          <a href="#home" aria-label="Occazn home"><Image src="/brand/occazn-logo-clean.webp" width={117} height={39} alt="Occazn" /></a>
          <a href={"mailto:" + studioContact.email}>{studioContact.email}</a>
          <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
        </div>
      </footer>
      {studioContact.whatsapp && (
        <a className="studio-whatsapp-float" aria-label="Message Occazn on WhatsApp"
          href={`https://wa.me/${studioContact.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank" rel="noopener noreferrer">
          <MessageCircle size={22} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}
      <StudioMotion />
    </div>
  );
}
