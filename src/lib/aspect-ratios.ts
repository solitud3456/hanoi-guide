/**
 * Image aspect ratios for the whole guide, defined once.
 *
 * Values are CSS `aspect-ratio` strings, so they drop straight into a
 * style prop: style={{ aspectRatio: aspectRatios.placeCard }}.
 * Keeping them here means every image surface shares one source of truth.
 */

export const aspectRatios = {
  /** Full-bleed landing / section hero */
  hero: "21 / 9",
  /** Category navigation panel */
  categoryPanel: "16 / 9",
  /** Place card thumbnail */
  placeCard: "4 / 3",
  /** Food / dish card */
  foodCard: "1 / 1",
  /** Restaurant card */
  restaurantCard: "3 / 2",
  /** Detail page hero */
  detailHero: "21 / 9",
} as const;

export type AspectRatioKey = keyof typeof aspectRatios;
