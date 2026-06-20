import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { travelCategories } from "@/data";

/**
 * CategoryStrip
 *
 * Five vertical poster panels stitched into one full-width rainy wall, one per
 * travel category. Replaces the old hover-zone street map. Each panel is a real
 * link to /places#<slug>, so it works by tap and keyboard, not just hover. On
 * hover or focus a panel warms up: the image zooms, a dirty-gold edge and rust
 * lamp glow rise, and a small old-paper sign slides in. No neon. On mobile the
 * panels stack and stay tappable with their name and line always visible.
 */
export function CategoryStrip() {
  return (
    <section className="relative w-full py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          label="Doorways / Old Quarter"
          title="Five Ways Into the City"
          description="Choose a doorway. Temples, alleys, lakes, museums, and small daily rituals each lead into a different Hà Nội."
        />
      </div>

      <div className="mt-10 flex flex-col md:h-[78vh] md:flex-row">
        {travelCategories.map((category, index) => (
          <Link
            key={category.slug}
            href={`/places#${category.slug}`}
            className="group/panel relative block h-[42vh] overflow-hidden border-b border-void/60 transition-colors duration-300 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-dirty/70 md:h-full md:flex-1 md:border-b-0 md:border-r md:last:border-r-0"
          >
            {/* Image, zooms warm on hover/focus */}
            <div className="absolute inset-0 transition-transform duration-[800ms] ease-out group-hover/panel:scale-[1.07] group-focus-visible/panel:scale-[1.07] motion-reduce:transition-none motion-reduce:group-hover/panel:scale-100">
              <ImageWithFallback
                fill
                src={category.image}
                name={category.name}
                showLabel={false}
                sizes="(min-width: 768px) 22vw, 100vw"
              />
            </div>

            {/* Scrim for text legibility */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, var(--color-void) 6%, color-mix(in srgb, var(--color-void) 42%, transparent) 46%, transparent 78%)",
              }}
            />

            {/* Warm gold + rust glow on hover / focus (no neon) */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100 group-focus-visible/panel:opacity-100 motion-reduce:transition-none"
              style={{
                boxShadow:
                  "inset 0 0 0 1px color-mix(in srgb, var(--color-gold-dirty) 55%, transparent), inset 0 -90px 70px -50px color-mix(in srgb, var(--color-rust) 50%, transparent), 0 0 44px -12px color-mix(in srgb, var(--color-gold-dirty) 55%, transparent)",
              }}
            />

            {/* Content */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-dirty">
                {`0${index + 1}`}
              </span>
              <h3 className="font-display text-2xl uppercase leading-[0.95] text-paper sm:text-3xl">
                {category.name}
              </h3>
              <p className="max-w-prose font-body text-sm leading-snug text-paper/80">
                {category.description}
              </p>
              {/* Old-paper sign on hover / focus */}
              <span className="mt-1 inline-flex w-fit -rotate-1 items-center gap-2 rounded-sm bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-void opacity-0 transition-all duration-300 group-hover/panel:translate-y-0 group-hover/panel:opacity-100 group-focus-visible/panel:translate-y-0 group-focus-visible/panel:opacity-100 motion-reduce:transition-none">
                Step inside &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
