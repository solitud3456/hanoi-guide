import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { Reveal } from "@/components/Reveal";
import { ItineraryCinematics } from "@/components/itinerary/ItineraryCinematics";
import { getPlace, getTravelCategory } from "@/data";

export const metadata: Metadata = {
  title: "Itinerary | Moss and Iron: A Hà Nội Guide",
  description:
    "A loose three day route through Hà Nội: the lake and the Old Quarter, history and the sunset lake, then a day trip or a food crawl.",
};

/**
 * Itinerary: a cinematic vertical flow.
 *
 * Each day is a section with a vertical timeline (a connecting rail and
 * numbered nodes). Real stops reuse PlaceCard and link to /places/<slug>;
 * stops carry a time-of-day cue for rhythm. Day 3 is a fork of two
 * placeholder options. All reveals are skipped under prefers-reduced-motion.
 */

type Stop = { slug: string; time: string };

/** A swap-in stop. With href it is a real link (a place or dish page). */
type Alternate = { label: string; href?: string };

type Day = {
  day: number;
  title: string;
  description: string;
  stops: Stop[];
  /** Extra stops you can swap into the day so it never feels fixed. */
  alternates: Alternate[];
};

const days: Day[] = [
  {
    day: 1,
    title: "The Lake and the Old Quarter",
    description:
      "Start at the water, lose an afternoon in the trade streets, and end under the lacquered puppets.",
    stops: [
      { slug: "hoan-kiem-lake", time: "Morning" },
      { slug: "hanoi-old-quarter", time: "Midday" },
      { slug: "st-josephs-cathedral", time: "Afternoon" },
      { slug: "traditional-water-puppet-show", time: "Evening" },
    ],
    alternates: [
      {
        label: "Đồng Xuân Market, the Old Quarter's big covered market",
        href: "/places/dong-xuan-market",
      },
      {
        label: "Tạ Hiện beer corner in the evening",
        href: "/places/ta-hien-street",
      },
      {
        label: "A cyclo ride through the 36 streets",
        href: "/places/ride-a-cyclo-old-quarter",
      },
    ],
  },
  {
    day: 2,
    title: "History, Then the Sunset Lake",
    description:
      "A morning of temples and citadels that drifts west toward the water at dusk.",
    stops: [
      { slug: "temple-of-literature", time: "Morning" },
      { slug: "ho-chi-minh-mausoleum", time: "Late morning" },
      { slug: "imperial-citadel-of-thang-long", time: "Afternoon" },
      { slug: "west-lake", time: "Sunset" },
      { slug: "tran-quoc-pagoda", time: "Dusk" },
    ],
    alternates: [
      {
        label: "One Pillar Pagoda, beside the mausoleum",
        href: "/places/one-pillar-pagoda",
      },
      {
        label: "Hỏa Lò Prison, the colonial jail",
        href: "/places/hoa-lo-prison",
      },
      {
        label: "Vietnam Museum of Ethnology",
        href: "/places/vietnam-museum-of-ethnology",
      },
      {
        label: "Long Biên Bridge at golden hour",
        href: "/places/long-bien-bridge-area",
      },
    ],
  },
];

const dayThreeOptions: {
  name: string;
  note: string;
  alternates: Alternate[];
  link?: string;
  linkLabel?: string;
}[] = [
  {
    name: "Ninh Bình / Tràng An Day Trip",
    note: "Push out of the city into limestone and water: slow boats through flooded caves and karst cliffs, a full day out and back.",
    alternates: [
      { label: "Tràng An boats through the caves" },
      { label: "The old capital at Hoa Lư" },
      { label: "The climb up Mua Cave" },
    ],
  },
  {
    name: "Hanoi Food Crawl",
    note: "Stay and eat the Old Quarter bowl by bowl, from a dawn bowl of phở to a late beer corner.",
    alternates: [
      { label: "A phở breakfast", href: "/food/pho-bo" },
      { label: "A bún chả lunch", href: "/food/bun-cha" },
      { label: "Egg coffee in the afternoon", href: "/food/ca-phe-trung" },
      { label: "Bia hơi at night", href: "/food/bia-hoi-ha-noi" },
    ],
    link: "/food",
    linkLabel: "Browse the food guide",
  },
];

/**
 * Alternates: the "Also worth it" swap-in list under a day. Items with an href
 * link to their place or dish page; plain items (the day-trip sights) are text.
 */
