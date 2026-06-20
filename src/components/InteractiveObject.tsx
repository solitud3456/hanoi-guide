"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ImageWithFallback } from "./ImageWithFallback";
import type { AspectRatioKey } from "@/lib/aspect-ratios";

/**
 * InteractiveObject
 *
 * A small object in the scene that swaps from its resting image to a hover
 * image. The swap is driven by component state, so a single code path covers
 * mouse hover, touch, and keyboard focus:
 *   - pointer enter / leave  (mouse, and touch press / release)
 *   - focus / blur           (keyboard)
 *   - tap toggle             (touch, when there is no link to navigate to)
 *
 * It degrades gracefully: with no hoverImage there is nothing to swap, so it
 * renders just the resting image and is non-interactive unless a link is given.
 * Both layers reuse ImageWithFallback, so missing files become textured blocks.
 */

type InteractiveObjectProps = {
  normalImage?: string;
  hoverImage?: string;
  alt: string;
  /** Optional destination; makes the whole object a link. */
  link?: string;
  ratio?: AspectRatioKey;
  className?: string;
};

export function InteractiveObject({
  normalImage,
  hoverImage,
  alt,
  link,
  ratio = "foodCard",
  className = "",
}: InteractiveObjectProps) {
  const [active, setActive] = useState(false);

  const hasHover = Boolean(hoverImage);
  const interactive = Boolean(link) || hasHover;
  const showHover = active && hasHover;

  const interactionHandlers = interactive
    ? {
        onPointerEnter: () => setActive(true),
        onPointerLeave: () => setActive(false),
        onFocus: () => setActive(true),
        onBlur: () => setActive(false),
      }
    : {};

  const body: ReactNode = (
    <>
      {/* Layers scale together on activation */}
      <div
        className={`relative transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-100 ${
          active ? "scale-[1.04]" : "scale-100"
        }`}
      >
        <ImageWithFallback
          src={normalImage}
          name={alt}
          alt=""
          ratio={ratio}
          showLabel={false}
        />

        {hasHover && (
          <div
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
              showHover ? "opacity-100" : "opacity-0"
            }`}
          >
            <ImageWithFallback
              src={hoverImage}
              name={alt}
              alt=""
              ratio={ratio}
              showLabel={false}
            />
          </div>
        )}
      </div>

      {/* Glow that lights up while active */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 rounded-sm transition-opacity duration-300 motion-reduce:transition-none ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          boxShadow:
            "inset 0 0 0 1px color-mix(in srgb, var(--color-gold-dirty) 45%, transparent), 0 0 36px -10px color-mix(in srgb, var(--color-gold-dirty) 70%, transparent)",
        }}
      />
    </>
  );

  const shared = `group relative block overflow-hidden rounded-sm ${
    interactive ? "cursor-pointer" : ""
  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dirty/70 ${className}`;

  if (link) {
    return (
      <Link href={link} aria-label={alt} className={shared} {...interactionHandlers}>
        {body}
      </Link>
    );
  }

  if (hasHover) {
    // No link: stay keyboard focusable and let a tap toggle the swap on touch.
    return (
      <div
        role="img"
        aria-label={alt}
        tabIndex={0}
        className={shared}
        onClick={() => setActive((value) => !value)}
        {...interactionHandlers}
      >
        {body}
      </div>
    );
  }

  // Fully static fallback (no link, no hover image).
  return (
    <div role="img" aria-label={alt} className={shared}>
      {body}
    </div>
  );
}
