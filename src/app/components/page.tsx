import { SectionHeader } from "@/components/SectionHeader";
import { FoodCard } from "@/components/FoodCard";
import { RestaurantCard } from "@/components/RestaurantCard";
import { CategoryGate } from "@/components/CategoryGate";
import { InteractiveObject } from "@/components/InteractiveObject";
import { foods, restaurants, travelCategories } from "@/data";

/**
 * Phase 2 component gallery.
 *
 * One of each new component, all on the fallback image state (no real images
 * are present). Hover effects here also respond to touch and keyboard focus.
 */

const food = foods.find((f) => f.slug === "pho-bo")!;
const restaurant = restaurants.find((r) => r.slug === "pho-gia-truyen-bat-dan")!;
const category = travelCategories.find((c) => c.slug === "historic-sites")!;

function Subsection({
  label,
  note,
  children,
}: {
  label: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <div className="mb-5 flex flex-col gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold-dirty">
          {label}
        </span>
        <span className="font-body text-sm text-paper/50">{note}</span>
      </div>
      {children}
    </section>
  );
}

export default function ComponentsDemo() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeader
        label="Phase 2 / Components"
        title="Component Gallery"
        description="One of each reusable component, shown on the fallback image state. Try them with a mouse, by tapping, and with the keyboard (Tab to focus, then look for the lift, zoom, and glow)."
      />

      <Subsection
        label="FoodCard"
        note="Square image, Vietnamese and English names, category tag, and a Find best places button."
      >
        <div className="max-w-xs">
          <FoodCard food={food} />
        </div>
      </Subsection>

      <Subsection
        label="RestaurantCard"
        note="Three by two image, area, tags, description, and a placeholder map link."
      >
        <div className="max-w-md">
          <RestaurantCard restaurant={restaurant} />
        </div>
      </Subsection>

      <Subsection
        label="CategoryGate"
        note="Large 16:9 panel. The whole panel links to /places#slug and glows on hover or focus."
      >
        <CategoryGate category={category} />
      </Subsection>

      <Subsection
        label="InteractiveObject"
        note="Left: swaps to a hover image on hover, focus, or tap. Right: no hover image, so it degrades gracefully to the resting image."
      >
        <div className="grid max-w-md grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <InteractiveObject
              normalImage="/images/objects/lantern.jpg"
              hoverImage="/images/objects/lantern-lit.jpg"
              alt="Paper lantern that lights up"
              link="/places#old-quarter-culture"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">
              With hover image + link
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <InteractiveObject
              normalImage="/images/objects/cyclo.jpg"
              alt="Cyclo at rest"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">
              No hover image (degrades)
            </span>
          </div>
        </div>
      </Subsection>
    </main>
  );
}
