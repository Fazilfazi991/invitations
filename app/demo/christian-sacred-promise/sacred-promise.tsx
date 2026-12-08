"use client";

import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BibleChapter, CelebrationChapters, FamilyChapter, Finale, media, motionQuery, RingChapter, RsvpChapter, SacredHero } from "./chapters";
import styles from "./sacred.module.css";

type Phase = "cover" | "loading" | "film" | "doors" | "dissolving" | "open";
type Cue = "bells" | "paper" | "chime";

export function SacredPromise() {
  const root = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const soundEffect = useRef<HTMLAudioElement>(null);
  const phaseRef = useRef<Phase>("cover");
  const timeout = useRef(0);
  const [phase, setPhase] = useState<Phase>("cover");
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const soundEnabled = useRef(true);
  const opened = phase === "open";

  useEffect(() => {
    setReady(true);
    return () => window.clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (!ready || opened) return;
    const prior = document.documentElement.style.overflowY;
    document.documentElement.style.overflowY = "hidden";
    return () => { document.documentElement.style.overflowY = prior; };
  }, [opened, ready]);

  useEffect(() => {
    if (opened) titleRef.current?.focus({ preventScroll: true });
  }, [opened]);

  useEffect(() => {
    if (!opened || !root.current) return;
    const stage = root.current;
    let disposed = false;
    let revert: (() => void) | undefined;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting);
    });
    stage.querySelectorAll("[data-sacred-petals]").forEach(element => observer.observe(element));

    if (matchMedia(motionQuery).matches) {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const motion = gsap.matchMedia(stage);
        motion.add(motionQuery, () => {
          for (const chapter of stage.querySelectorAll<HTMLElement>("[data-sacred-chapter]")) {
            const timeline = gsap.timeline({ defaults: { duration: 1, ease: "none" }, scrollTrigger: {
              trigger: chapter, start: "top bottom", end: "top 26%", scrub: .4,
            } });
            const layer = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars, offset = 0) => {
              const nodes = chapter.querySelectorAll(selector);
              if (nodes.length) timeline.fromTo(nodes, from, to, offset);
            };
            layer("[data-sacred-depth]", { scale: 1.035, yPercent: -3 }, { scale: 1.1, yPercent: 3 });
            layer("[data-sacred-prism]", { rotation: -21, xPercent: -11 }, { rotation: -6, xPercent: 12 });
            layer("[data-sacred-ink]", { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0 });
            layer("[data-sacred-bloom]", { scale: .56, rotation: -12, transformOrigin: "center" }, { scale: 1, rotation: 0, stagger: .055 });
            layer("[data-sacred-silk]", { rotation: -16, xPercent: -16 }, { rotation: 2, xPercent: 7 });
            layer("[data-sacred-family]", { clipPath: "inset(12% 0 82% 0)", yPercent: 6 }, { clipPath: "inset(0 0 0 0)", yPercent: 0, stagger: .13 });
            layer("[data-sacred-signature]", { "--signature-ink": 0 }, { "--signature-ink": 1, stagger: .1 }, .12);
          }
        });
        revert = () => motion.revert();
      }).catch(() => {});
    }
    return () => { disposed = true; observer.disconnect(); revert?.(); };
  }, [opened]);

  function transition(next: Phase) {
    window.clearTimeout(timeout.current);
    phaseRef.current = next;
    setPhase(next);
  }

  function unlock() {
    player.current?.pause();
    window.scrollTo({ top: 0, behavior: "instant" });
    transition("open");
  }

  function drawDoors() {
    if (phaseRef.current !== "loading" && phaseRef.current !== "film") return;
    player.current?.pause();
    transition("doors");
    timeout.current = window.setTimeout(unlock, 760);
  }

  function finishEntrance() {
    if (phaseRef.current !== "film") return;
    transition("dissolving");
    timeout.current = window.setTimeout(unlock, 220);
  }

  function cue(name: Cue) {
    const sound = soundEffect.current;
    if (!sound || !soundEnabled.current) return;
    sound.src = `${media}/${name}.mp3`;
    sound.volume = name === "bells" ? .42 : .27;
    void sound.play().catch(() => {});
  }

  function playMusic() {
    const track = music.current;
    if (!track) return;
    soundEnabled.current = true;
    track.volume = .55;
    void track.play().catch(() => setPlaying(false));
  }

  function openDoors(skip = false) {
    const playEntrance = !skip && matchMedia(motionQuery).matches;
    if (phaseRef.current === "cover") {
      playMusic();
      if (playEntrance) cue("bells");
    } else if (!skip) return;
    if (!playEntrance) { unlock(); return; }
    transition("loading");
    const film = player.current;
    if (!film || film.error || !film.canPlayType("video/mp4")) { drawDoors(); return; }
    timeout.current = window.setTimeout(drawDoors, 2400);
    void film.play().catch(drawDoors);
  }

  return <div className={styles.invitation} ref={root} data-sacred-phase={phase}>
    <audio ref={music} src={`${media}/soundtrack.mp3`} loop preload="none" aria-hidden="true"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
    <audio ref={soundEffect} preload="none" aria-hidden="true" />
    {opened && <button type="button" className={styles.musicButton} aria-label={playing ? "Pause wedding music" : "Play wedding music"} aria-pressed={playing}
      onClick={() => {
        if (playing) { soundEnabled.current = false; music.current?.pause(); soundEffect.current?.pause(); }
        else playMusic();
      }}>
      {playing ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />}
    </button>}
    {!opened && <section className={styles.gate} aria-label="The Sacred Promise opening">
      <div className={styles.gateArtwork}>
        <div className={styles.gateBed} aria-hidden="true" />
        <div className={styles.gateDoors} aria-hidden="true"><i /><i /></div>
        <video ref={player} className={styles.gateFilm} src={`${media}/opening.mp4`} preload="metadata" playsInline muted aria-hidden="true" disablePictureInPicture
          onPlaying={event => {
            if (phaseRef.current !== "loading") return;
            transition("film");
            const { duration } = event.currentTarget;
            timeout.current = window.setTimeout(finishEntrance, Number.isFinite(duration) && duration > 0 ? duration * 1000 + 750 : 9500);
          }} onEnded={finishEntrance} onError={drawDoors} />
        {(phase === "cover" || phase === "loading") && <>
          <div className={styles.gateNameplate} aria-hidden="true">
            <p>The Sacred Promise</p>
            <strong>J <em>&amp;</em> A</strong>
          </div>
          <button type="button" className={styles.gateTrigger} aria-label="Open the church doors" aria-busy={phase === "loading"}
            disabled={!ready || phase === "loading"} onClick={() => openDoors()}>
            <span>{phase === "loading" ? "Opening the doors…" : "Open the church doors"} <ArrowRight size={15} aria-hidden="true" /></span>
          </button>
        </>}
        {phase !== "cover" && <p className={styles.srOnly} role="status">Opening the invitation.</p>}
      </div>
      <button type="button" className={styles.skip} onClick={() => openDoors(true)}>{phase === "cover" ? "Read invitation" : "Skip opening"}</button>
    </section>}
    <noscript><style>{`.${styles.gate}{display:none}`}</style></noscript>
    <main inert={ready && !opened}>
      <SacredHero opened={opened} titleRef={titleRef} />
      <BibleChapter sound={() => cue("paper")} />
      <RingChapter sound={() => cue("chime")} />
      <FamilyChapter />
      <CelebrationChapters />
      <RsvpChapter />
      <Finale opened={opened} />
    </main>
  </div>;
}
