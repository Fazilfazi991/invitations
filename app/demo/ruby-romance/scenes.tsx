"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./scenes.module.css";

const assets = "/invitations/ruby-romance";
const motionQuery = "(prefers-reduced-motion: no-preference)";
const roseMessage = "If I could choose again, I’d still find my way to you.";
const rosePositions = [
  ["18%", "59%", "0.66", "-20deg"],
  ["26%", "76%", "0.88", "19deg"],
  ["51%", "50%", "1.18", "13deg"],
  ["68%", "72%", "0.84", "-13deg"],
  ["81%", "59%", "0.75", "18deg"],
];

function Rose({ index }: { index: number }) {
  const [left, top, scale, rotation] = rosePositions[index];
  return (
    <div className={styles.roseAnchor} style={{ left, top, transform: `rotate(${rotation}) scale(${scale})` }}>
      <svg className={styles.rose} viewBox="0 0 180 180" aria-hidden="true">
        <defs>
          <radialGradient id={`ruby-outer-${index}`} cx=".47" cy=".36" r=".64">
            <stop stopColor="#bd2f50" />
            <stop offset=".48" stopColor="#831229" />
            <stop offset=".92" stopColor="#440813" />
            <stop offset="1" stopColor="#a43f4a" />
          </radialGradient>
          <radialGradient id={`ruby-inner-${index}`} cx=".46" cy=".32" r=".6">
            <stop stopColor="#dc6f6a" />
            <stop offset=".58" stopColor="#9a2440" />
            <stop offset="1" stopColor="#5d0b24" />
          </radialGradient>
        </defs>
        <g className={styles.bloom} data-scene-bloom>
          <path fill="#433528" d="M43 96C21 90 17 65 8 63c30-1 44 7 49 22M113 136c5 24 25 26 44 27-7-22-20-36-34-38M139 70c19-12 29-24 33-45-20 7-38 17-45 36" />
          <g fill={`url(#ruby-outer-${index})`} stroke="#ab394348" strokeWidth="1.5">
            <path d="M96 84C58 68 38 33 56 22c25-15 59-19 76 9 8 17-11 49-36 53Z" />
            <path d="M91 101C55 116 33 118 22 86s8-54 32-52c17 5 39 38 37 67Z" />
            <path d="M91 93c28-38 53-52 68-34 20 26 13 65-12 68-21 2-52-11-56-34Z" />
            <path d="M83 96c21-7 56-1 62 25 5 18-17 38-48 42-20 3-36-24-33-47 1-10 6-17 19-20Z" />
            <path d="M94 108c-4 24-18 42-43 34-24-8-37-42-18-57 17-13 44-3 61 23Z" />
          </g>
          <g data-scene-rose-petals fill={`url(#ruby-inner-${index})`} stroke="#dd756744" strokeWidth="1.3">
            <path d="M92 107C60 108 41 89 49 65c9-29 41-39 59-20 12 13 9 47-16 62Z" />
            <path d="M77 97c1-34 18-56 45-45 26 9 28 38 12 56-13 17-42 15-57-11Z" />
            <path d="M72 80c9 0 19 1 33 15 13 12 11 29-7 36-17 7-42-1-48-19-6-22 4-29 22-32Z" />
            <path d="M89 106c-17-9-17-30-6-40 12-11 34-4 41 6 11 17-9 32-35 34Z" />
            <path fill="#651125" d="M86 96c-5-7-2-16 5-19 10-6 23-1 20 10-3 9-13 15-25 9Z" />
            <path fill="#d26369" d="M87 94c2-9 11-16 17-10 4 3-7 10-17 10Z" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function RoseGarden({ petals, flourish }: { petals: ReactNode; flourish: ReactNode }) {
  return (
    <section className={styles.garden} id="ruby-rose-garden" data-ruby-scene aria-labelledby="ruby-garden-title">
      <div className={styles.gardenArt} data-scene-depth aria-hidden="true">
        <video data-bloom-film muted playsInline preload="none" />
      </div>
      <svg className={styles.vines} viewBox="0 0 380 570" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <path data-scene-ink pathLength="1" d="M2 564C108 527 12 388 56 320s12-147-31-205C7 88 10 50 26 15M47 401c-5-30-23-45-41-42 8 22 18 30 41 42Zm10-82c23-25 37-26 58-21-16 19-34 25-58 21Zm13-89c-2-37-18-63-38-63 9 26 16 44 38 63Zm-15-62c12-22 22-32 38-30-7 20-21 28-38 30ZM35 110C9 99 5 86 7 72c17 9 25 20 28 38Z" />
          <path data-scene-ink pathLength="1" d="M378 564c-106-37-10-176-54-244s-12-147 31-205c18-27 15-65-1-100m-21 386c5-30 23-45 41-42-8 22-18 30-41 42Zm-10-82c-23-25-37-26-58-21 16 19 34 25 58 21Zm-13-89c2-37 18-63 38-63-9 26-16 44-38 63Zm15-62c-12-22-22-32-38-30 7 20 21 28 38 30Zm20-58c26-11 30-24 28-38-17 9-25 20-28 38Z" />
        </g>
      </svg>
      {petals}
      <div className={styles.bloomBed} aria-hidden="true">{rosePositions.map((_, index) => <Rose key={index} index={index} />)}</div>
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
    if (!player.hasAttribute("src")) player.src = assets + "/box-opening.mp4";
    if (player.readyState > 0) player.currentTime = 0;
    watchdog.current = window.setTimeout(finish, 2800);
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
            watchdog.current = window.setTimeout(finish, 5600);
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

function attachBloomFilm(film: HTMLVideoElement, garden: HTMLElement) {
  let progress = 0;
  let lastSeek = -1;
  const position = () => {
    if (!Number.isFinite(film.duration) || film.readyState < 2 || film.seeking) return;
    const next = Math.max(0, Math.min(film.duration - .045, film.duration * progress));
    if (Math.abs(lastSeek - next) < .085) return;
    film.currentTime = next;
    lastSeek = next;
  };
  const show = () => {
    if (film.readyState < 2 || film.seeking) return;
    film.dataset.bloomReady = "true";
    position();
  };
  const hide = () => { delete film.dataset.bloomReady; };
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    film.src = assets + "/rose-bloom.mp4";
    film.preload = "auto";
    observer.disconnect();
  }, { rootMargin: "240px 0px" });
  observer.observe(garden);
  film.addEventListener("loadeddata", show);
  film.addEventListener("canplay", show);
  film.addEventListener("seeked", show);
  film.addEventListener("error", hide);
  return {
    update(value: number) {
      progress = value;
      position();
    },
    detach() {
      observer.disconnect();
      film.removeEventListener("loadeddata", show);
      film.removeEventListener("canplay", show);
      film.removeEventListener("seeked", show);
      film.removeEventListener("error", hide);
      film.removeAttribute("src");
      film.load();
      hide();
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
  let last = 0;
  function resize() {
    rect = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio, 1.5);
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
    if (event.timeStamp - last < 42) return;
    last = event.timeStamp;
    rect = canvas.getBoundingClientRect();
    emit(event.clientX - rect.left, event.clientY - rect.top, event.type === "pointerdown" ? 20 : 3);
  }
  function bloom() {
    emit(rect.width * .5, rect.height * .56, 26);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  garden.addEventListener("pointermove", pointer, { passive: true });
  garden.addEventListener("pointerdown", pointer, { passive: true });
  garden.addEventListener("ruby-bloom", bloom);
  return () => {
    observer.disconnect();
    garden.removeEventListener("pointermove", pointer);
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
    const start = () => {
      if (initialized || invitation.dataset.rubyPhase !== "entered") return;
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
            const film = scene.querySelector<HTMLVideoElement>("[data-bloom-film]");
            const bloom = film ? attachBloomFilm(film, scene) : undefined;
            if (canvas) detach.push(attachSparkCanvas(canvas));
            if (bloom) detach.push(bloom.detach);
            const openingScene = scene.querySelector("h1") !== null;
            const camera = gsap.timeline({ scrollTrigger: { trigger: scene, start: openingScene ? "top top" : "top bottom", end: "bottom top", scrub: .55 } });
            const detail = gsap.timeline({
              scrollTrigger: { trigger: scene, start: "top 82%", end: "top 22%", scrub: .55,
                onEnter: canvas ? () => scene.dispatchEvent(new Event("ruby-bloom")) : undefined,
                onUpdate: bloom ? trigger => bloom.update(trigger.progress) : undefined },
            });
            const animate = (timeline: gsap.core.Timeline, selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
              const elements = parts(selector);
              if (elements.length) timeline.fromTo(elements, from, { ...to, duration: 1, ease: "none" }, 0);
            };
            animate(camera, "[data-scene-depth]", { yPercent: openingScene ? 0 : -5, scale: openingScene ? 1 : 1.045 }, { yPercent: 6, scale: 1.15 });
            animate(camera, "[data-scene-silk]", { yPercent: -24, xPercent: -15, rotation: -12 }, { yPercent: 32, xPercent: 19, rotation: 14, stagger: .08 });
            animate(camera, "[data-scene-petal]", { y: -55, x: -25, rotation: -80 }, { y: 238, x: 36, rotation: 126, stagger: .055 });
            animate(detail, "[data-scene-ink]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .08 });
            animate(detail, "[data-scene-bloom]", { scale: .22, rotation: -32, svgOrigin: "90 90" }, { scale: 1, rotation: 0, stagger: .095 });
            animate(detail, "[data-scene-rose-petals]", { scale: .52, rotation: -55, svgOrigin: "90 90" }, { scale: 1, rotation: 0, stagger: .08 });
            animate(detail, "[data-scene-script]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" });
            animate(detail, '[data-scene-curtain="left"]', { xPercent: 0 }, { xPercent: -28 });
            animate(detail, '[data-scene-curtain="right"]', { xPercent: 0 }, { xPercent: 28 });
            animate(camera, "[data-scene-photo]", { xPercent: -11, yPercent: 13, rotationY: 25, rotationZ: -11 }, { xPercent: 7, yPercent: -13, rotationY: -20, rotationZ: 7 });
          }
          return () => detach.forEach(dispose => dispose());
        }, wrapper);
        const refresh = () => ScrollTrigger.refresh();
        wrapper.addEventListener("toggle", refresh, true);
        cleanup = () => {
          wrapper.removeEventListener("toggle", refresh, true);
          media.revert();
        };
      }).catch(() => {});
    };
    const changeObserver = new MutationObserver(start);
    changeObserver.observe(invitation, { attributes: true, attributeFilter: ["data-ruby-phase"] });
    start();
    return () => {
      destroyed = true;
      changeObserver.disconnect();
      cleanup?.();
    };
  }, []);

  return <span ref={marker} hidden />;
}
