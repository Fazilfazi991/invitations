"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";

export function StudioContactShortcut({ href }: { href: string }) {
  const shortcut = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const button = shortcut.current;
    const main = button?.closest(".studio")?.querySelector("main");
    if (!button || !main || !("IntersectionObserver" in window)) return;
    const compact = window.matchMedia("(max-width: 760px)");
    let observer: IntersectionObserver | undefined;

    function watch() {
      if (!button || !main) return;
      observer?.disconnect();
      button.removeAttribute("data-contact-obscured");
      if (!compact.matches) return;
      const bounds = button.getBoundingClientRect();
      const region = [-bounds.top, bounds.right - window.innerWidth, bounds.bottom - window.innerHeight, -bounds.left];
      const overlapping = new Set<Element>();
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        button.toggleAttribute("data-contact-obscured", overlapping.size > 0);
      }, { rootMargin: region.map(side => `${Math.round(side)}px`).join(" ") });
      main.querySelectorAll("[data-studio-contact-clearance], .studio-flagship-screen, a, button, input, select, textarea, summary, h1, h2, h3")
        .forEach(element => observer?.observe(element));
    }
    watch();
    window.addEventListener("resize", watch);
    const collection = main.querySelector("[data-studio-collection-grid]");
    const filters = collection ? new MutationObserver(watch) : undefined;
    if (collection) filters?.observe(collection, { childList: true });
    return () => {
      observer?.disconnect();
      filters?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);

  return (
    <a ref={shortcut} className="studio-whatsapp-float" aria-label="Message Occazn on WhatsApp" href={href}
      target="_blank" rel="noopener noreferrer">
      <MessageCircle size={22} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
