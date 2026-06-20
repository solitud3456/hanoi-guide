"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * HomeCinematics
 *
 * The one GSAP moment on the home page: a slow parallax drift of the hero
 * background as you scroll past it. Card and section reveals stay on Motion
 * (Reveal); this only adds depth to the hero, riding the same Lenis-driven
 * ScrollTrigger timeline.
 *
 * Fully disabled under prefers-reduced-motion. Renders nothing.
 */
export function HomeCinematics() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = document.querySelector("[data-hero-parallax]");
    const section = document.querySelector("[data-hero-section]");
    if (!hero || !section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Oversize slightly so the drift never reveals an edge.
      gsap.set(hero, { scale: 1.18, transformOrigin: "50% 50%" });
      gsap.fromTo(
        hero,
        { yPercent: -6 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return null;
}
