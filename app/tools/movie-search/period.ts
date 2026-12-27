/** A single year, or the ten years from "start". */
export type Period = { kind: "year" | "decade"; start: number };

/** The choices in the "Sort by" dropdown. The first one is the default. */
export const periodSorts = {
  popular: "Most popular",
  highest: "Highest rated",
  lowest: "Lowest rated",
};

export type PeriodSort = keyof typeof periodSorts;

/** Reads the sort from the address. Anything odd becomes the default. */
export function parsePeriodSort(
  value: string | string[] | undefined,
): PeriodSort {
  return typeof value === "string" && Object.hasOwn(periodSorts, value)
    ? (value as PeriodSort)
    : "popular";
}

/** Reads a year from 1800 to 2099. Anything else is null. */
export function parseYear(value: string | string[] | undefined): Period | null {
  return typeof value === "string" && /^(18|19|20)\d\d$/.test(value)
    ? { kind: "year", start: Number(value) }
    : null;
}

/** TMDB lists only a handful of movies from before this. */
const FIRST_YEAR = 1890;

/** Reads a decade, like 1990, from 1890 to 2090. Anything else is null. */
export function parseDecade(
  value: string | string[] | undefined,
): Period | null {
  return typeof value === "string" &&
    /^(18|19|20)\d0$/.test(value) &&
    Number(value) >= FIRST_YEAR
    ? { kind: "decade", start: Number(value) }
    : null;
}

/** Every year up to the latest one, newest first. */
export function yearsUntil(latest: number) {
  return Array.from(
    { length: latest - FIRST_YEAR + 1 },
    (_, index) => latest - index,
  );
}

/** Every decade up to the one this year is in, newest first. */
export function decadesUntil(thisYear: number) {
  const latest = Math.floor(thisYear / 10) * 10;
  return Array.from(
    { length: (latest - FIRST_YEAR) / 10 + 1 },
    (_, index) => latest - index * 10,
  );
}

/** Like "1994" or "the 1990s". */
export function periodName({ kind, start }: Period) {
  return kind === "year" ? String(start) : `the ${start}s`;
}

/** With fewer votes, a movie is left out when sorting by rating. */
export function minVotes({ kind, start }: Period) {
  // A decade has far more movies to choose from, except the earliest ones.
  return kind === "decade" && start >= 1920 ? 300 : 100;
}

/** The most pages one list can grow to. TMDB puts 20 movies on a page. */
export const MAX_PAGES = 25;

/** Reads how many pages to show. Anything odd becomes 1. */
export function parsePages(value: string | string[] | undefined) {
  const pages = /^\d{1,3}$/.test(String(value)) ? Number(value) : 1;
  return Math.min(Math.max(pages, 1), MAX_PAGES);
}

/** The part of the address that describes a list, after the "?". */
export function periodQuery(
  { kind, start }: Period,
  sort: PeriodSort,
  pages = 1,
) {
  const query = new URLSearchParams({ [kind]: String(start) });
  if (sort !== "popular") query.set("sort", sort);
  if (pages > 1) query.set("pages", String(pages));
  return query.toString();
}

/** The address of a year's or decade's results. */
export function periodUrl(period: Period, sort: PeriodSort, pages = 1) {
  return `/tools/movie-search/${period.kind}?${periodQuery(period, sort, pages)}`;
}
