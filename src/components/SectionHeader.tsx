"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * SectionHeader
 *
 * A cinematic heading paired with an old-paper, typewriter label tab. The
 * label reads like a caption torn from the comic; the title is the condensed
 * display face. Entrance is a soft rise that is skipped under
 * prefers-reduced-motion.
 */

type SectionHeaderProps = {
  /** Small typewriter label on the paper tab. */
  label: string;
  /** Main cinematic heading. */
  title: string;
  /** Optional supporting line under the title. */
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const reduce = useReducedMotion();
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3 ${alignment} ${className}`}
    >
      {/* Old-paper typewriter label */}
      <span
        className="inline-block -rotate-1 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.26em] text-void"
        style={{
          boxShadow:
            "2px 3px 0 color-mix(in srgb, var(--color-void) 55%, transparent)",
          borderTop: "2px solid color-mix(in srgb, var(--color-rust) 70%, transparent)",
        }}
      >
        {label}
      </span>

      {/* Cinematic heading */}
      <h2
        className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-normal text-paper sm:text-4xl md:text-5xl"
        style={{
          textShadow: "0 2px 18px color-mix(in srgb, var(--color-void) 80%, transparent)",
        }}
      >
        {title}
      </h2>

      {/* Thin metal rule */}
      <span
        aria-hidden
        className={`h-px w-16 ${align === "center" ? "mx-auto" : ""}`}
        style={{
          background:
            "linear-gradient(90deg, var(--color-gold-dirty), transparent)",
        }}
      />

      {description && (
        <p className="max-w-prose font-body text-sm leading-relaxed text-paper/65 sm:text-base">
          {description}
        </p>
      )}
    </motion.header>
  );
}
