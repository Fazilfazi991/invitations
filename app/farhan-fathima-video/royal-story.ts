"use client";

import { useEffect, type RefObject } from "react";

export function useRoyalStory(root: RefObject<HTMLElement | null>, opened: boolean) {
  useEffect(() => {
    const invitation = root.current;
    if (!opened || !invitation) return;

    let disposed = false;
    let cleanUp: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          for (const passage of invitation.querySelectorAll<HTMLElement>("[data-royal-passage]")) {
            const layers = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: passage, start: "top bottom", end: "bottom top", scrub: 0.45 },
            });
            layers
              .fromTo(passage.querySelector("svg"), { y: -12, xPercent: 2, scaleX: 1.045 }, { y: 18, xPercent: -2, scaleX: 1.045 }, 0)
              .fromTo(passage.querySelector('[data-royal-depth="near"]'), { y: -33, rotation: -4 }, { y: 38, rotation: 3 }, 0)
              .fromTo(passage.querySelector('[data-royal-depth="far"]'), { y: 17, rotation: 3 }, { y: -18, rotation: -2 }, 0);
          }

          for (const arch of invitation.querySelectorAll<SVGSVGElement>("[data-royal-arch]")) {
            const trace = arch.querySelector<SVGPathElement>(".ff-royal-arch-trace");
            const blossoms = arch.querySelector(".ff-royal-arch-blossoms");
            if (!trace || !blossoms) continue;
            const grow = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: arch, start: "top 93%", end: "top 27%", scrub: 0.35 },
            });
            grow
              .fromTo(trace, { strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.85 }, 0)
              .fromTo(blossoms, { opacity: 0.25, y: 8 }, { opacity: 1, y: 0, duration: 0.55 }, 0.27);

            const quote = arch.parentElement?.querySelector("blockquote");
            if (quote) {
              const [arabic, translation, citation] = Array.from(quote.children);
              grow
                .fromTo(arabic, { opacity: 0.72, y: 12 }, { opacity: 1, y: 0, duration: 0.46 }, 0.16)
                .fromTo([translation, citation], { opacity: 0.64, y: 9 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, 0.5);
            }
          }

          for (const leaf of invitation.querySelectorAll<HTMLElement>("[data-royal-programme-leaf]")) {
            gsap.fromTo(leaf.querySelector(".ff-royal-programme-day"), { y: 19 }, {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: leaf, start: "top 92%", end: "top 49%", scrub: 0.4 },
            });
          }

          const finaleMask = invitation.querySelector("[data-royal-finale-mask]");
          if (finaleMask?.parentElement) {
            gsap.fromTo(finaleMask, { scaleY: 1.45, opacity: 1 }, {
              scaleY: 0.4,
              opacity: 0.86,
              ease: "none",
              scrollTrigger: { trigger: finaleMask.parentElement, start: "top 92%", end: "top top", scrub: 0.4 },
            });
          }

          for (const drift of invitation.querySelectorAll<HTMLElement>("[data-royal-petals]")) {
            const petals = gsap.timeline({
              scrollTrigger: { trigger: drift.parentElement, start: "top 90%", end: "bottom 12%", scrub: 0.55 },
            });
            Array.from(drift.children).forEach((petal, index) => {
              const side = index % 2 ? -1 : 1;
              const delay = index * 0.09;
              petals
                .fromTo(petal, { y: -30, x: 0, rotation: side * 18, opacity: 0 }, {
                  y: 96 + index * 9,
                  x: side * (23 + index * 4),
                  rotation: side * (100 + index * 16),
                  duration: 1.05,
                  ease: "none",
                }, delay)
                .to(petal, { opacity: 0.64, duration: 0.3, ease: "sine.out" }, delay + 0.1)
                .to(petal, { opacity: 0, duration: 0.36, ease: "sine.in" }, delay + 0.67);
            });
          }

          let resizeTimer = 0;
          const refresh = () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 110);
          };
          const layout = new ResizeObserver(refresh);
          layout.observe(invitation);
          // A disclosure may change structure without changing the root's final height.
          const refreshDisclosure = (event: Event) => {
            if (event.target instanceof HTMLDetailsElement) refresh();
          };
          invitation.addEventListener("toggle", refreshDisclosure, true);
          return () => {
            window.clearTimeout(resizeTimer);
            layout.disconnect();
            invitation.removeEventListener("toggle", refreshDisclosure, true);
          };
        }, invitation);
        cleanUp = () => media.revert();
      })
      .catch(() => { /* Keep the complete static invitation readable when motion cannot load. */ });

    return () => {
      disposed = true;
      cleanUp?.();
    };
  }, [root, opened]);
}
