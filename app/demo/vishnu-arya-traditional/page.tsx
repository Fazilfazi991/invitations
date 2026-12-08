import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { TraditionalExperience } from "./experience";
import { Border, FallingFlowers, GardenFinale, Garlands, Lamp, LotusGarden, Pookalam, RibbonLetter, SaveTheDate, StoryAlbum, VenueAndRsvp } from "./interior";
import styles from "./traditional.module.css";

const media = "/invitations/vishnu-arya/traditional";
const weddingDay = "2027-02-14";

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

      <section className={styles.welcome} aria-labelledby="traditional-welcome" data-tr-chapter>
        <figure className={styles.portrait}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-tr-depth src={media + "/portrait.webp"} alt="Kerala mural-inspired illustration of Vishnu and Arya in traditional ivory and gold wedding attire" width={768} height={960} loading="lazy" />
        </figure>
        <div className={styles.welcomeText}>
          <Pookalam />
          <h2 id="traditional-welcome" data-tr-handwriting>Come, be part<br />of our day.</h2>
          <p>With the blessings of our elders, we invite you to witness our wedding and spend the day with the people we love.</p>
        </div>
      </section>

      <StoryAlbum />
      <LotusGarden />

      <section className={styles.families} aria-labelledby="traditional-families" data-tr-chapter>
        <Garlands />
        <Border />
        <div className={styles.sectionHead}>
          <h2 id="traditional-families">Together with<br />our families</h2>
        </div>
        <div className={styles.familyPair}>
          <div><h3 data-tr-handwriting>Vishnu</h3><p>Son of Rajeev and Sreelatha</p><p>Nalukettu House, Thrissur</p></div>
          <div><h3 data-tr-handwriting>Arya</h3><p>Daughter of Haridas and Devika</p><p>Thamara House, Thrissur</p></div>
        </div>
      </section>

      <SaveTheDate />

      <section className={styles.programme} id="ceremonies" aria-labelledby="traditional-programme" data-tr-chapter>
        <div className={styles.programmeSilk} aria-hidden="true"><i data-tr-silk="left" /><i data-tr-silk="right" /></div>
        <FallingFlowers />
        <div className={styles.programmeFrame}>
          <Border />
          <Garlands />
          <div className={styles.sectionHead}>
            <h2 id="traditional-programme">The Wedding Day</h2>
            <p><time dateTime={weddingDay}>Sunday, 14 February 2027</time></p>
          </div>
          <ol className={styles.programmeList}>
            <li>
              <Lamp />
              <div><h3>Muhurtham</h3><p className={styles.eventTime}><time dateTime="2027-02-14T11:00:00+05:30">11:00 AM</time>–<time dateTime="2027-02-14T11:45:00+05:30">11:45 AM</time> IST</p>
                <p>Join us for the wedding ceremony as our families gather beneath the mandapam.</p></div>
            </li>
            <li>
              <Lamp />
              <div><h3>Reception</h3><p className={styles.eventTime}><time dateTime="2027-02-14T18:00:00+05:30">6:00 PM</time> onwards IST</p>
                <p>Spend the evening with us over dinner and stories from both our families.</p></div>
            </li>
          </ol>
        </div>
      </section>

      <RibbonLetter />
      <VenueAndRsvp />
      <GardenFinale />
    </TraditionalExperience>
  );
}
