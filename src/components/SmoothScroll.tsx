"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * SmoothScroll
 *
 * Initializes Lenis smooth scrolling for the whole app and wires it to GSAP's
 * ScrollTrigger so the two share one timeline. This is the engine the page-level
 * cinematic effects (hero parallax, the itinerary rail) ride on.
 *
 * It fully respects prefers-reduced-motion: when reduce is requested it never
 * starts Lenis or GSAP, leaving plain native scrolling. Mounted once in the
 * root layout; renders nothing.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
