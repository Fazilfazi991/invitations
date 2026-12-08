"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./scenes.module.css";

const assets = "/invitations/ruby-romance";
const motionQuery = "(prefers-reduced-motion: no-preference)";
const roseMessage = "If I could choose again, I’d still find my way to you.";
export function RoseGarden({ petals, flourish }: { petals: ReactNode; flourish: ReactNode }) {
  return (
    <section className={styles.garden} id="ruby-rose-garden" data-ruby-scene aria-labelledby="ruby-garden-title">
      <div className={styles.gardenArt} data-scene-depth aria-hidden="true">
        <canvas width={288} height={512} data-bloom-frames />
      </div>
      <svg className={styles.vines} viewBox="0 0 380 570" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <path data-scene-ink pathLength="1" d="M2 564C108 527 12 388 56 320s12-147-31-205C7 88 10 50 26 15M47 401c-5-30-23-45-41-42 8 22 18 30 41 42Zm10-82c23-25 37-26 58-21-16 19-34 25-58 21Zm13-89c-2-37-18-63-38-63 9 26 16 44 38 63Zm-15-62c12-22 22-32 38-30-7 20-21 28-38 30ZM35 110C9 99 5 86 7 72c17 9 25 20 28 38Z" />
          <path data-scene-ink pathLength="1" d="M378 564c-106-37-10-176-54-244s-12-147 31-205c18-27 15-65-1-100m-21 386c5-30 23-45 41-42-8 22-18 30-41 42Zm-10-82c-23-25-37-26-58-21 16 19 34 25 58 21Zm-13-89c2-37 18-63 38-63-9 26-16 44-38 63Zm15-62c-12-22-22-32-38-30 7 20 21 28 38 30Zm20-58c26-11 30-24 28-38-17 9-25 20-28 38Z" />
        </g>
      </svg>
      {petals}
      <canvas data-scene-sparks className={styles.sparkCanvas} aria-hidden="true" />
      <header>
        {flourish}
        <h2 id="ruby-garden-title">In full bloom</h2>
      </header>
      <details className={styles.roseStory} data-scene-sound="bloom">
        <summary>
          <span className={styles.roseTarget}><span className={styles.visuallyHidden}>Tap the featured rose</span></span>
          <span className={styles.roseAction}>A secret in the roses</span>
        </summary>
        <blockquote>{roseMessage}</blockquote>
      </details>
    </section>
  );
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

export function DateJewelleryBox() {
  const details = useRef<HTMLDetailsElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const watchdog = useRef(0);
  const [phase, setPhase] = useState<"closed" | "loading" | "opening" | "revealed">("closed");

  useEffect(() => () => window.clearTimeout(watchdog.current), []);

  function reset() {
    window.clearTimeout(watchdog.current);
    film.current?.pause();
    setPhase("closed");
  }

  function finish() {
    window.clearTimeout(watchdog.current);
    film.current?.pause();
    if (details.current?.open) setPhase("revealed");
  }

  function playOpening() {
    const player = film.current;
    if (details.current?.open) return;
    if (!player || player.error || !window.matchMedia(motionQuery).matches) {
      setPhase("revealed");
      return;
    }
    setPhase("loading");
    if (!player.hasAttribute("src")) player.src = assets + "/date-reveal.mp4";
    if (player.readyState > 0) player.currentTime = 0;
    watchdog.current = window.setTimeout(finish, 1250);
    void player.play().catch(finish);
  }

  return (
    <details className={styles.jewellery} data-scene-sound="box" data-box-phase={phase} ref={details}
      onToggle={event => { if (!event.currentTarget.open) reset(); }}>
      <summary className={styles.boxControl} data-ruby-date-toggle onClick={playOpening}>
        <span className={styles.boxArt} aria-hidden="true">
          <video ref={film} muted playsInline preload="none" onPlaying={() => {
            if (!details.current?.open) return;
            window.clearTimeout(watchdog.current);
            setPhase("opening");
            watchdog.current = window.setTimeout(finish, 3400);
          }} onEnded={finish} onError={finish} />
        </span>
        <span className={styles.boxClosed}>Open the jewellery box</span>
        <span className={styles.boxOpen}>Close the jewellery box</span>
      </summary>
      <div className={styles.dateReveal}>
        <div className={styles.boxSparks} aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
        </div>
        <CalendarCard />
      </div>
    </details>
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

type Spark = { x: number; y: number; dx: number; dy: number; age: number; limit: number; radius: number };

function attachBloomFrames(canvas: HTMLCanvasElement, garden: HTMLElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;
  const art = new Image();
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
    art.src = assets + "/rose-frames.webp";
    observer.disconnect();
  }, { rootMargin: "320px 0px" });
  observer.observe(garden);
  return {
    update(progress: number) {
      frame = Math.round(progress * 15);
      draw();
    },
    detach() {
      observer.disconnect();
      art.onload = null;
      delete canvas.dataset.ready;
    },
  };
}
function attachSparkCanvas(canvas: HTMLCanvasElement) {
  const garden = canvas.parentElement;
  const context = canvas.getContext("2d");
  if (!garden || !context) return () => {};
  const particles: Spark[] = [];
  let frame = 0;
  let rect = canvas.getBoundingClientRect();
  let now = 0;
  function resize() {
    rect = canvas.getBoundingClientRect();
    const density = 1;
    canvas.width = Math.round(rect.width * density);
    canvas.height = Math.round(rect.height * density);
    context!.setTransform(density, 0, 0, density, 0, 0);
  }
  function draw(time: number) {
    const elapsed = Math.min(48, time - now);
    now = time;
    context!.clearRect(0, 0, rect.width, rect.height);
    for (let index = particles.length - 1; index >= 0; index--) {
      const spark = particles[index];
      spark.age += elapsed;
      if (spark.age > spark.limit) {
        particles.splice(index, 1);
        continue;
      }
      spark.x += spark.dx * elapsed;
      spark.y += spark.dy * elapsed;
      spark.dy += 0.00018 * elapsed;
      context!.globalAlpha = (1 - spark.age / spark.limit) * .86;
      context!.fillStyle = index % 3 === 0 ? "#fff0bd" : "#e9a150";
      context!.beginPath();
      context!.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
      context!.fill();
    }
    context!.globalAlpha = 1;
    frame = particles.length ? requestAnimationFrame(draw) : 0;
  }
  function emit(x: number, y: number, quantity: number) {
    for (let index = 0; index < quantity && particles.length < 64; index++) {
      particles.push({
        x, y, dx: (Math.random() - .5) * .16, dy: -.025 - Math.random() * .15,
        age: 0, limit: 330 + Math.random() * 550, radius: .65 + Math.random() * 1.75,
      });
    }
    if (frame) return;
    now = performance.now();
    frame = requestAnimationFrame(draw);
  }
  function pointer(event: PointerEvent) {
    rect = canvas.getBoundingClientRect();
    emit(event.clientX - rect.left, event.clientY - rect.top, 16);
  }
  function bloom() {
    emit(rect.width * .5, rect.height * .56, 26);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  garden.addEventListener("pointerdown", pointer, { passive: true });
  garden.addEventListener("ruby-bloom", bloom);
  return () => {
    observer.disconnect();
    garden.removeEventListener("pointerdown", pointer);
    garden.removeEventListener("ruby-bloom", bloom);
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, rect.width, rect.height);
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
            const canvas = scene.querySelector<HTMLCanvasElement>("[data-scene-sparks]");
            const frames = scene.querySelector<HTMLCanvasElement>("[data-bloom-frames]");
            const bloom = frames ? attachBloomFrames(frames, scene) : undefined;
            if (canvas) detach.push(attachSparkCanvas(canvas));
            if (bloom) detach.push(bloom.detach);
            const openingScene = scene.querySelector("h1") !== null;
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: scene, start: openingScene ? "top top" : "top 94%", end: openingScene ? "bottom top" : "top 17%", scrub: true,
                onEnter: canvas ? () => scene.dispatchEvent(new Event("ruby-bloom")) : undefined,
                onUpdate: bloom ? trigger => bloom.update(trigger.progress) : undefined },
            });
            const animate = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
              const elements = parts(selector);
              if (elements.length) timeline.fromTo(elements, from, { ...to, duration: 1, ease: "none" }, 0);
            };
            animate("[data-scene-depth]", { yPercent: 0, scale: openingScene ? 1 : 1.015 }, { yPercent: 2.5, scale: 1.055 });
            animate("[data-scene-ink]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0 });
            animate("[data-scene-petal]", { y: -16, rotation: -24 }, { y: 64, rotation: 42 });
            animate('[data-scene-curtain="left"]', { xPercent: 0 }, { xPercent: -19 });
            animate('[data-scene-curtain="right"]', { xPercent: 0 }, { xPercent: 19 });
            animate("[data-scene-photo]", { yPercent: 7, rotation: -6 }, { yPercent: 0, rotation: 3 });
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
