import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FilmPlayer } from "./film-player";
import { ScrollStory } from "./scroll-story";
import styles from "./royal.module.css";

const path = "/demo/3d-royal-wedding";
const site = "https://occazn.com";
const assets = "/invitations/3d-royal-wedding";
const title = "Arjun & Ananya | The Royal Wedding Story";
const description = "Open Arjun and Ananya’s 3D wedding card and scroll through blessings, Mehendi, Haldi, Sangeet and the wedding ceremony.";
const share = "https://wa.me/?text=" + encodeURIComponent("Open Arjun & Ananya’s wedding card: " + site + path);

export const metadata: Metadata = {
  title, description, alternates: { canonical: site + path },
  openGraph: {
    siteName: "Occazn", type: "website", url: site + path, title, description,
    images: [{ url: site + assets + "/poster.webp", width: 720, height: 1280, alt: "Carved emerald and gold peacock doors" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [site + assets + "/poster.webp"] },
};

const chapters = [
  { slug: "entrance", media: "01-entrance", label: "The Royal Wedding Story", heading: "Arjun & Ananya", detail: "A wedding invitation, one scene at a time.", alt: "An ornate pair of peacock doors framed by hanging lamps", tone: "jade" },
  { slug: "blessings", media: "02-blessings", label: "The opening blessing", heading: "With blessings", detail: "We begin with a prayer for joy, good fortune and a beautiful life together.", alt: "Golden lamps and flowers surround a statue of Lord Ganesha", tone: "jade" },
  { slug: "invitation", media: "03-invitation", label: "Together with our families", heading: "You’re invited", detail: "Arjun, son of Suresh and Devika Menon, and Ananya, daughter of Prakash and Meera Nair, invite you to celebrate their wedding.", alt: "An invitation scene lit in warm gold", tone: "paper" },
  { slug: "mehendi", media: "04-mehendi", label: "First celebration", heading: "Mehendi", detail: "An afternoon of henna, music and stories with the people we love.", date: "Fri, 19 February · 4:00 PM IST", dateTime: "2027-02-19T16:00:00+05:30", alt: "The couple at a festive Mehendi celebration", tone: "rose" },
  { slug: "haldi", media: "05-haldi", label: "Second celebration", heading: "Haldi", detail: "Marigolds, a little turmeric and a morning full of laughter.", date: "Sat, 20 February · 10:00 AM IST", dateTime: "2027-02-20T10:00:00+05:30", alt: "A marigold-trimmed Haldi celebration", tone: "paper" },
  { slug: "sangeet", media: "06-sangeet", label: "Third celebration", heading: "Sangeet", detail: "An evening of music and dancing as our two families come together.", date: "Sat, 20 February · 7:00 PM IST", dateTime: "2027-02-20T19:00:00+05:30", alt: "The couple celebrating at a colorful Sangeet", tone: "night" },
  { slug: "wedding", media: "07-wedding", label: "The wedding day", heading: "Wedding ceremony", detail: "Please join us for the vows at Aambal Palace, Kottayam.", date: "Sun, 21 February · 11:00 AM IST", dateTime: "2027-02-21T11:00:00+05:30", alt: "The couple at their gold-lit wedding ceremony", tone: "paper" },
  { slug: "finale", media: "08-finale", label: "Until we meet", heading: "With love", detail: "We can’t wait to celebrate with you. Arjun & Ananya.", alt: "Arjun and Ananya in the closing scene of the invitation", tone: "jade" },
] as const;

export default function RoyalWeddingPage() {
  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <Link href="/" className={styles.brand} aria-label="Occazn home">Occazn</Link>
        <span>3D wedding card · Demo</span>
      </header>
      <ScrollStory score={assets + "/scenes/score.mp3"}>
        {chapters.map((chapter, index) => {
          const cover = index === 0;
          return (
            <section key={chapter.slug} id={chapter.slug} data-chapter data-tone={chapter.tone}
              className={`${styles.chapter} ${cover ? styles.cover : ""}`}
              aria-labelledby={chapter.slug + "-title"}>
              <div className={styles.folio}>
                <div className={styles.copy}>
                  <p className={styles.chapterNumber}><span aria-hidden="true">✦</span> {String(index + 1).padStart(2, "0")} / 08</p>
                  <p className={styles.eyebrow}>{chapter.label}</p>
                  {cover
                    ? <h1 id="entrance-title">Arjun <em>&amp;</em> Ananya</h1>
                    : <h2 id={chapter.slug + "-title"}>{chapter.heading}</h2>}
                  <p className={styles.detail}>{chapter.detail}</p>
                  {cover && <p className={styles.date}>19–21 February 2027 · Kottayam, Kerala</p>}
                  {"date" in chapter && <p className={styles.date}><time dateTime={chapter.dateTime}>{chapter.date}</time></p>}
                  {cover && <a className={styles.open} href="#blessings">Open the invitation <span aria-hidden="true">↓</span></a>}
                </div>
                <div className={styles.illustration} data-scene-frame>
                  <Image fill src={assets + "/scenes/" + chapter.media + ".webp"} alt={chapter.alt}
                    className={styles.poster} sizes="(max-width: 720px) 85vw, 460px" priority={cover} unoptimized />
                  <video data-scene-video data-src={assets + "/scenes/" + chapter.media + ".mp4"}
                    className={styles.sceneVideo} muted playsInline loop preload="none" aria-hidden="true" tabIndex={-1}/>
                </div>
              </div>
            </section>
          );
        })}
        <section className={styles.venue} id="details" aria-labelledby="venue-title">
          <p className={styles.eyebrow}>At a glance</p>
          <h2 id="venue-title">Wedding details</h2>
          <p>Aambal Palace · Kottayam, Kerala</p>
          <p>Sunday, 21 February 2027 · 11:00 AM IST</p>
          <div className={styles.actions}>
            <a href="https://www.google.com/maps/search/?api=1&query=Kottayam%2C%20Kerala" target="_blank" rel="noreferrer">View Kottayam on Maps</a>
            <a href={assets + "/sample-ceremony.ics"} download>Save sample date</a>
            <a href={share}>Share on WhatsApp</a>
          </div>
          <p className={styles.note}>Fictional Occazn demo. The map opens Kottayam, not a wedding venue.</p>
          <details className={styles.fullFilm} data-full-film>
            <summary>Watch the full film <span>1 min 12 sec</span></summary>
            <FilmPlayer src={assets + "/royal-wedding-story.mp4"} poster={assets + "/poster.webp"}/>
          </details>
        </section>
      </ScrollStory>
      <footer className={styles.footer}><Link href="/#enquire">Design your invitation with Occazn <span aria-hidden="true">↗</span></Link></footer>
    </main>
  );
}
