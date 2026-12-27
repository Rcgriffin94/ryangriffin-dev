import type { Movie } from "./tmdb";

/** The choices in the "Sort by" dropdown. The first one is the default. */
export const sorts = {
  newest: "Newest first",
  oldest: "Oldest first",
  highest: "Highest rated",
  lowest: "Lowest rated",
};

export type Sort = keyof typeof sorts;

/** Reads the sort from the address. Anything odd becomes the default. */
export function parseSort(value: string | string[] | undefined): Sort {
  return typeof value === "string" && Object.hasOwn(sorts, value)
    ? (value as Sort)
    : "newest";
}

/** The address of an actor's results. */
export function resultsUrl(actorId: number, sort: Sort) {
  const url = `/tools/movie-search?actor=${actorId}`;
  return sort === "newest" ? url : `${url}&sort=${sort}`;
}

/** Below this, a rating is too unreliable to rank with the others. */
export const FEW_VOTES = 20;

export function sortMovies(movies: Movie[], sort: Sort) {
  const byDate = sort === "newest" || sort === "oldest";
  const direction = sort === "newest" || sort === "highest" ? -1 : 1;

  /** Lower groups always come first, whichever way the list is sorted. */
  const group = (movie: Movie) => {
    if (byDate) return movie.releaseDate ? 0 : 1;
    if (movie.rating === null) return 2;
    return movie.votes < FEW_VOTES ? 1 : 0;
  };
  const compare = (a: Movie, b: Movie) =>
    byDate
      ? (a.releaseDate ?? "").localeCompare(b.releaseDate ?? "")
      : (a.rating ?? 0) - (b.rating ?? 0);

  return movies.toSorted(
    (a, b) =>
      group(a) - group(b) ||
      direction * compare(a, b) ||
      b.votes - a.votes ||
      a.title.localeCompare(b.title),
  );
}
