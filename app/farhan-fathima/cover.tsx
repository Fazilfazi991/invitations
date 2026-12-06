"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import "./cover.css";

export default function Cover({ onOpen, pending, contentRoot }: { onOpen: () => void; pending: boolean; contentRoot: RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLElement>(null);
  const reset = useRef<(() => void) | undefined>(undefined);
  const timeout = useRef<number | undefined>(undefined);
  const motion = useRef<Promise<typeof import("gsap")> | null>(null);
  const started = useRef(false);
  const finished = useRef(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.current = import("gsap");
      void motion.current.catch(() => {});
    }
    return () => {
      window.clearTimeout(timeout.current);
      reset.current?.();
    };
  }, []);

  function finish() {
    if (finished.current) return;
    finished.current = true;
    window.clearTimeout(timeout.current);
    onOpen();
  }

  async function open() {
    if (started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setOpening(true);
    timeout.current = window.setTimeout(finish, 3300);

    try {
      const artwork = contentRoot.current?.querySelector<HTMLImageElement>(".ff-courtyard-media");
      const imageReady = artwork?.decode().catch(() => {});
      const [{ gsap }] = await Promise.all([
        motion.current ?? import("gsap"),
        Promise.race([imageReady, new Promise((resolve) => window.setTimeout(resolve, 500))]),
      ]);
      if (finished.current || !stage.current) return;
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(finish, 5300);

      const context = gsap.context(() => {
        const copy = Array.from(contentRoot.current?.querySelectorAll<HTMLElement>("[data-ff-entrance]") ?? []);
        const scenery = contentRoot.current?.querySelector(".ff-hero-art");
        const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" }, onComplete: finish })
          .to(".ff-gate-button", { scale: 1.08, y: -13, opacity: 0, duration: 0.25, ease: "power2.in" })
          .fromTo(".ff-gate-glimmer", { opacity: 0 }, { opacity: 1, duration: 0.42 }, 0.13)
          .to(".ff-gate-door-left", { xPercent: -105, rotateY: -52, duration: 1.17 }, 0.20)
          .to(".ff-gate-door-right", { xPercent: 105, rotateY: 52, duration: 1.17 }, 0.20)
          .to(".ff-gate-curtain-left", { xPercent: -105, scaleX: 0.72, skewY: -4, duration: 1.17, ease: "power3.inOut" }, 0.68)
          .to(".ff-gate-curtain-right", { xPercent: 105, scaleX: 0.72, skewY: 4, duration: 1.17, ease: "power3.inOut" }, 0.68)
          .to(".ff-gate-glimmer", { opacity: 0, duration: 0.9, ease: "power2.out" }, 0.92);
        if (scenery) timeline.fromTo(scenery, { scale: 1.032 }, { scale: 1, duration: 1.17, ease: "power3.out" }, 0.68);
        timeline.addLabel("garden-settled", 1.89);
        copy.forEach((piece, index) => {
          timeline.fromTo(piece, { autoAlpha: 0, y: index === 2 ? 20 : 10 }, {
            autoAlpha: 1, y: 0, duration: index === 2 ? 0.45 : 0.23, ease: "power2.out",
          }, index === 0 ? "garden-settled" : ">");
        });
      }, stage);
      reset.current = () => context.revert();
    } catch {
      finish();
    }
  }

  return (
    <section ref={stage} className="ff-gate" data-ff-pending={pending} data-ff-opening={opening} aria-label="Wedding invitation opening">
      <div className="ff-gate-curtain ff-gate-curtain-left" aria-hidden="true" />
      <div className="ff-gate-curtain ff-gate-curtain-right" aria-hidden="true" />
      <div className="ff-gate-glimmer" aria-hidden="true" />
      <div className="ff-gate-door ff-gate-door-left" aria-hidden="true" />
      <div className="ff-gate-door ff-gate-door-right" aria-hidden="true" />
      <button className="ff-gate-button" type="button" disabled={pending} aria-busy={pending || opening} aria-disabled={opening} onClick={open}>
        <span className="ff-gate-seal" aria-hidden="true">F<span>&amp;</span>F</span>
        <span className="ff-gate-prompt">Tap to Open</span>
      </button>
    </section>
  );
}
