"use client";

import { useEffect, type RefObject } from "react";

export function useInvitationStory(root: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const element = root.current;
    if (!element || !active) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const query = <T extends Element>(selector: string, parent: ParentNode = element) =>
      Array.from(parent.querySelectorAll<T>(selector));

    async function connect() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !element) return;

      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        for (const scene of query<HTMLElement>("[data-sig-scene]")) {
          const pieces = query<HTMLElement>("[data-sig-reveal]", scene);
          for (const [index, piece] of pieces.entries()) {
            const panel = piece.hasAttribute("data-sig-panel");
            gsap.from(piece, {
              opacity: panel ? 0.58 : 0.65,
              y: panel ? 32 : 19,
              scale: panel ? 0.977 : 1,
              delay: panel ? ((index + 1) % 2) * 0.14 : 0,
              duration: panel ? 1.05 : 0.78,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: piece, start: "top 89%", once: true },
            });
          }
        }

        for (const divider of query<HTMLElement>("[data-sig-divider]")) {
          gsap.from(divider, {
            scaleX: 0.28,
            opacity: 0.28,
            duration: 1.15,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: divider, start: "top 92%", once: true },
          });
        }

        for (const layer of query<HTMLElement>("[data-sig-parallax]")) {
          const scene = layer.parentElement;
          if (!scene) continue;
          const isHero = scene.classList.contains("sig-hero");
          const foreground = layer.dataset.sigParallax === "foreground";
          gsap.fromTo(layer, { yPercent: isHero ? 0 : -5 }, {
            yPercent: foreground ? 14 : isHero ? 8 : 5,
            ease: "none",
            scrollTrigger: { trigger: scene, start: isHero ? "top top" : "top bottom", end: "bottom top", scrub: 0.65 },
          });
        }

        for (const floral of query<HTMLElement>("[data-sig-bloom]")) {
          gsap.from(floral, {
            opacity: 0.38,
            scale: 0.96,
            duration: 1.36,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: floral.parentElement, start: "top 91%", once: true },
          });
        }

        for (const strand of query<SVGPathElement>("[data-sig-ink]")) {
          gsap.from(strand, {
            strokeDasharray: 1,
            strokeDashoffset: 1,
            immediateRender: false,
            scrollTrigger: { trigger: strand.parentElement, start: "top 91%", end: "center 60%", scrub: 0.45 },
          });
        }

        for (const silk of query<HTMLElement>("[data-sig-folio-curtain]")) {
          gsap.from(silk, {
            xPercent: silk.dataset.sigFolioCurtain === "-1" ? 54 : -54,
            opacity: 0.9,
            duration: 1.3,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: silk.parentElement, start: "top 88%", once: true },
          });
        }

        const petals = query<HTMLElement>(".sig-petals");
        for (const drift of petals) {
          ScrollTrigger.create({
            trigger: drift.parentElement,
            start: "top bottom",
            end: "bottom top",
            onToggle: ({ isActive }) => drift.toggleAttribute("data-sig-drifting", isActive),
          });
        }

        return () => {
          petals.forEach((drift) => drift.removeAttribute("data-sig-drifting"));
        };
      });
    }

    void connect().catch(() => cleanup?.());
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [root, active]);
}