function Alternates({ items }: { items: Alternate[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-8 rounded-sm border border-asphalt-wet/60 bg-asphalt/20 p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold-dirty">
        Also worth it
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="font-body text-sm leading-relaxed text-paper/70"
          >
            {item.href ? (
              <Link
                href={item.href}
                className="group/alt inline-flex items-center gap-1.5 text-paper/85 underline decoration-asphalt-wet underline-offset-4 transition-colors duration-300 hover:text-gold-dirty hover:decoration-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
              >
                {item.label}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover/alt:translate-x-0.5 motion-reduce:transition-none"
                >
                  &rarr;
                </span>
              </Link>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimelineStop({ stop, index }: { stop: Stop; index: number }) {
  const place = getPlace(stop.slug);
  if (!place) return null;
  const category = getTravelCategory(place.categorySlug);

  return (
    <li className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
      {/* Node on the rail */}
      <span
        aria-hidden
        className="absolute left-0 top-1 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-gold-dirty/50 bg-void font-mono text-[11px] text-gold-dirty/90"
      >
        {index}
      </span>

      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-gold-dirty">
        {stop.time}
      </p>

      <Reveal delay={0.05}>
        <PlaceCard
          name={place.name}
          description={place.shortDescription}
          category={category?.name ?? ""}
          imageSrc={place.image}
          href={`/places/${place.slug}`}
        />
      </Reveal>
    </li>
  );
}

export default function ItineraryPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      {/* GSAP rail-draw on the day timelines; disabled under reduced motion. */}
      <ItineraryCinematics />
      <Link
        href="/"
        className="group/back inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/65 transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
      >
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover/back:-translate-x-1 motion-reduce:transition-none"
        >
          &larr;
        </span>
        Hà Nội After Rain
      </Link>

      <header className="mt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-gold-dirty">
          Plan
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-normal text-paper sm:text-5xl md:text-6xl">
          Three Days in the Rain
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-paper/70 sm:text-lg">
          A loose route, not a schedule. Follow it stop by stop or pull out the
          pieces that fit your day. Bend it to the weather and your appetite.
        </p>
      </header>

      {days.map((day) => (
        <section key={day.day} className="pt-16 sm:pt-20">
          <SectionHeader
            label={`Day 0${day.day}`}
            title={day.title}
            description={day.description}
          />
          <ol className="relative mt-10 ml-3 border-l border-rust/30 sm:ml-4">
            {/* GSAP draws this bright fill over the static rust rail on scroll */}
            <span
              data-rail-fill
              aria-hidden
              className="pointer-events-none absolute left-[-1px] top-0 h-full w-px origin-top scale-y-0"
              style={{
                background:
                  "linear-gradient(to bottom, var(--color-gold-dirty), var(--color-rust))",
              }}
            />
            {day.stops.map((stop, index) => (
              <TimelineStop key={stop.slug} stop={stop} index={index + 1} />
            ))}
          </ol>
          <Alternates items={day.alternates} />
        </section>
      ))}

      {/* Day 3: a fork, your choice */}
      <section className="pt-16 sm:pt-20">
        <SectionHeader
          label="Day 03"
          title="The Third Day Is Yours"
          description="Push out of the city into limestone and water, or stay and eat the Old Quarter bowl by bowl."
        />
        <Reveal className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2" delay={0.05}>
          {dayThreeOptions.map((option) => (
            <article
              key={option.name}
              className="flex flex-col gap-3 rounded-sm border border-asphalt-wet/70 bg-asphalt/30 p-5"
            >
              <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-normal text-paper">
                {option.name}
              </h3>
              <p className="font-body text-sm leading-relaxed text-paper/60">
                {option.note}
              </p>

              <div className="mt-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-dirty">
                  Also worth it
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {option.alternates.map((item) => (
                    <li
                      key={item.label}
                      className="font-body text-sm leading-relaxed text-paper/65"
                    >
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="group/alt inline-flex items-center gap-1.5 text-paper/85 underline decoration-asphalt-wet underline-offset-4 transition-colors duration-300 hover:text-gold-dirty hover:decoration-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
                        >
                          {item.label}
                          <span
                            aria-hidden
                            className="transition-transform duration-300 group-hover/alt:translate-x-0.5 motion-reduce:transition-none"
                          >
                            &rarr;
                          </span>
                        </Link>
                      ) : (
                        item.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {option.link && (
                <Link
                  href={option.link}
                  className="group/link mt-auto inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
                >
                  {option.linkLabel ?? "Open"}
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                  >
                    &rarr;
                  </span>
                </Link>
              )}
            </article>
          ))}
        </Reveal>
      </section>

      {/* Close */}
      <section className="pt-16">
        <div className="flex flex-col gap-4 rounded-sm border border-asphalt-wet/60 bg-asphalt/20 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-sm leading-relaxed text-paper/65">
            Wander off the route any time. The city rewards it.
          </p>
          <div className="flex gap-3">
            <Link
              href="/places"
              className="inline-flex items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-colors duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
              style={{
                background:
                  "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))",
              }}
            >
              Places
            </Link>
            <Link
              href="/food"
              className="inline-flex items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-colors duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
              style={{
                background:
                  "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))",
              }}
            >
              Food
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
