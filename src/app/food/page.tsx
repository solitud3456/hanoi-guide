import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { FoodCard } from "@/components/FoodCard";
import { Reveal } from "@/components/Reveal";
import { foodCategories, getFoodsByCategory } from "@/data";

export const metadata: Metadata = {
  title: "Food | Moss and Iron: A Hà Nội Guide",
  description:
    "Essential dishes, northern noodles, rice rolls and cakes, breakfast, rice dishes, street snacks, and drinks across Hà Nội.",
};

/**
 * Food index.
 *
 * One section per food category, in the canonical order from the data, each
 * anchored by an id matching its slug so /food#<slug> jumps straight to it.
 * Every FoodCard's "Find best places" button links on to /food/<slug>.
 */
export default function FoodPage() {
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
          Eat
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-normal text-paper sm:text-5xl md:text-6xl">
          What to Eat in the Rain
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-paper/70 sm:text-lg">
          Start with the essentials, then wander the noodle bowls, rice rolls,
          breakfasts, rice plates, street snacks, and the coffee that warms a
          grey morning.
        </p>
      </header>

      {foodCategories.map((category, index) => {
        const categoryFoods = getFoodsByCategory(category.slug);
        return (
          <section
            key={category.slug}
            id={category.slug}
            className="scroll-mt-24 pt-16 sm:pt-24"
          >
            <SectionHeader
              label={`0${index + 1} / Eat`}
              title={category.name}
              description={category.intro}
            />
            <Reveal
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              delay={0.05}
            >
              {categoryFoods.map((food) => (
                <FoodCard key={food.slug} food={food} />
              ))}
            </Reveal>
          </section>
        );
      })}
    </main>
  );
}
