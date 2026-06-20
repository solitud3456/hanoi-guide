import Link from "next/link";
import { ImageWithFallback } from "@/components/ImageWithFallback";

/**
 * HomeHero
 *
 * Full-screen opening: the rainy street fills the frame, the place is named
 * first (title + subtitle), and only then does the guide split into two equal
 * paths, Explore and Eat. The two buttons share weight and size on purpose so
 * neither food nor sightseeing wins; only their hover accent differs.
 */

const HERO_SRC = "/images/hero/hanoi-main-street-placeholder.jpg";

const pathButtonBase =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-sm border border-asphalt-wet px-6 py-3 font-mono text-xs uppercase tracking-[0.24em] text-paper transition-all duration-300 focus-visible:outline-none motion-reduce:transition-none sm:min-w-[200px]";

const metalBackground =
  "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))";

export function HomeHero() {
  return (
    <section
      data-hero-section
      className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden"
    >
      {/* Background street, full-bleed cover (captionless: the H1 carries the title).
          Wrapped in an absolute layer so it covers the section; the inner
          ImageWithFallback fills that layer rather than sitting in flow.
          data-hero-parallax is driven by GSAP (HomeCinematics) for a slow drift. */}
      <div data-hero-parallax className="absolute inset-0 will-change-transform">
        <ImageWithFallback
          src={HERO_SRC}
          name="Hà Nội after rain"
          ratio="hero"
          priority
          sizes="100vw"
          showLabel={false}
          className="h-full"
        />
      </div>

      {/* Blend the photo into the page: fade it into bg-void at the bottom and
          both sides so there is no hard seam, then a soft vignette pulls the
          edges down into the dark. The image still reads as a placed photo. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, var(--color-void) 4%, color-mix(in srgb, var(--color-void) 40%, transparent) 44%, transparent 74%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, var(--color-void) 0%, transparent 16%, transparent 84%, var(--color-void) 100%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 130% at 50% 40%, transparent 52%, color-mix(in srgb, var(--color-void) 92%, transparent) 100%)",
        }}
      />

      {/* Final scrim so the title always reads over the photo */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 122%, color-mix(in srgb, var(--color-void) 70%, transparent), transparent 60%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
        <span
          className="inline-block -rotate-1 bg-paper px-3 py-1 font-mono text-xs uppercase tracking-[0.22em] text-void sm:text-sm"
          style={{
            boxShadow:
              "2px 3px 0 color-mix(in srgb, var(--color-void) 55%, transparent)",
            borderTop: "2px solid color-mix(in srgb, var(--color-rust) 70%, transparent)",
          }}
        >
          An Old Quarter Guide
        </span>

        <h1
          className="mt-4 font-display text-5xl font-bold uppercase leading-[0.9] tracking-normal text-paper sm:text-6xl md:text-7xl"
          style={{
            textShadow: "0 4px 30px color-mix(in srgb, var(--color-void) 85%, transparent)",
          }}
        >
          Hà Nội
          <br />
          After Rain
        </h1>

        <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-paper/75 sm:text-lg">
          One thousand years of history, thirty-six guild streets, and the best
          street food on earth, all crammed around a lake where a golden turtle
          once returned a magic sword. Welcome to Hà Nội. Pull up a plastic
          stool.
        </p>

        {/* Two equal paths */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/places"
            className={`${pathButtonBase} hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty`}
            style={{ background: metalBackground }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100 motion-reduce:transition-none"
              style={{
                boxShadow:
                  "0 0 22px -4px color-mix(in srgb, var(--color-gold-dirty) 65%, transparent), inset 0 0 14px -8px var(--color-gold-dirty)",
              }}
            />
            Explore the Streets
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1 motion-reduce:transition-none"
            >
              &rarr;
            </span>
          </Link>

          <Link
            href="/food"
            className={`${pathButtonBase} hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty`}
            style={{ background: metalBackground }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100 motion-reduce:transition-none"
              style={{
                boxShadow:
                  "0 0 22px -4px color-mix(in srgb, var(--color-rust) 65%, transparent), inset 0 0 14px -8px var(--color-rust)",
              }}
            />
            Follow the Smoke
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1 motion-reduce:transition-none"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
