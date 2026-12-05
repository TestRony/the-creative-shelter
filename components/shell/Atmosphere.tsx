"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotionPreferences } from "@/components/animals/MotionProvider";

export function Atmosphere() {
  const pathname = usePathname();
  const { reduceMotion } = useMotionPreferences();

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-revealed", "");
        reveal.unobserve(target);
      }
    }, { threshold: 0.09 });
    if (!reduceMotion) document.querySelectorAll("[data-reveal]").forEach((item) => reveal.observe(item));

    const hero = document.querySelector<HTMLElement>(".hero");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 950px)");
    let frame = 0;
    let visible = false;
    const updateScroll = () => {
      frame = 0;
      const shift = Math.min(24, window.scrollY * .065);
      hero?.style.setProperty("--hero-parallax", `${shift}px`);
    };
    const scroll = () => {
      if (!frame && visible && finePointer.matches && !document.hidden) frame = requestAnimationFrame(updateScroll);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      hero?.toggleAttribute("data-scene-away", !visible);
      scroll();
    });
    if (hero) visibility.observe(hero);
    if (hero && !reduceMotion) window.addEventListener("scroll", scroll, { passive: true });

    return () => {
      reveal.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      hero?.style.removeProperty("--hero-parallax");
    };
  }, [pathname, reduceMotion]);

  return null;
}
