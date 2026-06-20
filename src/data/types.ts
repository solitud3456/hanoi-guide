/**
 * Data layer types for the Moss and Iron Hà Nội guide.
 *
 * Reference rules (all slugs are local, kebab-case ids):
 *   Place.categorySlug      -> TravelCategory.slug
 *   Place.relatedFoodSlugs  -> Food.slug        (placeholder, editable)
 *   Food.categorySlug       -> FoodCategory.slug
 *   Food.restaurantSlugs    -> Restaurant.slug  (authored wiring, source of truth)
 *   Restaurant.relatedFoodSlugs -> Food.slug     (derived inverse of the above)
 *
 * Image paths are always local, under /public/images, referenced from the web
 * root as /images/... so missing files fall back gracefully in the UI.
 */

export interface TravelCategory {
  slug: string;
  name: string;
  /** Short tagline, used on cards, panels, and previews. */
  description: string;
  /** Longer atmospheric intro, shown on the category section of the index. */
  intro: string;
  /** Panel image for the home category strip: /images/categories/<slug>.jpg */
  image: string;
  /** Ordered place slugs in this category (derived from places). */
  items: string[];
}

export interface Place {
  name: string;
  slug: string;
  /** -> TravelCategory.slug */
  categorySlug: string;
  shortDescription: string;
  /** Placeholder. Replace with the full write-up. */
  longDescription: string;
  /** /images/places/<slug>.jpg */
  image: string;
  /** Placeholder. */
  bestTimeToVisit: string;
  /** Placeholder. */
  locationHint: string;
  /** Placeholder. */
  tips: string[];
  /** Placeholder starter links -> Food.slug */
  relatedFoodSlugs: string[];
}

export interface FoodCategory {
  slug: string;
  name: string;
  /** Short tagline, used on chips and previews. */
  description: string;
  /** Longer atmospheric intro, shown on the category section of the index. */
  intro: string;
  /** Ordered food slugs in this category (derived from foods). */
  items: string[];
}

export interface Food {
  name: string;
  slug: string;
  /** -> FoodCategory.slug */
  categorySlug: string;
  englishName: string;
  shortDescription: string;
  /** Placeholder. Replace with the full write-up. */
  longDescription: string;
  /** /images/food/<slug>.jpg */
  image: string;
  /** Placeholder. */
  flavorTags: string[];
  /** Placeholder. */
  bestTimeToEat: string;
  /** Authored wiring -> Restaurant.slug (one or two per food). */
  restaurantSlugs: string[];
}

export interface HeroZone {
  /** -> TravelCategory.slug */
  slug: string;
  label: string;
  /** Top-left x, as a percent of the hero image width. */
  xPct: number;
  /** Top-left y, as a percent of the hero image height. */
  yPct: number;
  /** Width, as a percent of the hero image width. */
  wPct: number;
  /** Height, as a percent of the hero image height. */
  hPct: number;
}

export interface Restaurant {
  name: string;
  slug: string;
  /** Derived inverse of Food.restaurantSlugs. */
  relatedFoodSlugs: string[];
  /** Placeholder. */
  address: string;
  /** Placeholder. */
  area: string;
  /** Placeholder. */
  description: string;
  /** Placeholder. */
  mapLink: string;
  /** /images/restaurants/<slug>.jpg */
  image: string;
  /** Placeholder. */
  tags: string[];
}
