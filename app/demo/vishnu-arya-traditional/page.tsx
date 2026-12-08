import type { Metadata } from "next";
import { ArrowDown, MapPin } from "lucide-react";
import { TraditionalExperience } from "./experience";
import styles from "./traditional.module.css";

const media = "/invitations/vishnu-arya/traditional";
const weddingDay = "2027-02-14";
const story = [
  { year: "2019", title: "A first hello", description: "They met while helping to lay a pookalam at a college Onam celebration. Vishnu stayed to help Arya finish the last ring of flowers." },
  { year: "2022", title: "A story of their own", description: "Calls between busy days turned into Sunday walks and a shared habit of saving each other a book to read." },
  { year: "2026", title: "The quiet yes", description: "Over tea in a familiar courtyard, they decided that the everyday life they had made together was the one they wanted to keep." },
];

export const metadata: Metadata = {
  title: "Vishnu & Arya · Traditional Love Story | Occazn",
  description: "A rosewood and lotus wedding invitation demo, inspired by the warmth of a Kerala Hindu wedding.",
  alternates: { canonical: "https://occazn.com/demo/vishnu-arya-traditional" },
  openGraph: {
    title: "Vishnu & Arya · Traditional Love Story",
    description: "A Kerala Hindu wedding invitation demonstration by Occazn.",
    images: [{ url: "https://occazn.com" + media + "/hero.webp", alt: "Traditional Kerala wedding artwork in rosewood and antique gold" }],
  },
};

function Lotus({ className }: { className?: string }) {
  return <span className={`${styles.lotus} ${className ?? ""}`} data-tr-lotus aria-hidden="true">
    <i /><i /><i /><i /><i />
  </span>;
}

function Jasmine() {
  return <div aria-hidden="true" className={styles.jasmine} data-tr-garland>
    {Array.from({ length: 13 }, (_, index) => <i key={index} />)}
  </div>;
}

function CeremonyLamp() {
  return <div className={styles.lamp} aria-hidden="true"><i data-tr-flame /><span /></div>;
}

export default function TraditionalLoveStory() {
  return (
    <TraditionalExperience>
      <section className={styles.hero} aria-labelledby="traditional-names">
        <div className={styles.heroScene}>
          {/* The still and opening footage share the same art direction and aspect ratio. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media + "/hero.webp"} alt="" fetchPriority="high" />
        </div>
        <div className={styles.heroNames}>
          <p className={styles.kicker}>A Kerala wedding invitation</p>
          <h1 tabIndex={-1} id="traditional-names">Vishnu <em>&amp;</em> Arya</h1>
          <p><time dateTime={weddingDay}>Sunday, 14 February 2027</time><span aria-hidden="true"> · </span>Thrissur, Kerala</p>
          <a className={styles.scrollLink} href="#their-story" aria-label="Scroll to Our Story"><ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className={styles.welcome} aria-labelledby="traditional-welcome">
        <figure className={styles.portrait} data-tr-parallax>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media + "/portrait.webp"} alt="Kerala mural-inspired illustration of Vishnu and Arya in traditional ivory and gold wedding attire" width={768} height={960} loading="lazy" />
        </figure>
        <div className={styles.welcomeText}>
          <Lotus />
          <p className={styles.kicker}>With our families</p>
          <h2 id="traditional-welcome">Come, be part<br />of our day.</h2>
          <p>With the blessings of our elders, we invite you to witness our wedding and spend the day with the people we love.</p>
        </div>
      </section>

      <section className={styles.story} id="their-story" aria-labelledby="traditional-story">
        <Jasmine />
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>Vishnu &amp; Arya</p>
          <h2 id="traditional-story">Our Story</h2>
        </div>
        <ol className={styles.timeline} data-tr-timeline>
          {story.map(({ year, title, description }) => (
            <li key={year}>
              <time dateTime={year}>{year}</time>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.families} aria-labelledby="traditional-families">
        <div className={styles.sectionHead}>
          <Lotus />
          <h2 id="traditional-families">Together with our families</h2>
        </div>
        <div className={styles.familyPair}>
          <div><h3>Vishnu</h3><p>Son of Rajeev and Sreelatha</p><p>Nalukettu House, Thrissur</p></div>
          <div><h3>Arya</h3><p>Daughter of Haridas and Devika</p><p>Thamara House, Thrissur</p></div>
        </div>
      </section>

      <section className={styles.date} id="wedding-date" aria-labelledby="traditional-date">
        <Jasmine />
        <div className={styles.dateFrame} data-tr-border>
          <Lotus />
          <h2 id="traditional-date">Save the date</h2>
          <details className={styles.dateCard}>
            <summary><span className={styles.actionClosed}>Open the date card</span><span className={styles.actionOpen}>Close the date card</span></summary>
            <div className={styles.dateContents}>
              <time dateTime={weddingDay}><span>14</span><span>February 2027</span></time>
              <p>Sunday · Thrissur, Kerala</p>
              <a href="#ceremonies">See the wedding programme</a>
            </div>
          </details>
        </div>
      </section>

      <section className={styles.programme} id="ceremonies" aria-labelledby="traditional-programme">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>Sunday, 14 February 2027</p>
          <h2 id="traditional-programme">The Wedding Day</h2>
        </div>
        <ol className={styles.programmeList}>
          <li>
            <CeremonyLamp />
            <div><h3>Muhurtham</h3><p className={styles.eventTime}><time dateTime="2027-02-14T11:00:00+05:30">11:00 AM</time>–<time dateTime="2027-02-14T11:45:00+05:30">11:45 AM</time> IST</p>
              <p>Join us for the wedding ceremony as our families gather beneath the mandapam.</p></div>
          </li>
          <li>
            <CeremonyLamp />
            <div><h3>Reception</h3><p className={styles.eventTime}><time dateTime="2027-02-14T18:00:00+05:30">6:00 PM</time> onwards IST</p>
              <p>Spend the evening with us over dinner and stories from both our families.</p></div>
          </li>
        </ol>
      </section>

      <section className={styles.venue} id="venue" aria-labelledby="traditional-venue">
        <MapPin size={27} strokeWidth={1.3} aria-hidden="true" />
        <h2 id="traditional-venue">Sree Lakshmi Convention Centre</h2>
        <p>Thrissur, Kerala</p>
        <small>Fictional venue for this invitation demo</small>
      </section>

      <section className={styles.letter} id="wedding-letter" aria-labelledby="traditional-letter">
        <div className={styles.letterWrap}>
          <Lotus />
          <h2 id="traditional-letter">A letter from us</h2>
          <details className={styles.letterCard}>
            <summary><span className={styles.actionClosed}>Unfold the letter</span><span className={styles.actionOpen}>Fold the letter</span></summary>
            <div className={styles.letterContents}>
              <p>Dear friends and family,</p>
              <p>Some of you have known us since childhood. Some of you met us only recently. All of you have a place in this day. We would love to look up from the ceremony and see your familiar faces around us.</p>
              <p>With love, <em>Vishnu &amp; Arya</em></p>
            </div>
          </details>
        </div>
      </section>

      <footer className={styles.closing}>
        <Lotus />
        <div className={styles.petals} data-tr-petals aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
        </div>
        <p className={styles.kicker}>With love and gratitude</p>
        <h2>Thank you.</h2>
        <p>We look forward to seeing you in Thrissur.</p>
        <a href="/">Occazn</a>
      </footer>
    </TraditionalExperience>
  );
}
