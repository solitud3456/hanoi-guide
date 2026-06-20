import Link from "next/link";
import { ImageWithFallback } from "./ImageWithFallback";
import type { TravelCategory } from "@/data";

/**
 * CategoryGate
 *
 * A large 16:9 panel for a travel category. The whole panel is a single link
 * to /places#<slug>, so it is reachable and activatable by mouse, touch, and
 * keyboard. A neon glow and a slow zoom build on group-hover AND
 * group-focus-visible; a visible focus ring keeps keyboard users oriented.
 * Motion collapses under prefers-reduced-motion.
 *
 * The background reuses ImageWithFallback with showLabel={false}, so a missing
 * image becomes a clean textured panel that this component writes its own
 * name and description over.
 */

type CategoryGateProps = {
  category: TravelCategory;
  /** Optional panel image; falls back to a textured block when absent. */
  image?: string;
  className?: string;
};

export function CategoryGate({ category, image, className = "" }: CategoryGateProps) {
  return (
    <Link
      href={`/places#${category.slug}`}
      className={`group relative block overflow-hidden rounded-sm border border-asphalt-wet/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dirty/70 ${className}`}
      style={{
        boxShadow:
          "0 18px 50px -28px color-mix(in srgb, var(--color-void) 92%, transparent)",
      }}
    >
      {/* Background image / textured fallback */}
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[800ms] ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100">
          <ImageWithFallback
            src={image}
            name={category.name}
            ratio="categoryPanel"
            showLabel={false}
          />
        </div>

        {/* Scrim so overlaid text always reads */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-void) 4%, color-mix(in srgb, var(--color-void) 55%, transparent) 38%, transparent 78%)",
          }}
        />
      </div>

      {/* Overlaid content */}
      <div className="absolute inset-0 flex flex-col justify-end gap-2 p-5 sm:p-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-dirty">
          Category
        </span>
        <h3 className="font-display text-2xl font-bold uppercase leading-[0.95] tracking-normal text-paper sm:text-3xl">
          {category.name}
        </h3>
        <p className="max-w-prose font-body text-sm leading-relaxed text-paper/65">
          {category.description}
        </p>
        <span className="mt-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-colors duration-300 group-hover:text-gold-dirty group-focus-visible:text-gold-dirty">
          Explore
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
          >
            &rarr;
          </span>
        </span>
      </div>

      {/* Glow that lights up on hover / focus */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        style={{
          boxShadow:
            "inset 0 0 0 1px color-mix(in srgb, var(--color-gold-dirty) 45%, transparent), 0 0 42px -10px color-mix(in srgb, var(--color-gold-dirty) 70%, transparent)",
        }}
      />
    </Link>
  );
}
