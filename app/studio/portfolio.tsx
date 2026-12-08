"use client";

import Link from "next/link";
import { ArrowUpRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CinematicPreview } from "./cinematic-preview";
import { featuredInvitation } from "./featured-invitation";
import { CollectionGallery } from "./invitations/collection-gallery";
import "./portfolio.css";

const flagships = [
  {
    slug: "signature",
    title: "Signature Interactive Invitation",
    href: "/creations/signature",
    poster: "/studio/flagships/signature.webp",
    video: "/studio/flagships/signature.mp4",
    description: "Beautifully interactive, elegantly personalized.",
    alt: "Embossed olive doors with a gold monogram seal, from a fictional wedding invitation",
  },
  featuredInvitation,
] as const;

type Flagship = (typeof flagships)[number];
type PreviewState = "idle" | "loading" | "playing" | "paused" | "ended" | "error";

function FlagshipPreview({ flagship }: { flagship: Flagship }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wantsPlayback = useRef(false);
  const [state, setState] = useState<PreviewState | null>(null);
  const [frameReady, setFrameReady] = useState(false);
  const videoId = "studio-flagship-video-" + flagship.slug;

  useEffect(() => {
    setState("idle");
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && wantsPlayback.current) {
        wantsPlayback.current = false;
        videoRef.current?.pause();
        setState("paused");
      }
    }, { threshold: .15 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  function showError() {
    wantsPlayback.current = false;
    setFrameReady(false);
    setState("error");
  }

  function togglePreview() {
    const video = videoRef.current;
    if (!video) return;
    if (wantsPlayback.current) {
      wantsPlayback.current = false;
      video.pause();
      setState("paused");
      return;
    }
    wantsPlayback.current = true;
    setState("loading");
    if (!video.getAttribute("src") || state === "error") {
      video.src = flagship.video;
      video.load();
    }
    if (video.ended) video.currentTime = 0;
    void video.play().catch(() => {
      if (wantsPlayback.current) showError();
    });
  }

  const controlLabel = {
    idle: "Play preview",
    loading: "Cancel preview",
    playing: "Pause preview",
    paused: "Resume preview",
    ended: "Replay preview",
    error: "Retry preview",
  }[state ?? "idle"];

  return (
    <div className="studio-flagship-art">
      <div className="studio-flagship-stage" ref={stageRef}>
        <div className="studio-flagship-halo" aria-hidden="true" data-studio-flagship-drift />
        <img className="studio-flagship-floral" src="/studio/floral-spray.webp" width={540} height={810} alt="" loading="lazy" decoding="async" data-studio-flagship-drift />
        <div className="studio-flagship-screen">
          <img src={flagship.poster} width={540} height={960} alt={flagship.alt} loading="lazy" decoding="async" />
          <video
            ref={videoRef}
            id={videoId}
            aria-hidden="true"
            data-frame-ready={frameReady}
            playsInline
            muted
            preload="none"
            onPlaying={(event) => {
              if (!wantsPlayback.current) {
                event.currentTarget.pause();
                return;
              }
              setState("playing");
              const video = event.currentTarget;
              if ("requestVideoFrameCallback" in video) {
                video.requestVideoFrameCallback(() => {
                  if (wantsPlayback.current) setFrameReady(true);
                });
              } else {
                setFrameReady(true);
              }
            }}
            onPause={(event) => {
              if (!event.currentTarget.paused) return;
              wantsPlayback.current = false;
              setState((previous) => previous === "playing" || previous === "loading" ? "paused" : previous);
            }}
            onEnded={() => {
              wantsPlayback.current = false;
              setState("ended");
            }}
            onError={showError}
          />
        </div>
      </div>
      <div className="studio-flagship-controls">
        <button type="button" disabled={state === null} aria-controls={videoId} aria-label={`${controlLabel} · ${flagship.title}`} onClick={togglePreview}>
          {state === "playing" ? <Pause size={15} aria-hidden="true" /> : state === "loading" ? <X size={15} aria-hidden="true" /> : state === "ended" ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {controlLabel}
        </button>
        <span className="studio-flagship-status" role="status">
          {state === "loading" && "Loading preview…"}
          {state === "error" && "Preview unavailable. The full invitation is still available."}
        </span>
      </div>
    </div>
  );
}

function FlagshipShowcase() {
  return (
    <div className="studio-flagships">
      <svg className="studio-flagships-ribbon" viewBox="0 0 940 160" preserveAspectRatio="none" aria-hidden="true" data-studio-flagship-drift>
        <path d="M-24 107C191 30 332 176 491 90C581 41 584 11 684 24C785 38 834 102 966 58" />
        <path d="M-24 109C194 53 331 198 499 94C585 41 590 27 687 39C789 54 846 98 966 69" />
      </svg>
      {flagships.map((flagship) => (
        <article className={`studio-flagship studio-flagship--${flagship.slug}`} aria-labelledby={`studio-flagship-${flagship.slug}`} key={flagship.slug}>
          <div className="studio-flagship-copy" data-studio-reveal data-studio-contact-clearance>
            <h3 id={`studio-flagship-${flagship.slug}`}>{flagship.title}</h3>
            <p>{flagship.description}</p>
          </div>
          {flagship.slug === "cinematic" ? <CinematicPreview /> : <FlagshipPreview flagship={flagship} />}
          <Link className="studio-flagship-cta" href={flagship.href} prefetch={false} aria-label={`Experience the Invitation · ${flagship.title}`}>
            Experience the Invitation <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}

function KeralaWeddingShowcase() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const pauseWhenHidden = () => { if (document.hidden) player.pause(); };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .2) player.pause();
    }, { threshold: .2 });
    observer?.observe(player);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  return (
    <section className="studio-kerala-showcase" id="kerala-weddings" aria-labelledby="studio-kerala-title">
      <div className="studio-kerala-showcase-copy">
        <h3 id="studio-kerala-title">Kerala Wedding Invitations</h3>
        <p className="studio-kerala-showcase-price">Starting at <strong>₹499</strong></p>
        <ul aria-label="Explore Vishnu and Arya’s invitation designs">
          <li><Link href="/demo/vishnu-arya-royal" prefetch={false}>Royal Kerala Wedding <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          <li><Link href="/demo/vishnu-arya-traditional" prefetch={false}>Traditional Love Story <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
        </ul>
      </div>
      <video
        ref={video}
        className="studio-kerala-showcase-video"
        data-studio-contact-clearance
        aria-label="Showcase of both Vishnu and Arya wedding invitations"
        poster="/studio/kerala-weddings/showcase.webp"
        src="/studio/kerala-weddings/showcase.mp4"
        controls
        playsInline
        muted
        preload="none"
        width={720}
        height={1280}
      />
    </section>
  );
}

const occasions = [
  { slug: "wedding", name: "Wedding", alt: "Gold wedding bands on embossed ivory stationery beside a white rose" },
  { slug: "engagement", name: "Engagement", alt: "An engagement ring and ivory ribbon on a blush envelope" },
  { slug: "birthday", name: "Birthday", alt: "A candlelit birthday cake decorated with peach roses" },
  { slug: "baptism", name: "Baptism", alt: "A baptism candle with an ivory bow and a lily beside a stone font" },
  { slug: "naming-ceremony", name: "Naming ceremony", alt: "Deckled ivory stationery with two sprigs of white blossoms" },
  { slug: "baby-shower", name: "Baby shower", alt: "Ivory roses and baby's breath tied in powder-blue satin" },
  { slug: "housewarming", name: "Housewarming", alt: "A brass key and an olive sprig on a folded note" },
  { slug: "custom", name: "Custom celebrations", alt: "Burgundy dahlias and ribbon on a deckled plum card" },
] as const;

type Occasion = (typeof occasions)[number];

function occasionImage(occasion: Occasion) {
  return "/studio/occasions/" + occasion.slug + ".webp";
}

export function Portfolio({ readySlugs }: { readySlugs: readonly string[] }) {
  return (
    <section className="studio-work" id="creations" aria-labelledby="studio-work-title">
      <span id="live-preview" className="studio-work-legacy-anchor" aria-hidden="true" />
      <div className="studio-work-inner">
        <header className="studio-work-heading" data-studio-reveal>
          <h2 id="studio-work-title">
            Every invitation tells <em>a different story.</em>
          </h2>
          <p>Open an invitation to explore its artwork and interactive opening.</p>
        </header>
        <FlagshipShowcase />
        <KeralaWeddingShowcase />
        {readySlugs.length > 0 && <CollectionGallery readySlugs={readySlugs} />}
      </div>
    </section>
  );
}

export function Occasions() {
  const [selected, setSelected] = useState<Occasion>(occasions[0]);
  const [shown, setShown] = useState<Occasion>(occasions[0]);

  return (
    <section className="studio-occasions" id="occasions" aria-labelledby="studio-occasions-title">
      <div className="studio-occasions-inner">
        <h2 id="studio-occasions-title" data-studio-reveal>
          Every occasion deserves <em>something beautiful.</em>
        </h2>
        <figure className="studio-occasions-art" id="studio-occasion-art">
          <img key={shown.slug} src={occasionImage(shown)} alt={shown.alt} loading="lazy" decoding="async" />
          {selected.slug !== shown.slug && (
            <img
              key={selected.slug}
              className="studio-occasion-loading"
              src={occasionImage(selected)}
              alt=""
              decoding="async"
              onLoad={() => setShown(selected)}
              onError={() => setSelected(shown)}
            />
          )}
        </figure>
        <ul className="studio-occasions-index" aria-label="Occasions we design for">
          {occasions.map((occasion) => (
            <li key={occasion.slug}>
              <button
                type="button"
                aria-controls="studio-occasion-art"
                aria-pressed={selected.slug === occasion.slug}
                onClick={() => setSelected(occasion)}
              >
                {occasion.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
