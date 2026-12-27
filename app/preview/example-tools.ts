import type { Tool } from "@/lib/tools";

/** Made-up tools from the design, used only by the local preview. */
export const exampleTools: Tool[] = [
  { slug: "tip-splitter", name: "Tip splitter", description: "Example: split a bill and tip.", icon: "M6 3h12v18l-3-2-3 2-3-2-3 2V3z M9 8h6 M9 12h6" },
  { slug: "photo-drop", name: "Photo drop", description: "Example: share family photos.", locked: true, icon: "M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 4 M15.5 9.5h.01" },
  { slug: "packing-list", name: "Packing list", description: "Example: tick off what to bring.", icon: "M5 8h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3 M8 8v12 M16 8v12" },
  { slug: "recipe-scaler", name: "Recipe scaler", description: "Example: resize any recipe.", icon: "M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-7z M3 10h18 M9 6V4 M12 6V3 M15 6V4" },
  { slug: "gift-list", name: "Gift list", description: "Example: plan who gets what.", locked: true, icon: "M4 8h16v4H4z M6 12v8h12v-8 M12 8v12 M12 8c-4 0-5-5-2-5 1.5 0 2 2.5 2 5z M12 8c4 0 5-5 2-5-1.5 0-2 2.5-2 5z" },
  { slug: "countdown", name: "Countdown", description: "Example: days until a big day.", icon: "M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5 M9 15h6" },
  { slug: "name-picker", name: "Name picker", description: "Example: draw a name fairly.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M5 20c0-4 3-6 7-6s7 2 7 6" },
  { slug: "unit-converter", name: "Unit converter", description: "Example: cups, miles, degrees.", icon: "M4 8h15 M15 4l4 4-4 4 M20 16H5 M9 12l-4 4 4 4" },
  { slug: "meal-planner", name: "Meal planner", description: "Example: plan dinners together.", locked: true, icon: "M7 3v18 M4 3v5a3 3 0 0 0 6 0V3 M17 21v-7 M17 3c-2 2-3 5-3 8v3h3V3z" },
  { slug: "paint-helper", name: "Paint helper", description: "Example: how much paint to buy.", icon: "M4 4h13v5H4z M17 6.5h3V12h-8v3 M10.5 15h3v6h-3z" },
  { slug: "chore-wheel", name: "Chore wheel", description: "Example: see whose turn it is.", icon: "M20 12a8 8 0 1 1-2.5-5.8 M20 3v5h-5" },
  { slug: "plant-reminder", name: "Plant reminder", description: "Example: when to water what.", comingSoon: true, icon: "M12 21v-9 M12 14c-5 0-7-3-7-7 5 0 7 3 7 7z M12 11c0-4 2-6 7-6 0 4-2 6-7 6z" },
];
