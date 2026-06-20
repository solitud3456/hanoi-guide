/**
 * Data layer entry point for the Moss and Iron Hà Nội guide.
 *
 * Re-exports the typed collections and a small set of slug accessors and
 * relationship helpers that the pages built in later phases will use. Also
 * exposes validateData() / assertDataIntegrity() so cross-reference drift is
 * caught early.
 */

import type {
  Food,
  FoodCategory,
  Place,
  Restaurant,
  TravelCategory,
} from "./types";
import { travelCategories } from "./travel-categories";
import { places } from "./places";
import { foodCategories } from "./food-categories";
import { foods } from "./foods";
import { restaurants } from "./restaurants";
import { heroZones } from "./hero-zones";

export type {
  Food,
  FoodCategory,
  HeroZone,
  Place,
  Restaurant,
  TravelCategory,
} from "./types";
export { travelCategories } from "./travel-categories";
export { places } from "./places";
export { foodCategories } from "./food-categories";
export { foods } from "./foods";
export { restaurants } from "./restaurants";
export { heroZones } from "./hero-zones";

// ---- Lookup maps (built once) ----
const travelCategoryBySlug = new Map(travelCategories.map((c) => [c.slug, c]));
const placeBySlug = new Map(places.map((p) => [p.slug, p]));
const foodCategoryBySlug = new Map(foodCategories.map((c) => [c.slug, c]));
const foodBySlug = new Map(foods.map((f) => [f.slug, f]));
const restaurantBySlug = new Map(restaurants.map((r) => [r.slug, r]));

// ---- Travel accessors ----
export const getTravelCategory = (slug: string): TravelCategory | undefined =>
  travelCategoryBySlug.get(slug);

export const getPlace = (slug: string): Place | undefined =>
  placeBySlug.get(slug);

export const getPlacesByCategory = (categorySlug: string): Place[] =>
  places.filter((p) => p.categorySlug === categorySlug);

// ---- Food accessors ----
export const getFoodCategory = (slug: string): FoodCategory | undefined =>
  foodCategoryBySlug.get(slug);

export const getFood = (slug: string): Food | undefined => foodBySlug.get(slug);

export const getFoodsByCategory = (categorySlug: string): Food[] =>
  foods.filter((f) => f.categorySlug === categorySlug);

// ---- Restaurant accessors ----
export const getRestaurant = (slug: string): Restaurant | undefined =>
  restaurantBySlug.get(slug);

// ---- Relationship helpers ----
export const getRelatedFoodsForPlace = (place: Place): Food[] =>
  place.relatedFoodSlugs
    .map((slug) => foodBySlug.get(slug))
    .filter((f): f is Food => Boolean(f));

export const getRestaurantsForFood = (food: Food): Restaurant[] =>
  food.restaurantSlugs
    .map((slug) => restaurantBySlug.get(slug))
    .filter((r): r is Restaurant => Boolean(r));

export const getFoodsForRestaurant = (restaurant: Restaurant): Food[] =>
  restaurant.relatedFoodSlugs
    .map((slug) => foodBySlug.get(slug))
    .filter((f): f is Food => Boolean(f));

// ---- Integrity ----

/** Returns a list of cross-reference problems. Empty means the data is sound. */
export function validateData(): string[] {
  const issues: string[] = [];

  const unique = (label: string, slugs: string[]) => {
    const seen = new Set<string>();
    for (const slug of slugs) {
      if (seen.has(slug)) issues.push(`Duplicate ${label} slug: ${slug}`);
      seen.add(slug);
    }
  };

  unique("travel category", travelCategories.map((c) => c.slug));
  unique("place", places.map((p) => p.slug));
  unique("food category", foodCategories.map((c) => c.slug));
  unique("food", foods.map((f) => f.slug));
  unique("restaurant", restaurants.map((r) => r.slug));

  for (const place of places) {
    if (!travelCategoryBySlug.has(place.categorySlug)) {
      issues.push(
        `Place "${place.slug}" references missing travel category "${place.categorySlug}"`,
      );
    }
    for (const slug of place.relatedFoodSlugs) {
      if (!foodBySlug.has(slug)) {
        issues.push(`Place "${place.slug}" references missing food "${slug}"`);
      }
    }
  }

  for (const food of foods) {
    if (!foodCategoryBySlug.has(food.categorySlug)) {
      issues.push(
        `Food "${food.slug}" references missing food category "${food.categorySlug}"`,
      );
    }
    if (food.restaurantSlugs.length === 0) {
      issues.push(`Food "${food.slug}" has no restaurants wired`);
    }
    for (const slug of food.restaurantSlugs) {
      if (!restaurantBySlug.has(slug)) {
        issues.push(
          `Food "${food.slug}" references missing restaurant "${slug}"`,
        );
      }
    }
  }

  for (const restaurant of restaurants) {
    if (restaurant.relatedFoodSlugs.length === 0) {
      issues.push(`Restaurant "${restaurant.slug}" relates to no foods`);
    }
    for (const slug of restaurant.relatedFoodSlugs) {
      if (!foodBySlug.has(slug)) {
        issues.push(
          `Restaurant "${restaurant.slug}" references missing food "${slug}"`,
        );
      }
    }
  }

  for (const zone of heroZones) {
    if (!travelCategoryBySlug.has(zone.slug)) {
      issues.push(
        `Hero zone "${zone.slug}" references missing travel category "${zone.slug}"`,
      );
    }
    const within = (n: number) => n >= 0 && n <= 100;
    if (
      !within(zone.xPct) ||
      !within(zone.yPct) ||
      !within(zone.xPct + zone.wPct) ||
      !within(zone.yPct + zone.hPct)
    ) {
      issues.push(`Hero zone "${zone.slug}" extends outside the 0-100% image box`);
    }
  }

  return issues;
}

/** Throws if the data has any cross-reference problems. */
export function assertDataIntegrity(): void {
  const issues = validateData();
  if (issues.length > 0) {
    throw new Error(`Data integrity check failed:\n- ${issues.join("\n- ")}`);
  }
}
