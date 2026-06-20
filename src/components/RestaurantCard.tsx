import { ImageWithFallback } from "./ImageWithFallback";
import type { Restaurant } from "@/data";

/**
 * RestaurantCard
 *
 * A place to eat: 3:2 image, name, area, tags, description, and a map link
 * (placeholder for now). Lift fires on hover AND focus-within; the map button
 * carries hover + focus-visible states, so mouse, touch, and keyboard all work.
 * Motion collapses under prefers-reduced-motion.
 */

type RestaurantCardProps = {
  restaurant: Restaurant;
  className?: string;
};

export function RestaurantCard({ restaurant, className = "" }: RestaurantCardProps) {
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
          <ImageWithFallback
            src={restaurant.image}
            name={restaurant.name}
            ratio="restaurantCard"
          />
        </div>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
          style={{
            background: "linear-gradient(to top, var(--color-void), transparent)",
          }}
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-normal text-paper">
            {restaurant.name}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-dirty">
            {restaurant.area}
          </p>
        </div>

        {restaurant.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {restaurant.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-paper/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <p className="flex-1 font-body text-sm leading-relaxed text-paper/60">
          {restaurant.description}
        </p>

        <a
          href={restaurant.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn relative mt-1 inline-flex w-fit items-center gap-2 rounded-sm border border-asphalt-wet px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80 transition-all duration-300 hover:border-gold-dirty hover:text-gold-dirty focus-visible:border-gold-dirty focus-visible:text-gold-dirty focus-visible:outline-none motion-reduce:transition-none"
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
                "0 0 18px -2px color-mix(in srgb, var(--color-gold-dirty) 65%, transparent), inset 0 0 12px -6px var(--color-gold-dirty)",
            }}
          />
          View on map
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1 motion-reduce:transition-none"
          >
            &rarr;
          </span>
        </a>
      </div>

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
