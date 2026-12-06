"use client";

import { useEffect, useRef, useState } from "react";
import "./cover.css";

export default function Cover({ onOpen, pending }: { onOpen: () => void; pending: boolean }) {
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
    timeout.current = window.setTimeout(finish, 3250);

    try {
      const { gsap } = await import("gsap");
      if (finished.current || !stage.current) return;

      const context = gsap.context(() => {
        gsap.timeline({ defaults: { ease: "power2.inOut" }, onComplete: finish })
          .to(".ff-gate-button", { scale: 1.08, y: -13, opacity: 0, duration: 0.35, ease: "power2.in" })
          .fromTo(".ff-gate-glimmer", { opacity: 0 }, { opacity: 1, duration: 0.58 }, 0.18)
          .to(".ff-gate-door-left", { xPercent: -105, rotateY: -52, duration: 1.28 }, 0.28)
          .to(".ff-gate-door-right", { xPercent: 105, rotateY: 52, duration: 1.28 }, 0.28)
          .to(".ff-gate-curtain-left", { xPercent: -105, scaleX: 0.72, skewY: -4, duration: 1.47, ease: "power3.inOut" }, 0.9)
          .to(".ff-gate-curtain-right", { xPercent: 105, scaleX: 0.72, skewY: 4, duration: 1.47, ease: "power3.inOut" }, 0.9)
          .to(".ff-gate-glimmer", { opacity: 0, duration: 1.13, ease: "power2.out" }, 1.1);
      }, stage);
      reset.current = () => context.revert();
    } catch {
      finish();
    }
  }

  return (
    <section ref={stage} className="ff-gate" data-ff-pending={pending} aria-label="Wedding invitation opening">
      <div className="ff-gate-curtain ff-gate-curtain-left" aria-hidden="true" />
      <div className="ff-gate-curtain ff-gate-curtain-right" aria-hidden="true" />
      <div className="ff-gate-glimmer" aria-hidden="true" />
      <div className="ff-gate-door ff-gate-door-left" aria-hidden="true" />
      <div className="ff-gate-door ff-gate-door-right" aria-hidden="true" />
      <button className="ff-gate-button" type="button" aria-disabled={opening} onClick={open}>
        <span className="ff-gate-seal" aria-hidden="true">F<span>&amp;</span>F</span>
        <span className="ff-gate-prompt">Tap to Open</span>
      </button>
    </section>
  );
}
