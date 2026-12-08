"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./scenes.module.css";

const assets = "/invitations/ruby-romance";
const motionQuery = "(prefers-reduced-motion: no-preference)";
export function RoseGarden() {
  return (
    <section className={styles.conservatory} id="ruby-rose-garden" data-ruby-scene aria-labelledby="ruby-garden-title">
      <div className={styles.conservatoryArt} data-scene-depth aria-hidden="true">
        <canvas width={360} height={640} data-bloom-frames="conservatory-frames.webp" data-frame-count="20" />
      </div>
      <div className={styles.gardenCurtains} aria-hidden="true">
        <i data-scene-curtain="left" /><i data-scene-curtain="right" />
      </div>
      <p className={`${styles.eyebrow} ${styles.gardenLabel}`} id="ruby-garden-title">The rose conservatory</p>
      <blockquote data-scene-writing>If I could choose again,<br />I’d still find my way to you.</blockquote>
    </section>
  );
}

export function RubyFilm({ file, className }: { file: string; className: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current;
    const invitation = player?.closest<HTMLElement>("[data-ruby-phase]");
    if (!player || !invitation) return;
    const motion = matchMedia(motionQuery);
    let nearby = false;
    let onscreen = false;
    function sync() {
      if (!player || !invitation) return;
      const phase = invitation.dataset.rubyPhase;
      if (motion.matches && nearby && (phase === "film" || phase === "entered") && !player.hasAttribute("src")) {
        player.src = `${assets}/${file}`;
      }
      if (motion.matches && onscreen && phase === "entered" && !document.hidden) void player.play().catch(() => {});
      else player.pause();
    }
    const approach = new IntersectionObserver(([entry]) => { nearby = entry.isIntersecting; sync(); }, { rootMargin: "180px 0px" });
    const view = new IntersectionObserver(([entry]) => { onscreen = entry.intersectionRatio >= .17; sync(); }, { threshold: .17 });
    const gate = new MutationObserver(sync);
    approach.observe(player);
    view.observe(player);
    gate.observe(invitation, { attributes: true, attributeFilter: ["data-ruby-phase"] });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      approach.disconnect();
      view.disconnect();
      gate.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [file]);
  return <video ref={video} className={className} preload="metadata" muted playsInline loop aria-hidden="true"
    onPlaying={event => { event.currentTarget.dataset.ready = "true"; }}
    onError={event => { delete event.currentTarget.dataset.ready; }} />;
}

function CalendarCard() {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className={styles.calendarCard}>
      <p>February <span>2027</span></p>
      <table aria-label="February 2027. The wedding is on Sunday the 21st.">
        <thead><tr>{weekDays.map(day => <th scope="col" key={day}>{day}</th>)}</tr></thead>
        <tbody>{[0, 1, 2, 3].map(week => <tr key={week}>
          {weekDays.map((day, index) => {
            const date = week * 7 + index + 1;
            return <td key={day}>{date === 21 ? <time dateTime="2027-02-21" aria-label="21, wedding day">21</time> : date}</td>;
          })}
        </tr>)}</tbody>
      </table>
    </div>
  );
}

type BoxPhase = "closed" | "opening" | "revealed" | "closing";

export function DateJewelleryBox() {
  const film = useRef<HTMLVideoElement>(null);
  const phaseRef = useRef<BoxPhase>("closed");
  const watchdog = useRef(0);
  const [phase, setPhase] = useState<BoxPhase>("closed");
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => window.clearTimeout(watchdog.current), []);

  function transition(next: BoxPhase) {
    phaseRef.current = next;
    setPhase(next);
  }

  function settle() {
    const current = phaseRef.current;
    if (current !== "opening" && current !== "closing") return;
    window.clearTimeout(watchdog.current);
    film.current?.pause();
    transition(current === "opening" ? "revealed" : "closed");
    setPlaying(false);
  }

  function toggle() {
    const current = phaseRef.current;
    if (current !== "closed" && current !== "revealed") return;
    const open = current === "closed";
    const player = film.current;
    if (!player || !matchMedia(motionQuery).matches) {
      transition(open ? "revealed" : "closed");
      return;
    }

    transition(open ? "opening" : "closing");
    player.src = assets + (open ? "/date-reveal.mp4" : "/date-fold.mp4");
    const incoming = player.src;
    watchdog.current = window.setTimeout(settle, 1400);
    void player.play().catch(() => { if (player.src === incoming) settle(); });
  }

  const busy = phase === "opening" || phase === "closing";
  const open = phase === "revealed";
  return (
    <div className={styles.jewellery} data-box-phase={phase} data-box-playing={playing}>
      <div className={styles.boxArt} aria-hidden="true">
        <video ref={film} muted playsInline preload="none" onPlaying={event => {
          if (phaseRef.current !== "opening" && phaseRef.current !== "closing") return;
          setPlaying(true);
          window.clearTimeout(watchdog.current);
          const duration = event.currentTarget.duration;
          watchdog.current = window.setTimeout(settle, Number.isFinite(duration) ? duration * 1000 + 650 : 3800);
        }} onEnded={settle} onError={settle} />
      </div>
      <button type="button" className={styles.boxControl} data-ruby-date-toggle data-box-cue={phase === "closed"}
        aria-label={open ? "Close the jewellery box" : "Open the jewellery box"}
        aria-expanded={open} aria-controls="ruby-wedding-calendar" aria-disabled={busy || undefined} onClick={toggle}>
        <span className={styles.boxHint} aria-hidden="true">Tap the clasp</span>
      </button>
      <div className={styles.dateReveal} id="ruby-wedding-calendar" aria-hidden={!open}>
        <div className={styles.boxSparks} aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
        </div>
        <CalendarCard />
      </div>
    </div>
  );
}

