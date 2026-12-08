import type { Metadata } from "next";
import { ArrowDown, Church, Heart, Sparkles } from "lucide-react";
import { GardenFilm, HeavenExperience } from "./experience";
import { Album, Butterfly, DateEnvelope, Directions, GardenArch, Pearls, Reply, SilkLetter } from "./interactions";
import styles from "./heaven.module.css";

const route = "https://occazn.com/demo/christian-heaven-forever";
const assets = "/invitations/christian-heaven-forever";

export const metadata: Metadata = {
  title: "Joel & Anna · Heaven & Forever | Occazn",
  description: "Untie the silk bow and join Joel and Anna in an enchanted wedding garden. A Christian wedding invitation demonstration by Occazn.",
  alternates: { canonical: route },
  openGraph: {
    title: "Joel & Anna · Heaven & Forever",
    description: "An enchanted garden wedding invitation by Occazn.",
    images: [{ url: "https://occazn.com" + assets + "/hero.webp", alt: "A softly lit wedding garden with white roses, powder-blue silk and a fountain" }],
  },
};

export default function HeavenAndForever() {
  return (
    <HeavenExperience>
      <section className={styles.hero} aria-labelledby="heaven-names">
        <GardenFilm source="garden-loop.mp4" art="hero.webp" />
        <Pearls />
        <Butterfly position="left" /><Butterfly position="right" />
        <div className={styles.heroNames}>
          <p className={styles.kicker}>Heaven &amp; Forever</p>
          <h1 id="heaven-names" tabIndex={-1}>Joel <em>&amp;</em> Anna</h1>
          <p><time dateTime="2027-02-28">Sunday, 28 February 2027</time><br />Kottayam, Kerala</p>
          <a className={styles.scrollLink} href="#heaven-verse" aria-label="Continue to the wedding verse"><ArrowDown size={19} aria-hidden="true" /></a>
        </div>
      </section>

      <section className={styles.verse} id="heaven-verse" data-heaven-scene aria-labelledby="heaven-verse-title">
        <div className={styles.verseArt} aria-hidden="true" data-heaven-depth />
        <GardenArch /><Butterfly position="left" /><Butterfly position="right" />
        <div className={styles.verseCopy}>
          <h2 id="heaven-verse-title">Written in heaven</h2>
          <blockquote data-heaven-ink>“Love never fails.”</blockquote>
          <p>1 Corinthians 13:8 <span>(NIV)</span></p>
          <small><a href="https://www.biblica.com/permissions/">Holy Bible, New International Version®, NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.® Used by permission. All rights reserved worldwide.</a></small>
        </div>
      </section>

      <Album />
      <DateEnvelope />
      <SilkLetter />

      <section className={styles.ceremony} id="heaven-ceremony" data-heaven-scene aria-labelledby="heaven-ceremony-title">
        <div className={styles.ceremonyArt} aria-hidden="true" data-heaven-depth />
        <div className={styles.veils} aria-hidden="true"><i data-heaven-veil /><i data-heaven-veil-end /></div>
        <Pearls />
        <div className={styles.eventText}>
          <Church size={26} strokeWidth={1.35} aria-hidden="true" />
          <h2 id="heaven-ceremony-title">Wedding ceremony</h2>
          <p><time dateTime="2027-02-28T11:00:00+05:30">11:00 AM IST</time></p>
          <h3>St. Raphael’s Chapel</h3>
          <p>Rosebrook, Kottayam</p>
          <p className={styles.eventNote}>Join us for our wedding service and the blessing of our marriage.</p>
          <Directions />
        </div>
      </section>

      <section className={styles.reception} id="heaven-reception" data-heaven-scene aria-labelledby="heaven-reception-title">
        <div className={styles.receptionArt} aria-hidden="true" data-heaven-depth />
        <div className={styles.veils} aria-hidden="true"><i data-heaven-veil /><i data-heaven-veil-end /></div>
        <Pearls />
        <div className={styles.eventText}>
          <Sparkles size={25} strokeWidth={1.35} aria-hidden="true" />
          <h2 id="heaven-reception-title">Reception</h2>
          <p><time dateTime="2027-02-28T12:30:00+05:30">12:30 PM IST</time> onwards</p>
          <h3>The Ivory Grove Hall</h3>
          <p>Kottayam, Kerala</p>
          <p className={styles.eventNote}>Stay for lunch, music and an afternoon together.</p>
          <Directions />
        </div>
      </section>

      <Reply />
      <footer className={styles.finale} id="heaven-finale" data-heaven-scene aria-labelledby="heaven-finale-title">
        <GardenFilm source="garden-finale.mp4" art="garden-finale.webp" />
        <div className={styles.veils} aria-hidden="true"><i data-heaven-veil /><i data-heaven-veil-end /></div>
        <Pearls /><Butterfly position="left" /><Butterfly position="right" />
        <div className={styles.finaleText}>
          <Heart size={25} strokeWidth={1.2} aria-hidden="true" />
          <h2 id="heaven-finale-title" data-heaven-ink>See you in the garden.</h2>
          <p>We would love to share this day and receive your prayers for the life we’re beginning together.</p>
          <p className={styles.finaleNames}>With love, Joel &amp; Anna</p>
          <p className={styles.demo}>An Occazn demonstration. The couple, venues and wedding details are fictional.</p>
          <a className={styles.link} href="/">Explore Occazn</a>
        </div>
      </footer>
    </HeavenExperience>
  );
}
