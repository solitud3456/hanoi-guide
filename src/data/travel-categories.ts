import type { TravelCategory } from "./types";
import { places } from "./places";

/**
 * Travel categories.
 *
 * slug / name / description are authored. `items` (the ordered place slugs in
 * each category) is derived from places.ts so a place's membership lives in
 * exactly one spot: its categorySlug. To move a place, edit its categorySlug.
 */

const definitions: Omit<TravelCategory, "items">[] = [
  {
    slug: "historic-sites",
    image: "/images/categories/historic-sites.jpg",
    name: "Historic Sites",
    description: "Temples, citadels, colonial landmarks, and national memory.",
    intro:
      "Older than most nations, Hà Nội keeps its memory in stone and water: a Confucian university founded in 1070, a citadel that ruled for thirteen centuries, a lake that named itself after a returned sword. These are the places where the city's long story was written, and where you can still read it.",
  },
  {
    slug: "old-quarter-culture",
    image: "/images/categories/old-quarter-culture.jpg",
    name: "Old Quarter Culture",
    description:
      "Narrow streets, beer corners, markets, train tracks, and street life.",
    intro:
      "Thirty-six streets, each once a single trade, tangled into a maze north of the lake. Silver here, silk there, votive paper on the next corner. The Old Quarter is Hà Nội at full volume: motorbikes, grills, hawkers, history. Wander without a map and let it close in around you.",
  },
  {
    slug: "lakes-parks",
    image: "/images/categories/lakes-parks.jpg",
    name: "Lakes & Parks",
    description:
      "Water, trees, bridges, sunset roads, and quiet escapes from the traffic.",
    intro:
      "The city breathes through its water. West Lake at dusk, the green hush of Hoàn Kiếm at dawn, a rusting bridge strung across the Red River. These are the places where Hà Nội slows down, where couples linger and old men practice tai chi against the light.",
  },
  {
    slug: "museums",
    image: "/images/categories/museums.jpg",
    name: "Museums",
    description: "History, war, culture, women, memory, and identity.",
    intro:
      "Hà Nội keeps its receipts. Fifty-four ethnic groups, a colonial prison, the wreckage and triumph of a century of war, the quiet heroism of its women. The city's museums do not flinch from the hard parts, and they reward anyone willing to spend an afternoon listening.",
  },
  {
    slug: "unique-local-experiences",
    image: "/images/categories/unique-local-experiences.jpg",
    name: "Unique Local Experiences",
    description:
      "Small rituals, old streets, coffee, puppets, markets, and daily Hà Nội life.",
    intro:
      "The Hà Nội you remember happens on a plastic stool. Egg coffee invented in a milk shortage, puppets dancing on water, a cyclo gliding through the chaos, a train that stops traffic twice a day. These are the rituals that turn a visit into a story you tell for years.",
  },
];

export const travelCategories: TravelCategory[] = definitions.map((category) => ({
  ...category,
  items: places
    .filter((place) => place.categorySlug === category.slug)
    .map((place) => place.slug),
}));