export function LetterEnvelope() {
  return (
    <details className={styles.envelope} data-scene-sound="paper">
      <summary data-ruby-letter-toggle>
        <span className={styles.envelopeSurface} aria-hidden="true">
          <span className={styles.flap} />
          <span className={styles.ribbon} />
          <span className={styles.bow}><i /><i /></span>
          <span className={styles.seal}>A<span> &amp; </span>M</span>
        </span>
        <span className={styles.letterClosed}>Untie our letter</span>
        <span className={styles.letterOpen}>Fold the letter</span>
      </summary>
      <div className={styles.paper}>
        <p>Dear family and friends,</p>
        <p>The evenings we remember best are the ones spent around a table with the people we love. We would love for you to be at ours as we begin our marriage.</p>
        <p>With all our love,</p>
        <span>Aditya &amp; Meera</span>
      </div>
    </details>
  );
}

function attachBloomFrames(canvas: HTMLCanvasElement, garden: HTMLElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;
  const art = new Image();
  const count = Number(canvas.dataset.frameCount);
  let frame = 0;
  let drawn = -1;
  function draw() {
    if (!art.complete || !art.naturalWidth || drawn === frame) return;
    const { width, height } = canvas;
    context!.drawImage(art, (frame % 4) * width, Math.floor(frame / 4) * height, width, height, 0, 0, width, height);
    drawn = frame;
    canvas.dataset.ready = "true";
  }
  art.onload = draw;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    art.src = assets + "/" + canvas.dataset.bloomFrames;
    observer.disconnect();
  }, { rootMargin: "320px 0px" });
  observer.observe(garden);
  return {
    update(progress: number) {
      frame = Math.round(progress * (count - 1));
      draw();
    },
    detach() {
      observer.disconnect();
      art.onload = null;
      delete canvas.dataset.ready;
    },
  };
}
export function RubySceneMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrapper = marker.current?.closest<HTMLElement>("[data-ruby-scenes]");
    const invitation = wrapper?.closest<HTMLElement>("[data-ruby-phase]");
    if (!wrapper || !invitation) return;
    let destroyed = false;
    let initialized = false;
    let cleanup: (() => void) | undefined;
    const preference = window.matchMedia(motionQuery);
    const start = () => {
      const phase = invitation.dataset.rubyPhase;
      if (initialized || !preference.matches || (phase !== "film" && phase !== "entered")) return;
      initialized = true;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (destroyed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add(motionQuery, () => {
          const detach: (() => void)[] = [];
          for (const scene of wrapper.querySelectorAll<HTMLElement>("[data-ruby-scene]")) {
            const parts = (selector: string) => [...scene.querySelectorAll(selector)].filter(node => node.closest("[data-ruby-scene]") === scene);
            const frames = scene.querySelector<HTMLCanvasElement>("[data-bloom-frames]");
            const bloom = frames ? attachBloomFrames(frames, scene) : undefined;
            if (bloom) detach.push(bloom.detach);
            const openingScene = scene.querySelector("h1") !== null;
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: scene, start: openingScene ? "top top" : "top 94%", end: openingScene ? "bottom top" : "top 17%", scrub: true,
                onUpdate: bloom ? trigger => bloom.update(trigger.progress) : undefined },
            });
            const animate = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
              const elements = parts(selector);
              if (elements.length) timeline.fromTo(elements, from, { ...to, duration: 1, ease: "none" }, 0);
            };
            animate("[data-scene-depth]", { yPercent: 0, scale: openingScene ? 1 : 1.015 }, { yPercent: 2.5, scale: 1.055 });
            animate("[data-scene-ink]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0 });
            animate("[data-scene-petal]", { y: -16, rotation: -24 }, { y: 64, rotation: 42 });
            animate('[data-scene-curtain="left"]', { xPercent: 0 }, { xPercent: -56 });
            animate('[data-scene-curtain="right"]', { xPercent: 0 }, { xPercent: 56 });
            animate("[data-scene-photo]", { yPercent: 31, rotation: -8, scale: .85 }, { yPercent: -4, rotation: 3, scale: 1 });
            animate("[data-scene-writing]", { clipPath: "inset(-12% 99% -18% -9%)" }, { clipPath: "inset(-12% -9% -18% -9%)" });
          }
          return () => detach.forEach(dispose => dispose());
        }, wrapper);
        const refresh = (event: Event) => {
          if (event.target instanceof HTMLElement && event.target.querySelector("[data-ruby-letter-toggle]")) ScrollTrigger.refresh(true);
        };
        wrapper.addEventListener("toggle", refresh, true);
        cleanup = () => {
          wrapper.removeEventListener("toggle", refresh, true);
          media.revert();
        };
      }).catch(() => {});
    };
    const changeObserver = new MutationObserver(start);
    changeObserver.observe(invitation, { attributes: true, attributeFilter: ["data-ruby-phase"] });
    preference.addEventListener("change", start);
    start();
    return () => {
      destroyed = true;
      changeObserver.disconnect();
      preference.removeEventListener("change", start);
      cleanup?.();
    };
  }, []);

  return <span ref={marker} hidden />;
}
