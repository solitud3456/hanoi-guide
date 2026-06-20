import type { FoodCategory } from "./types";
import { foods } from "./foods";

/**
 * Food categories.
 *
 * slug / name / description are authored. `items` (the ordered food slugs in
 * each category) is derived from foods.ts via each food's categorySlug, so
 * membership lives in one place. To recategorize a dish, edit its categorySlug.
 */

const definitions: Omit<FoodCategory, "items">[] = [
  {
    slug: "essential-hanoi-foods",
    name: "Essential Hanoi Foods",
    description: "The dishes you should not leave Hà Nội without trying.",
    intro:
      "Start here. These four dishes are the city's culinary passport: the clear-broth phở of the north, the smoky bún chả that fed a president, the tableside theater of chả cá, and the jewel-box refinement of bún thang. Eat them and you have met Hà Nội.",
  },
  {
    slug: "traditional-northern-noodles",
    name: "Traditional Northern Noodles",
    description: "Northern noodle bowls, from crab and snail to eel and fish.",
    intro:
      "Before phở conquered the world, the north was already a noodle civilization. Crab and snail, eel and duck, fish and pork, each simmered into its own bowl. These are the soups locals actually queue for, tangy and clear and deeply regional.",
  },
  {
    slug: "rice-rolls-cakes",
    name: "Rice Rolls & Cakes",
    description: "Steamed rolls, savory cakes, and fried parcels eaten by hand.",
    intro:
      "Rice, ground and steamed and fried into a hundred shapes. Gossamer rolls steamed over cloth, pyramids wrapped in banana leaf, golden fritters pulled from the oil by West Lake. This is the delicate, handmade side of Hanoian cooking.",
  },
  {
    slug: "sticky-rice-breakfast-foods",
    name: "Sticky Rice & Breakfast Foods",
    description: "Sticky rice, congee, and rolls that start the Hà Nội day.",
    intro:
      "The Hanoian morning runs on sticky rice and porridge, handed over warm in a leaf or a paper cone before the day begins. Filling, cheap, and comforting, these are the foods that fuel the city at dawn.",
  },
  {
    slug: "traditional-hanoi-rice-dishes",
    name: "Traditional Hanoi Rice Dishes",
    description: "Home-style rice plates, braised fish, and family cooking.",
    intro:
      "The family table, not the street stall. Caramelized fish in a clay pot, pork braised until it melts, a clear soup and a plate of greens around a bowl of steamed rice. This is how Hà Nội eats at home: balanced, frugal, and quietly perfect.",
  },
  {
    slug: "street-snacks",
    name: "Street Snacks",
    description: "Fried, rolled, and skewered bites from the sidewalk.",
    intro:
      "The food of the in-between hours, eaten standing, on a stool, or walking. Crispy spring rolls, tangy papaya salad, a French-legacy baguette, fermented pork hissing in the fryer. Small bites with big personalities.",
  },
  {
    slug: "drinks",
    name: "Drinks",
    description: "Egg coffee, iced milk coffee, and fresh draft beer.",
    intro:
      "Hà Nội drinks with intent. Coffee so strong it needs egg yolk or condensed milk to tame it, and the world's cheapest fresh beer poured from a steel keg and drunk before the day is out. Sit, sip, and watch the city flow by.",
  },
];

export const foodCategories: FoodCategory[] = definitions.map((category) => ({
  ...category,
  items: foods
    .filter((food) => food.categorySlug === category.slug)
    .map((food) => food.slug),
}));
