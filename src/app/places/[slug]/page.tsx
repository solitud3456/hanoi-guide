import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { FoodCard } from "@/components/FoodCard";
import { Reveal } from "@/components/Reveal";
import {
  places,
  getPlace,
  getTravelCategory,
  getRelatedFoodsForPlace,
} from "@/data";

type Params = { slug: string };

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return { title: "Place not found | Moss and Iron" };
  return {
    title: `${place.name} | Moss and Iron: A Hà Nội Guide`,
    description: place.shortDescription,
  };
}

const backButton =
  "group/back relative inline-flex w-fit items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-all duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none motion-reduce:transition-none";
const metalBackground =
  "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))";

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();

  const category = getTravelCategory(place.categorySlug);
  const nearbyFoods = getRelatedFoodsForPlace(place);

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/places"
        className="group/top inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/65 transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
      >
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover/top:-translate-x-1 motion-reduce:transition-none"
        >
          &larr;
        </span>
        All places
      </Link>

      {/* Detail hero */}
      <section className="relative mt-6 overflow-hidden rounded-sm border border-asphalt-wet/60">
        <ImageWithFallback
          src={place.image}
          name={place.name}
          ratio="detailHero"
          priority
          sizes="100vw"
          showLabel={false}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-void) 8%, color-mix(in srgb, var(--color-void) 45%, transparent) 45%, transparent 80%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-8">
          {category && (
            <Link
              href={`/places#${category.slug}`}
              className="w-fit rounded-sm border border-gold-dirty/30 bg-void/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-dirty backdrop-blur-sm transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
            >
              {category.name}
            </Link>
          )}
          <h1
            className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-normal text-paper sm:text-6xl md:text-7xl"
            style={{
              textShadow: "0 4px 28px color-mix(in srgb, var(--color-void) 85%, transparent)",
            }}
          >
            {place.name}
          </h1>
        </div>
      </section>

      {/* Lead */}
      <p className="mt-8 max-w-3xl font-body text-lg leading-relaxed text-paper/80">
        {place.shortDescription}
      </p>

      {/* Body: long description + good-to-know */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="font-body text-base leading-relaxed text-paper/65">
            {place.longDescription}
          </p>
        </div>

        <aside className="flex flex-col gap-6 rounded-sm border border-asphalt-wet/70 bg-asphalt/30 p-5">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty">
              Best time to visit
            </span>
            <span className="font-body text-sm leading-relaxed text-paper/70">
              {place.bestTimeToVisit}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty">
              Location
            </span>
            <span className="font-body text-sm leading-relaxed text-paper/70">
              {place.locationHint}
            </span>
          </div>

          {place.tips.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty">
                Tips
              </span>
              <ul className="flex flex-col gap-2">
                {place.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2 font-body text-sm leading-snug text-paper/70"
                  >
                    <span aria-hidden className="text-rust/80">
                      /
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Nearby food */}
      {nearbyFoods.length > 0 && (
        <section className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-dirty">
            Eat nearby
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-normal text-paper sm:text-3xl">
            Nearby Food
          </h2>
          <Reveal
            className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            delay={0.05}
          >
            {nearbyFoods.map((food) => (
              <FoodCard key={food.slug} food={food} />
            ))}
          </Reveal>
        </section>
      )}

      {/* Back to places */}
      <div className="mt-16">
        <Link href="/places" className={backButton} style={{ background: metalBackground }}>
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover/back:-translate-x-1 motion-reduce:transition-none"
          >
            &larr;
          </span>
          Back to places
        </Link>
      </div>
    </main>
  );
}
