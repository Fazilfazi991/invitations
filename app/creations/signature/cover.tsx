"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import "./cover.css";

export default function Cover({ onOpen, pending, contentRoot }: { onOpen: () => void; pending: boolean; contentRoot: RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLElement>(null);
  const reset = useRef<(() => void) | undefined>(undefined);
  const timeout = useRef<number | undefined>(undefined);
  const started = useRef(false);
  const finished = useRef(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => () => {
    window.clearTimeout(timeout.current);
    reset.current?.();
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
    timeout.current = window.setTimeout(finish, 5600);

    try {
      const { gsap } = await import("gsap");
      if (finished.current || !stage.current) return;

      const context = gsap.context(() => {
        const copy = Array.from(contentRoot.current?.querySelectorAll<HTMLElement>("[data-sig-entrance]") ?? []);
        const scenery = contentRoot.current?.querySelector(".sig-hero-art");
        const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" }, onComplete: finish })
          .to(".sig-gate-button", { scale: 1.08, y: -13, opacity: 0, duration: 0.35, ease: "power2.in" })
          .fromTo(".sig-gate-glimmer", { opacity: 0 }, { opacity: 1, duration: 0.58 }, 0.18)
          .to(".sig-gate-door-left", { xPercent: -105, rotateY: -52, duration: 1.28 }, 0.28)
          .to(".sig-gate-door-right", { xPercent: 105, rotateY: 52, duration: 1.28 }, 0.28)
          .to(".sig-gate-curtain-left", { xPercent: -105, scaleX: 0.72, skewY: -4, duration: 1.47, ease: "power3.inOut" }, 0.9)
          .to(".sig-gate-curtain-right", { xPercent: 105, scaleX: 0.72, skewY: 4, duration: 1.47, ease: "power3.inOut" }, 0.9)
          .to(".sig-gate-glimmer", { opacity: 0, duration: 1.13, ease: "power2.out" }, 1.1);
        if (scenery) timeline.fromTo(scenery, { scale: 1.042 }, { scale: 1, duration: 1.5, ease: "power3.out" }, 0.9);
        timeline.addLabel("garden-settled", 2.43);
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
    <section ref={stage} className="sig-gate" data-sig-pending={pending} aria-label="Wedding invitation opening">
      <div className="sig-gate-curtain sig-gate-curtain-left" aria-hidden="true" />
      <div className="sig-gate-curtain sig-gate-curtain-right" aria-hidden="true" />
      <div className="sig-gate-glimmer" aria-hidden="true" />
      <div className="sig-gate-door sig-gate-door-left" aria-hidden="true" />
      <div className="sig-gate-door sig-gate-door-right" aria-hidden="true" />
      <button className="sig-gate-button" type="button" disabled={pending} aria-disabled={opening} onClick={open}>
        <span className="sig-gate-seal" aria-hidden="true">A<span>&amp;</span>Z</span>
        <span className="sig-gate-prompt">Tap to Open</span>
      </button>
    </section>
  );
}
