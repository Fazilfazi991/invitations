import { useEffect, type RefObject } from "react";

export function useBirthdayMotion(root: RefObject<HTMLDivElement | null>, open: boolean) {
  useEffect(() => {
    if (!open || !root.current) return;
    let disposed = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      const page = root.current;
      if (disposed || !page) return;
      gsap.registerPlugin(ScrollTrigger);
      const motion = gsap.matchMedia(page);
      revert = () => motion.revert();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const query = gsap.utils.selector(page);
        const garden = query("[data-birthday-garden]")[0];
        const cake = query("[data-birthday-cake]")[0];
        const book = query("[data-birthday-book]")[0];
        const finale = query("[data-birthday-finale]")[0];

        gsap.timeline({ scrollTrigger: { trigger: garden, start: "top 92%", end: "top 17%", scrub: .6 } })
          .fromTo(query("[data-birthday-silk]"), { xPercent: -14, rotate: -13, scaleX: .72 }, { xPercent: 10, rotate: 7, scaleX: 1.18, ease: "sine.inOut" }, 0)
          .fromTo(query("[data-birthday-balloon]"), { yPercent: 45, rotate: -13, scale: .78 }, { yPercent: 0, rotate: 0, scale: 1, stagger: .06, ease: "power2.out" }, .08);
        gsap.fromTo(query("[data-birthday-flutter]"), { yPercent: 48, rotate: -15 }, {
          yPercent: -50, rotate: 10, ease: "none",
          scrollTrigger: { trigger: garden, start: "top bottom", end: "bottom top", scrub: .7 },
        });
        gsap.timeline({ scrollTrigger: { trigger: cake, start: "top 80%", end: "top 10%", scrub: .7 } })
          .fromTo(query("[data-birthday-cake-light]"), { scale: .58, rotate: -28 }, { scale: 1.12, rotate: 24, ease: "sine.inOut" })
          .fromTo(query("[data-birthday-cake-art]"), { scale: .9, rotate: -2 }, { scale: 1, rotate: 0, ease: "power1.out" }, .1);
        gsap.fromTo(query("[data-birthday-garden-art]"), { yPercent: -8 }, {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: book, start: "top bottom", end: "bottom top", scrub: .8 },
        });
        gsap.timeline({ scrollTrigger: { trigger: book, start: "top 90%", end: "top 15%", scrub: .7 } })
          .fromTo(query("[data-birthday-book-leaf]"), { rotateY: -24, rotateZ: -3 }, { rotateY: 0, rotateZ: 0, ease: "sine.inOut" })
          .fromTo(query("[data-birthday-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none" }, .08);
        gsap.fromTo(query("[data-birthday-finale-wings]"), { rotate: -18, scale: .73, y: 18 }, {
          rotate: 8, scale: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: finale, start: "top 92%", end: "center 53%", scrub: .6 },
        });
      });
    }).catch(() => undefined);

    return () => { disposed = true; revert?.(); };
  }, [root, open]);
}
