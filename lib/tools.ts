export type Tool = {
  /** The tool's address: "tip-splitter" lives at /tools/tip-splitter. */
  slug: string;
  name: string;
  /** One short line for the homepage card. */
  description: string;
  /** Path data for a 24 x 24 line icon. */
  icon: string;
  /** Needs the family passcode. */
  locked?: boolean;
  /** Shows on the homepage, but can't be opened yet. */
  comingSoon?: boolean;
};

/** Every tool on the site, in the order the homepage shows them. */
export const tools: Tool[] = [
  {
    slug: "movie-search",
    name: "Movie Search",
    description: "Find movies by actor, year or decade.",
    icon: "M4 5h16v14H4z M8 5v14 M16 5v14 M4 9.5h4 M4 14.5h4 M16 9.5h4 M16 14.5h4",
  },
];

/** Finds a tool for its page. Stops the build if it isn't in the list above. */
export function getTool(slug: string): Tool {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) throw new Error(`"${slug}" is not in the list in lib/tools.ts.`);
  return tool;
}
