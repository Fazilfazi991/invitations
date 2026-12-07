"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { creations } from "../creations/collection";
import "./portfolio.css";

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

export function Portfolio() {
  return (
    <section className="studio-work" id="creations" aria-labelledby="studio-work-title">
      <span id="live-preview" className="studio-work-legacy-anchor" aria-hidden="true" />
      <div className="studio-work-inner">
        <header className="studio-work-heading" data-studio-reveal>
          <h2 id="studio-work-title">
            Every invitation tells <em>a different story.</em>
          </h2>
          <p>Open a demo invitation to explore its artwork and interactive opening.</p>
        </header>
        <ul className="studio-work-gallery">
          {creations.map((creation) => (
            <li
              key={creation.slug}
              className="studio-work-tile"
              style={{
                "--preview-paper": creation.paper,
                "--preview-accent": creation.accent,
              } as CSSProperties}
            >
              <Link
                className="studio-work-link"
                href={"/creations/" + creation.slug}
                aria-label={`View Live Invitation · ${creation.title}`}
                prefetch={false}
              >
                <div className="studio-work-image" data-opening={creation.opening}>
                  <img src={creation.image} alt={creation.alt} loading="lazy" decoding="async" />
                  <div className="studio-work-preview-mask" aria-hidden="true">
                    <i />
                    <i />
                  </div>
                </div>
                <div className="studio-work-caption">
                  <h3>{creation.title}</h3>
                  <span className="studio-work-action">View Live Invitation <ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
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
