import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { FoodCard } from "@/components/FoodCard";
import { Reveal } from "@/components/Reveal";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeCinematics } from "@/components/home/HomeCinematics";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { foodCategories, getFood, type Food } from "@/data";

/**
 * Home page: the front door of the guide.
 *
 * Order: full-screen hero, the five-panel category wall, a food preview, a
 * three day itinerary preview, and a final set of paths. Sections fade up on
 * first view via <Reveal/> (skipped under prefers-reduced-motion).
 */

const featuredFoodSlugs = [
  "pho-bo",
  "bun-cha",
  "cha-ca",
  "banh-cuon",
  "ca-phe-trung",
  "bia-hoi-ha-noi",
];

const featuredFoods = featuredFoodSlugs
  .map((slug) => getFood(slug))
  .filter((food): food is Food => Boolean(food));

const itineraryPreview = [
  {
    day: "Day 1",
    title: "Old Quarter and the Lake",
    stops: [
      "Hoàn Kiếm Lake",
      "Old Quarter",
      "St. Joseph's Cathedral",
      "Water Puppet Show",
    ],
    placeholder: false,
  },
  {
    day: "Day 2",
    title: "History and West Lake",
    stops: [
      "Temple of Literature",
      "Ho Chi Minh Mausoleum",
      "Imperial Citadel",
      "West Lake sunset",
      "Trấn Quốc Pagoda",
    ],
    placeholder: false,
  },
  {
    day: "Day 3",
    title: "Food crawl or a day trip",
    stops: [
      "Food crawl through the Old Quarter",
      "or Ninh Bình / Tràng An day trip",
    ],
    placeholder: true,
  },
];

const ctaBase =
  "group/cta relative flex items-center justify-between gap-3 rounded-sm border border-asphalt-wet px-5 py-4 font-mono text-xs uppercase tracking-[0.22em] text-paper transition-all duration-300 focus-visible:outline-none motion-reduce:transition-none";
const ctaMetal = "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))";

function CtaLink({
  href,
  label,
  accent,
}: {
  href: string;
  label: string;
  accent: "blue" | "pink" | "gold";
}) {
  const accentClass =
    accent === "pink"
      ? "hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty"
      : accent === "gold"
        ? "hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty"
        : "hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty";
  return (
    <Link href={href} className={`${ctaBase} ${accentClass}`} style={{ background: ctaMetal }}>
      {label}
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover/cta:translate-x-1 group-focus-visible/cta:translate-x-1 motion-reduce:transition-none"
      >
        &rarr;
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main>
      {/*
        CINEMATIC SCROLL: Lenis smooth scroll is global (see SmoothScroll in the
        root layout). HomeCinematics adds the GSAP ScrollTrigger hero parallax on
        the targets below. Both are disabled under prefers-reduced-motion. Card
        and section reveals remain on Motion (<Reveal/>) to avoid double-driving.
      */}
      <HomeCinematics />

      {/* 1. Hero */}
      <HomeHero />

      {/* 2. Five Ways Into the City: full-bleed category poster wall.
          Replaces the old hover-zone street map and the places overview. */}
      <CategoryStrip />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">

        {/* 4. Food preview */}
        <section className="py-20 sm:py-28">
          <SectionHeader
            label="Eat"
            title="What to Eat in the Rain"
            description="Start with the essentials, then wander the noodle bowls, cakes, snacks, and coffee."
          />

          <Reveal className="mt-8" delay={0.05}>
            <ul className="flex flex-wrap gap-2">
              {foodCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/food#${category.slug}`}
                    className="inline-flex rounded-sm border border-gold-dirty/25 bg-void/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-dirty transition-colors duration-300 hover:border-gold-dirty/60 hover:text-gold-dirty focus-visible:border-gold-dirty/60 focus-visible:text-gold-dirty focus-visible:outline-none"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            delay={0.1}
          >
            {featuredFoods.map((food) => (
              <FoodCard key={food.slug} food={food} />
            ))}
          </Reveal>
        </section>

        {/* 5. Itinerary preview */}
        <section className="py-20 sm:py-28">
          <SectionHeader
            label="Plan"
            title="Three Days, Loosely Held"
            description="A simple spine for a first visit. Bend it to the weather and your appetite."
          />

          <Reveal className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3" delay={0.05}>
            {itineraryPreview.map((day) => (
              <article
                key={day.day}
                className="flex flex-col gap-4 rounded-sm border border-asphalt-wet/70 bg-asphalt/30 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold-dirty">
                    {day.day}
                  </span>
                  {day.placeholder && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
                      Placeholder
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-normal text-paper">
                  {day.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {day.stops.map((stop) => (
                    <li
                      key={stop}
                      className="flex gap-2 font-body text-sm leading-snug text-paper/60"
                    >
                      <span aria-hidden className="text-rust/80">
                        /
                      </span>
                      {stop}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>

          <Reveal className="mt-8" delay={0.1}>
            <Link
              href="/itinerary"
              className="group/link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-paper/80 transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
            >
              See the full three day plan
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </section>

        {/* 6. Final paths */}
        <section className="pb-24 pt-4 sm:pb-32">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-dirty">
              Three ways to begin
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <CtaLink href="/places#old-quarter-culture" label="Enter the Old Quarter" accent="blue" />
              <CtaLink href="/food" label="Start with food" accent="pink" />
              <CtaLink href="/itinerary" label="Plan your first day" accent="gold" />
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
