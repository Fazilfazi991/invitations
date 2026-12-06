import { assets } from "./details";
import "./verse.css";

export function QuranVerse() {
  return (
    <section id="ff-quran-verse" className="ff-verse ff-scene" aria-label="Qur’an 78:8">
      <div className="ff-verse-botanicals" data-ff-parallax aria-hidden="true" />
      <div className="ff-petals ff-verse-petals" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="ff-verse-layout">
        <blockquote className="ff-verse-copy" data-ff-verse>
          <div className="ff-verse-marker" data-ff-divider aria-hidden="true"><i /></div>
          <p className="ff-verse-arabic" lang="ar" dir="rtl" data-ff-verse-line>وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
          <p className="ff-verse-translation" data-ff-verse-line>“And We created you in pairs.”</p>
          <cite data-ff-verse-line>Qur’an 78:8</cite>
        </blockquote>
        <figure className="ff-verse-art" data-ff-parallax>
          {/* Arch framing uses the local illustration’s intrinsic dimensions to prevent a shift during load. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets + "/couple-illustration.webp"} alt="Illustrated bride and groom seen from behind under a flowering garden arch" width={760} height={1140} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
