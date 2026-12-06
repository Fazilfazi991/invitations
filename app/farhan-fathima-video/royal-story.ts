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
          for (const element of invitation.querySelectorAll<HTMLElement>("[data-film-reveal]")) {
            gsap.fromTo(element, { opacity: 0.55, y: 17 }, {
              opacity: 1,
              y: 0,
              duration: 0.69,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
              onComplete: () => { gsap.set(element, { clearProps: "opacity,transform" }); },
            });
          }

          const silk = invitation.querySelector<SVGSVGElement>("[data-film-verse-silk]");
          const verse = silk?.closest("section");
          if (silk && verse) {
            gsap.fromTo(silk, { yPercent: -9, xPercent: 2 }, {
              yPercent: 9,
              xPercent: -2,
              ease: "none",
              scrollTrigger: { trigger: verse, start: "top bottom", end: "bottom top", scrub: 0.65 },
            });
          }

          let frame = 0;
          const refresh = (event: Event) => {
            if (!(event.target instanceof HTMLDetailsElement)) return;
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
          };
          invitation.addEventListener("toggle", refresh, true);
          return () => {
            window.cancelAnimationFrame(frame);
            invitation.removeEventListener("toggle", refresh, true);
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
