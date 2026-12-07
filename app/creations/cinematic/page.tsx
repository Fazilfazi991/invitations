import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { DemoCountdown, DemoRsvp } from "../experience";
import { CinemaFilm, CinematicProgramme } from "./film";
import "./cinematic.css";

const url = "https://occazn.com/creations/cinematic";
const title = "The Cinematic Experience | Occazn Studio";
const description = "A fictional wedding invitation with two filmed garden scenes, a sealed letter, and live event details.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: false, follow: true },
  openGraph: { title, description, url, type: "website",
    images: [{ url: "https://occazn.com/studio/flagships/cinematic.webp", width: 390, height: 694, alt: "The cinematic portfolio invitation for fictional couple Iris and Leon" }] },
};

function Rosette() {
  return <svg className="cine-rosette" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M24 1c3 8 7 12 10 13 4 1 8-2 13-5-3 5-6 9-5 13 1 3 5 7 5 7s-8 3-9 7c-1 3 0 6 1 10-5-5-9-8-13-7-4 1-7 5-9 8-1-6-3-11-7-12-3-1-6 0-9 1 4-6 7-10 6-14-1-4-4-7-6-9 6 0 10 0 14-3 3-2 5-6 9-9Z" /><path d="m24 14 10 10-10 10-10-10Z" />
  </svg>;
}

export default function CinematicFlagship() {
  return (
    <main className="cine-shell">
      <CinematicProgramme>
        <nav className="cine-nav" aria-label="Portfolio">
          <Link href="/#creations"><ArrowLeft size={15} aria-hidden="true" /> Back to creations</Link>
          <Link href="/" aria-label="Occazn home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/occazn-logo-clean.webp" alt="Occazn" width={100} height={38} />
          </Link>
          <span>Fictional studio demo</span>
        </nav>

        <header className="cine-hero" aria-labelledby="cine-title">
          <div className="cine-hero-film"><CinemaFilm scene="courtyard" primary /></div>
          <div className="cine-hero-copy">
            <p className="cine-label">The Cinematic Experience</p>
            <h1 id="cine-title" aria-label="Iris and Leon"><span>Iris</span><i aria-hidden="true">&amp;</i><span>Leon</span></h1>
            <Rosette />
            <p className="cine-date">Saturday, 7 October 2028</p>
            <p>We’d love to share one unhurried afternoon in the garden with you.</p>
            <a className="cine-text-link" href="#garden-programme">Explore the invitation <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </header>

        <section className="cine-programme" aria-labelledby="garden-programme">
          <div className="cine-programme-inner">
            <Rosette />
            <p className="cine-label">The wedding day</p>
            <h2 id="garden-programme" tabIndex={-1}>Meet us in the garden.</h2>
            <p>The Mirabelle Gardens · Saturday, 7 October 2028</p>
            <dl className="cine-times">
              <div><dt>Ceremony</dt><dd>4:30 pm · Rose terrace</dd></div>
              <div><dt>Dinner & dancing</dt><dd>6:00 pm · Glass pavilion</dd></div>
            </dl>
            <DemoCountdown date="2028-10-07T16:30:00+05:30" />
          </div>
        </section>

        <section className="cine-interlude" aria-labelledby="cine-letter-title">
          <div className="cine-interlude-film"><CinemaFilm scene="bloom" /></div>
          <div className="cine-letter">
            <p className="cine-label">A note from us</p>
            <h2 id="cine-letter-title">Save a dance for us.</h2>
            <details>
              <summary><span className="cine-wax" aria-hidden="true">I & L</span> Lift the seal</summary>
              <p>Come early for the garden in the afternoon light. After the vows, we’ll follow the lanterns to supper. There will be room on the dance floor for everyone.</p>
              <p>Iris &amp; Leon</p>
            </details>
          </div>
        </section>

        <DemoRsvp />

        <footer className="cine-finale">
          <Rosette />
          <h2>What would your story look like?</h2>
          <p>This invitation uses fictional names and details.</p>
          <Link className="cine-cta" href="/#enquire">Enquire about your invitation <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </footer>
      </CinematicProgramme>
    </main>
  );
}
