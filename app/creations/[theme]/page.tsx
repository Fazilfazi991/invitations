import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { creations, getCreation } from "../collection";
import { DemoOpening, DemoRsvp, DemoCountdown } from "../experience";
import "../demo.css";

type Props = { params: Promise<{ theme: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return creations.map(({ slug }) => ({ theme: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const creation = getCreation((await params).theme);
  if (!creation) return { title: "Invitation demo | Occazn" };

  const url = "https://occazn.com/creations/" + creation.slug;
  const title = creation.title + " | Occazn Studio Portfolio";
  return {
    title,
    description: creation.description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: { type: "website", title, description: creation.description, url,
      images: [{ url: "https://occazn.com" + creation.image, alt: creation.alt }] },
  };
}

function Ornament({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M25 1c2 8 6 13 10 14 4 1 9-2 14-5-4 5-8 10-7 15 1 4 4 8 7 15-6-5-11-6-15-5-4 1-8 6-9 14-2-8-6-13-10-14-4-1-9 2-14 5 4-5 8-10 7-15-1-4-4-8-7-15 6 5 11 6 15 5 4-1 8-6 9-14Z" />
      <path d="m25 13 4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" />
    </svg>
  );
}

export default async function CreationDemo({ params }: Props) {
  const creation = getCreation((await params).theme);
  if (!creation) notFound();

  const colors = {
    "--demo-ink": creation.ink,
    "--demo-paper": creation.paper,
    "--demo-accent": creation.accent,
  } as CSSProperties;
  const initials = creation.firstName[0] + " & " + creation.secondName[0];

  return (
    <main className="studio-demo" data-theme={creation.slug} style={colors}>
      <nav className="studio-demo-nav" aria-label="Portfolio">
        <Link href="/#creations"><ArrowLeft size={15} aria-hidden="true" /> Back to creations</Link>
        <Link href="/" className="studio-demo-wordmark" aria-label="Occazn home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/occazn-logo-clean.webp" alt="Occazn" width={175} height={67} />
        </Link>
        <span className="studio-demo-index">Portfolio demonstration</span>
      </nav>

      <header className="studio-demo-hero">
        <DemoOpening opening={creation.opening} image={creation.image} alt={creation.alt} initials={initials} />
        <div className="studio-demo-intro">
          <p className="studio-demo-label">{creation.title}</p>
          <Ornament className="studio-demo-rosette" />
          <h1 className="studio-demo-names" aria-label={creation.firstName + " and " + creation.secondName}><span>{creation.firstName}</span><span aria-hidden="true" className="studio-demo-and">&amp;</span><span>{creation.secondName}</span></h1>
          <p className="studio-demo-setting">{creation.setting}</p>
          <p className="studio-demo-date">{creation.dateLabel}</p>
          <p className="studio-demo-note">{creation.note}</p>
          <p className="studio-demo-disclosure">A fictional celebration to explore the guest experience.</p>
        </div>
      </header>

      <section className="studio-demo-letter" aria-labelledby="invitation-details">
        <div className="studio-demo-letter-inner">
          <Ornament className="studio-demo-rosette" />
          <p className="studio-demo-label">The invitation</p>
          <h2 id="invitation-details" tabIndex={-1}>Join us in celebration</h2>
          <p className="studio-demo-place">{creation.location}</p>
          <p>{creation.dateLabel}</p>
          <div className="studio-demo-programme">
            <div><h3>Ceremony</h3><p>{creation.ceremony}</p></div>
            <div><h3>Reception</h3><p>{creation.reception}</p></div>
          </div>
          <DemoCountdown date={creation.date} />
        </div>
      </section>

      <DemoRsvp />

      <footer className="studio-demo-epilogue">
        <Ornament className="studio-demo-rosette" />
        <p className="studio-demo-label">Made with care by Occazn</p>
        <h2>What would your invitation feel like?</h2>
        <Link href="/#enquire">Create your invitation <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </footer>
    </main>
  );
}
