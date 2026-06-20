import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { Reveal } from "@/components/Reveal";
import { travelCategories, getPlacesByCategory } from "@/data";

export const metadata: Metadata = {
  title: "Places | Moss and Iron: A Hà Nội Guide",
  description:
    "Historic sites, old streets, lakes and parks, museums, and unique local experiences across Hà Nội.",
};

/**
 * Places index.
 *
 * The five travel categories, each anchored by an id matching its slug so
 * /places#<slug> jumps straight to it. Each category gets a large header and a
 * grid of PlaceCards that link on to the place detail pages.
 */
export default function PlacesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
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

      <header className="mt-8 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-gold-dirty">
          Explore
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-normal text-paper sm:text-5xl md:text-6xl">
          Places in the Rain
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-paper/70 sm:text-lg">
          Five ways into the city, from temples and citadels to beer corners,
          quiet water, and the small rituals of an ordinary Hà Nội day.
        </p>
      </header>

      {travelCategories.map((category, index) => {
        const categoryPlaces = getPlacesByCategory(category.slug);
        return (
          <section
            key={category.slug}
            id={category.slug}
            className="scroll-mt-24 pt-16 sm:pt-24"
          >
            <SectionHeader
              label={`0${index + 1} / Explore`}
              title={category.name}
              description={category.intro}
            />
            <Reveal
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              delay={0.05}
            >
              {categoryPlaces.map((place) => (
                <PlaceCard
                  key={place.slug}
                  name={place.name}
                  description={place.shortDescription}
                  category={category.name}
                  imageSrc={place.image}
                  href={`/places/${place.slug}`}
                />
              ))}
            </Reveal>
          </section>
        );
      })}
    </main>
  );
}
