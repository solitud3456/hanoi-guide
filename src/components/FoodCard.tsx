import Link from "next/link";
import { ImageWithFallback } from "./ImageWithFallback";
import { getFoodCategory, type Food } from "@/data";

/**
 * FoodCard
 *
 * A single dish: square (1:1) image, Vietnamese name, English name, short
 * description, a quiet category tag, and a "Find best places" action.
 *
 * Interaction is CSS-driven so it works for mouse, touch, and keyboard alike:
 * the lift and image zoom fire on group-hover AND group-focus-within (when the
 * inner link is focused), and the button carries matching hover + focus-visible
 * states. All motion collapses under prefers-reduced-motion.
 */

type FoodCardProps = {
  food: Food;
  /** Defaults to the food detail route. */
  href?: string;
  className?: string;
};

export function FoodCard({ food, href, className = "" }: FoodCardProps) {
  const categoryName =
    getFoodCategory(food.categorySlug)?.name ?? food.categorySlug;
  const target = href ?? `/food/${food.slug}`;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-sm border border-asphalt-wet/70 bg-asphalt/30 transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-within:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none ${className}`}
      style={{
        boxShadow:
          "0 14px 40px -22px color-mix(in srgb, var(--color-void) 90%, transparent)",
      }}
    >
      {/* Image area with hover/focus zoom */}
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[700ms] ease-out group-hover:scale-[1.06] group-focus-within:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100">
          <ImageWithFallback src={food.image} name={food.name} ratio="foodCard" />
        </div>

        {/* Category tag: quiet, subordinate to the name */}
        <span className="absolute left-3 top-3 rounded-sm border border-gold-dirty/25 bg-void/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-gold-dirty backdrop-blur-sm">
          {categoryName}
        </span>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
          style={{
            background: "linear-gradient(to top, var(--color-void), transparent)",
          }}
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-normal text-paper">
          {food.name}
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-dirty">
          {food.englishName}
        </p>
        <p className="mt-1 flex-1 font-body text-sm leading-relaxed text-paper/60">
          {food.shortDescription}
        </p>

        <Link
          href={target}
          className="group/btn relative mt-2 inline-flex w-fit items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-all duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none motion-reduce:transition-none"
          style={{
            background:
              "linear-gradient(160deg, var(--color-asphalt-wet), var(--color-asphalt))",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100 motion-reduce:transition-none"
            style={{
              boxShadow:
                "0 0 18px -2px color-mix(in srgb, var(--color-rust) 70%, transparent), inset 0 0 12px -6px var(--color-rust)",
            }}
          />
          Find best places
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1 motion-reduce:transition-none"
          >
            &rarr;
          </span>
        </Link>
      </div>

      {/* Hairline top edge that warms on hover/focus */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--color-gold-dirty) 80%, transparent), transparent)",
        }}
      />
    </article>
  );
}
