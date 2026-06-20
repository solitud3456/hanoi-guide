import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { RestaurantCard } from "@/components/RestaurantCard";
import { Reveal } from "@/components/Reveal";
import {
  foods,
  getFood,
  getFoodCategory,
  getRestaurantsForFood,
} from "@/data";

type Params = { slug: string };

export function generateStaticParams() {
  return foods.map((food) => ({ slug: food.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const food = getFood(slug);
  if (!food) return { title: "Dish not found | Moss and Iron" };
  return {
    title: `${food.name} (${food.englishName}) | Moss and Iron: A Hà Nội Guide`,
    description: food.shortDescription,
  };
}

/**
 * A few dishes are not single-dish specialties: xôi gà is served at savory
 * sticky-rice (xôi mặn) shops, and the rice braises live at home-style cơm Bắc
 * and cơm niêu eateries. We flag that above their restaurant lists so the venue
 * choices never imply a specialist that does not exist.
 */
const sharedVenueNotes: Record<string, string> = {
  "xoi-ga":
    "Hà Nội serves xôi gà inside savory sticky-rice (xôi mặn) shops rather than at single-dish specialists, so these are the best-known xôi shops that include it.",
  "ca-kho-to":
    "Cá kho tộ is a home-cooked dish served at northern cơm Bắc and cơm niêu (clay-pot rice) eateries rather than at single-dish specialists.",
  "thit-kho-tau":
    "Thịt kho tàu is a home-cooked dish served at northern cơm Bắc and cơm niêu eateries rather than at single-dish specialists.",
};

const backButton =
  "group/back relative inline-flex w-fit items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-all duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none motion-reduce:transition-none";
const metalBackground =
  "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))";

export default async function FoodDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const food = getFood(slug);
  if (!food) notFound();

  const category = getFoodCategory(food.categorySlug);
  const restaurants = getRestaurantsForFood(food);

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/food"
        className="group/top inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/65 transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
      >
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover/top:-translate-x-1 motion-reduce:transition-none"
        >
          &larr;
        </span>
        All food
      </Link>

      {/* Hero: large warm image beside the details */}
      <section className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative">
          {/* Warm lamplight behind the dish, so it reads appetising in the dark */}
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 45%, color-mix(in srgb, var(--color-gold-dirty) 40%, transparent), transparent 70%)",
            }}
          />
          <div className="overflow-hidden rounded-sm border border-asphalt-wet/60">
            <ImageWithFallback
              src={food.image}
              name={food.name}
              ratio="foodCard"
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              showLabel={false}
            />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {category && (
            <Link
              href={`/food#${category.slug}`}
              className="w-fit rounded-sm border border-gold-dirty/30 bg-void/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-dirty transition-colors duration-300 hover:text-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none"
            >
              {category.name}
            </Link>
          )}

          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-normal text-paper sm:text-5xl md:text-6xl">
              {food.name}
            </h1>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold-dirty">
              {food.englishName}
            </p>
          </div>

          <p className="font-body text-lg leading-relaxed text-paper/80">
            {food.shortDescription}
          </p>
          <p className="font-body text-base leading-relaxed text-paper/60">
            {food.longDescription}
          </p>

          {food.flavorTags.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty">
                Flavor
              </span>
              <ul className="flex flex-wrap gap-1.5">
                {food.flavorTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-paper/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-dirty">
              Best time to eat
            </span>
            <span className="font-body text-sm leading-relaxed text-paper/70">
              {food.bestTimeToEat}
            </span>
          </div>
        </div>
      </section>

      {/* Best places to try this */}
      {restaurants.length > 0 && (
        <section className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-dirty">
            Where to find it
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-normal text-paper sm:text-3xl">
            Best Places to Try This
          </h2>
          {sharedVenueNotes[food.slug] && (
            <p className="mt-3 max-w-2xl rounded-sm border border-gold-dirty/25 bg-void/40 px-4 py-3 font-body text-sm leading-relaxed text-paper/70">
              {sharedVenueNotes[food.slug]}
            </p>
          )}
          <Reveal
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2"
            delay={0.05}
          >
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.slug} restaurant={restaurant} />
            ))}
          </Reveal>
        </section>
      )}

      {/* Back to food */}
      <div className="mt-16">
        <Link href="/food" className={backButton} style={{ background: metalBackground }}>
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover/back:-translate-x-1 motion-reduce:transition-none"
          >
            &larr;
          </span>
          Back to food
        </Link>
      </div>
    </main>
  );
}
