"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * ItineraryCinematics
 *
 * The GSAP moment on the itinerary: each day's timeline rail "draws" itself,
 * a bright gold-to-rust line filling from top to bottom as you scroll through
 * the day. It rides the shared Lenis + ScrollTrigger timeline; the stop cards
 * still reveal with Motion (Reveal).
 *
 * Disabled under prefers-reduced-motion (the static rust rail remains). Renders
 * nothing.
 */
export function ItineraryCinematics() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rails = document.querySelectorAll("[data-rail]");
    if (rails.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      rails.forEach((rail) => {
        const fill = rail.querySelector("[data-rail-fill]");
        if (!fill) return;
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: rail,
              start: "top 75%",
              end: "bottom 60%",
              scrub: true,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
