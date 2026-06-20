"use client";

import { useState } from "react";
import Image from "next/image";
import { aspectRatios, type AspectRatioKey } from "@/lib/aspect-ratios";
import { withBasePath } from "@/lib/site-paths";

/**
 * ImageWithFallback
 *
 * Loads an image into a box with next/image (fill + object-cover). If the
 * source is missing or fails to load, it renders an intentional placeholder
 * instead of a broken frame: a dark textured block carrying the item name, an
 * "Image coming soon" note, and a soft warm glow border. (Rain lives only on
 * the home hero now, not over every image.)
 *
 * Sizing: by default the box uses a fixed aspect ratio from the shared
 * constants. Pass `fill` to instead fill a parent that sets its own height
 * (used by the full-bleed category panels).
 *
 * A missing local file makes next/image's optimizer 404, which fires onError
 * and swaps in the fallback, so the degrade is automatic.
 */

type ImageWithFallbackProps = {
  /** Image path. Leave undefined to show the placeholder immediately. */
  src?: string;
  alt?: string;
  /** Name shown on the placeholder block. */
  name: string;
  /** Aspect ratio key from the shared constants. Ignored when `fill` is set. */
  ratio?: AspectRatioKey;
  /** Fill a sized parent instead of imposing an aspect ratio. */
  fill?: boolean;
  /**
   * Show the name + "Image coming soon" caption on the fallback. Set false to
   * render a pure textured background (e.g. when a parent overlays its own
   * text, as the category panels do).
   */
  showLabel?: boolean;
  /** Pass through to next/image for above-the-fold images (the hero). */
  priority?: boolean;
  /** Pass through to next/image; tune per layout for better optimization. */
  sizes?: string;
  className?: string;
};

export function ImageWithFallback({
  src,
  alt,
  name,
  ratio = "placeCard",
  fill = false,
  showLabel = true,
  priority = false,
  sizes = "100vw",
  className = "",
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={fill ? undefined : { aspectRatio: aspectRatios[ratio] }}
    >
      {src && !failed && (
        <Image
          src={withBasePath(src)}
          alt={alt ?? name}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      )}

      {showFallback && (
        <div
          role={showLabel ? "img" : undefined}
          aria-label={showLabel ? `${name}. Image coming soon.` : undefined}
          aria-hidden={showLabel ? undefined : true}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center"
          style={{
            background:
              "radial-gradient(110% 120% at 30% 0%, color-mix(in srgb, var(--color-asphalt-wet) 92%, transparent), transparent 58%), radial-gradient(90% 90% at 90% 110%, color-mix(in srgb, var(--color-moss) 18%, transparent), transparent 60%), linear-gradient(158deg, var(--color-asphalt) 0%, var(--color-void) 100%)",
          }}
        >
          {/* texture + warm glow border layers */}
          <span className="hg-grain pointer-events-none absolute inset-0 opacity-[0.12]" />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow:
                "inset 0 0 0 1px color-mix(in srgb, var(--color-gold-dirty) 22%, transparent), 0 0 30px -14px color-mix(in srgb, var(--color-gold-dirty) 75%, transparent)",
            }}
          />

          {showLabel && (
            <>
              <span className="font-display text-lg uppercase leading-tight text-paper/85 sm:text-xl">
                {name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty sm:text-xs">
                Image coming soon
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
