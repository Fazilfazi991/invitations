import type { Metadata } from "next";
import Link from "next/link";
import { FilmPlayer } from "./film-player";
import styles from "./royal.module.css";

const path = "/demo/3d-royal-wedding";
const site = "https://occazn.com";
const assets = "/invitations/3d-royal-wedding";
const title = "Arjun & Ananya | The Royal Wedding Story";
const description = "A 3D cinematic wedding invitation by Occazn, from peacock doors and blessings to four celebrations in Kerala.";
const share = "https://wa.me/?text=" + encodeURIComponent("Watch Arjun & Ananya’s Royal Wedding Story: " + site + path);
const directions = "https://www.google.com/maps/search/?api=1&query=Kottayam%2C%20Kerala";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: site + path },
  openGraph: {
    siteName: "Occazn", type: "website", url: site + path, title, description,
    images: [{ url: site + assets + "/poster.webp", width: 720, height: 1280, alt: "Carved emerald and gold peacock doors" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [site + assets + "/poster.webp"] },
};

const celebrations = [
  { id: "01", name: "Mehendi", date: "Friday, 19 February", time: "4:00 PM IST", dateTime: "2027-02-19T16:00:00+05:30" },
  { id: "02", name: "Haldi", date: "Saturday, 20 February", time: "10:00 AM IST", dateTime: "2027-02-20T10:00:00+05:30" },
  { id: "03", name: "Sangeet", date: "Saturday, 20 February", time: "7:00 PM IST", dateTime: "2027-02-20T19:00:00+05:30" },
  { id: "04", name: "Wedding Ceremony", date: "Sunday, 21 February", time: "11:00 AM IST", dateTime: "2027-02-21T11:00:00+05:30" },
];

export default function RoyalWeddingPage() {
  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <Link href="/" className={styles.brand} aria-label="Occazn home">Occazn</Link>
        <span>Cinematic invitation demo</span>
      </header>
      <section className={styles.hero} aria-labelledby="royal-title">
        <div className={styles.copy}>
          <span className={styles.ornament} aria-hidden="true">❋</span>
          <p className={styles.eyebrow}>The Royal Wedding Story</p>
          <h1 id="royal-title">Arjun <em>&amp;</em> Ananya</h1>
          <p className={styles.intro}>From the first blessing to the wedding vows. Join us for a celebration told in film.</p>
          <p className={styles.date}>19–21 February 2027 <span aria-hidden="true">·</span> Kottayam, Kerala</p>
          <a className={styles.textLink} href="#celebrations">Explore the celebrations <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.screen}>
          <FilmPlayer src={assets + "/royal-wedding-story.mp4"} poster={assets + "/poster.webp"} />
          <p>3D invitation film <span aria-hidden="true">·</span> 1 min 12 sec</p>
        </div>
      </section>
      <section className={styles.details} id="celebrations" aria-labelledby="celebrations-title">
        <p className={styles.eyebrow}>19–21 February 2027</p>
        <h2 id="celebrations-title">The celebrations</h2>
        <ol className={styles.timeline}>
          {celebrations.map(({ id, name, date, time, dateTime }) => (
            <li key={id}>
              <span className={styles.index} aria-hidden="true">{id}</span>
              <div><h3>{name}</h3><time dateTime={dateTime}>{date} · {time}</time></div>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.venue} aria-labelledby="venue-title">
        <p className={styles.eyebrow}>The setting</p>
        <h2 id="venue-title">Aambal Palace</h2>
        <p>Kottayam, Kerala</p>
        <p className={styles.note}>This is a fictional Occazn demo. The map opens Kottayam, not a wedding venue.</p>
        <div className={styles.actions}>
          <a href={directions} target="_blank" rel="noreferrer">View Kottayam on Maps</a>
          <a href={assets + "/sample-ceremony.ics"} download>Save sample date</a>
          <a href={share}>Share on WhatsApp</a>
        </div>
      </section>
      <footer className={styles.footer}><Link href="/#enquire">Create your own invitation with Occazn <span aria-hidden="true">↗</span></Link></footer>
    </main>
  );
}
