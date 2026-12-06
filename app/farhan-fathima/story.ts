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
      let refreshFrame = 0;
      const refreshLetter = (event: Event) => {
        if (!(event.target instanceof HTMLDetailsElement) || !event.target.matches(".ff-personal-letter")) return;
        window.cancelAnimationFrame(refreshFrame);
        refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      element.addEventListener("toggle", refreshLetter, true);
      cleanup = () => {
        media.revert();
        window.cancelAnimationFrame(refreshFrame);
        element.removeEventListener("toggle", refreshLetter, true);
      };

      media.add("(prefers-reduced-motion: no-preference)", () => {
        for (const scene of query<HTMLElement>("[data-ff-scene]")) {
          const pieces = query<HTMLElement>("[data-ff-reveal]", scene);
          for (const [index, piece] of pieces.entries()) {
            const panel = piece.hasAttribute("data-ff-panel");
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

        for (const verse of query<HTMLElement>("[data-ff-verse]")) {
          const lines = query<HTMLElement>("[data-ff-verse-line]", verse);
          if (!lines.length) continue;
          const reading = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger: verse, start: "top 86%", once: true },
          });
          reading.set(lines, { autoAlpha: 0, y: 13 })
            .to(lines[0], { autoAlpha: 1, y: 0, duration: 0.46 })
            .to(lines.slice(1), { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.11 }, ">");
        }

        for (const divider of query<HTMLElement>("[data-ff-divider]")) {
          gsap.from(divider, {
            scaleX: 0.28,
            opacity: 0.28,
            duration: 1.15,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: divider, start: "top 92%", once: true },
          });
        }

        for (const layer of query<HTMLElement>("[data-ff-parallax]")) {
          const scene = layer.parentElement;
          if (!scene) continue;
          const isHero = scene.classList.contains("ff-hero");
          const foreground = layer.dataset.ffParallax === "foreground";
          gsap.fromTo(layer, { yPercent: isHero ? 0 : -5 }, {
            yPercent: foreground ? 14 : isHero ? 8 : 5,
            ease: "none",
            scrollTrigger: { trigger: scene, start: isHero ? "top top" : "top bottom", end: "bottom top", scrub: 0.65 },
          });
        }

        for (const floral of query<HTMLElement>("[data-ff-bloom]")) {
          gsap.from(floral, {
            opacity: 0.38,
            scale: 0.96,
            duration: 1.36,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: floral.parentElement, start: "top 91%", once: true },
          });
        }

        for (const strand of query<SVGPathElement>("[data-ff-ink]")) {
          gsap.from(strand, {
            strokeDasharray: 1,
            strokeDashoffset: 1,
            immediateRender: false,
            scrollTrigger: { trigger: strand.parentElement, start: "top 91%", end: "center 60%", scrub: 0.45 },
          });
        }

        for (const silk of query<HTMLElement>("[data-ff-folio-curtain]")) {
          gsap.from(silk, {
            xPercent: silk.dataset.ffFolioCurtain === "-1" ? 54 : -54,
            opacity: 0.9,
            duration: 1.3,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: silk.parentElement, start: "top 88%", once: true },
          });
        }

        for (const reveal of query<HTMLElement>("[data-ff-arch]")) {
          gsap.fromTo(reveal, { clipPath: "inset(28% 0 0 round 48% 48% 4% 4% / 27% 27% 4% 4%)" }, {
            clipPath: "inset(0% 0 0 round 48% 48% 4% 4% / 27% 27% 4% 4%)",
            ease: "none",
            scrollTrigger: { trigger: reveal, start: "top 96%", end: "center 65%", scrub: 0.4 },
          });
        }

        for (const bloom of query<SVGRectElement>("[data-ff-mask]")) {
          const illustration = bloom.ownerSVGElement;
          if (!illustration) continue;
          gsap.fromTo(bloom, { attr: { y: 223, height: 87 } }, {
            attr: { y: 0, height: 310 },
            ease: "none",
            scrollTrigger: { trigger: illustration, start: "top 97%", end: "center 55%", scrub: 0.5 },
          });
        }

        const dials = element.classList.contains("ff-interactive") ? query<HTMLElement>("[data-ff-vault]") : [];
        for (const dial of dials) {
          gsap.fromTo(dial, { "--ff-vault-scale": 0.76, "--ff-vault-opacity": 0.22 }, {
            "--ff-vault-scale": 1, "--ff-vault-opacity": 1, ease: "none",
            scrollTrigger: { trigger: dial, start: "top 97%", end: "top 62%", scrub: 0.45 },
          });
        }

        const waters = query<SVGSVGElement>("[data-ff-water]");
        for (const water of waters) {
          ScrollTrigger.create({
            trigger: water.closest(".ff-hero") ?? water,
            start: "top bottom", end: "bottom top",
            onToggle: ({ isActive }) => water.toggleAttribute("data-ff-rippling", isActive),
          });
        }

        const petals = query<HTMLElement>(".ff-petals");
        for (const drift of petals) {
          ScrollTrigger.create({
            trigger: drift.parentElement,
            start: "top bottom",
            end: "bottom top",
            onToggle: ({ isActive }) => drift.toggleAttribute("data-ff-drifting", isActive),
          });
        }

        return () => {
          petals.forEach((drift) => drift.removeAttribute("data-ff-drifting"));
          waters.forEach((water) => water.removeAttribute("data-ff-rippling"));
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
