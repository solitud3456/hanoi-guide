import type { HeroZone } from "./types";

/**
 * Hero street-map zones.
 *
 * Each zone is a clickable region drawn over the hero image as a percentage of
 * the image box (x/y are the top-left corner, w/h the size). Percentages mean
 * the zones scale with the image at any width and survive swapping the
 * placeholder for a real photo later, as long as the composition is similar.
 *
 * slug must match a TravelCategory.slug; the label is shown on the zone, the
 * description is pulled from the category at render time.
 */

export const heroZones: HeroZone[] = [
  { slug: "historic-sites", label: "Historic Sites", xPct: 5, yPct: 29, wPct: 22, hPct: 34 },
  { slug: "old-quarter-culture", label: "Old Quarter Culture", xPct: 39, yPct: 42, wPct: 24, hPct: 34 },
  { slug: "lakes-parks", label: "Lakes & Parks", xPct: 71, yPct: 19, wPct: 24, hPct: 28 },
  { slug: "museums", label: "Museums", xPct: 6, yPct: 67, wPct: 27, hPct: 25 },
  { slug: "unique-local-experiences", label: "Unique Local Experiences", xPct: 69, yPct: 58, wPct: 26, hPct: 33 },
];
