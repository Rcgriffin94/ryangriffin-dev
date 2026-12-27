import { Message } from "@/components/message";
import { MovieGrid } from "./movie-grid";
import { MoviesFailed } from "./movies-failed";
import {
  MAX_PAGES,
  minVotes,
  periodName,
  periodQuery,
  periodSorts,
  periodUrl,
  type Period,
  type PeriodSort,
} from "./period";
import { ShowMore } from "./show-more";
import { SortField } from "./sort-field";
import { getMoviesFrom } from "./tmdb";

/** TMDB stops counting just past this. */
const MOST_COUNTED = 20_000;

export async function PeriodList({
  period,
  sort,
  pages,
}: {
  period: Period;
  sort: PeriodSort;
  pages: number;
}) {
  let found;
  try {
    found = await Promise.all(
      Array.from({ length: pages }, (_, index) =>
        getMoviesFrom(period, sort, index + 1),
      ),
    );
  } catch (error) {
    console.error("Movie Search couldn't reach TMDB.", error);
    return <MoviesFailed />;
  }

  // The order can shift between pages, which would list a movie twice.
  const movies = [
    ...new Map(
      found.flatMap((page) => page.movies).map((movie) => [movie.id, movie]),
    ).values(),
  ];
  const { total, totalPages } = found[0];
  const byRating = sort !== "popular";

  return (
    <section aria-labelledby="results">
      <h2 id="results" className="font-heading text-3xl/tight font-semibold">
        Movies from {periodName(period)}
      </h2>
      {total > 0 && (
        <p role="status" className="mt-1 text-muted">
          Showing {movies.length.toLocaleString("en-US")} of{" "}
          {Math.min(total, MOST_COUNTED).toLocaleString("en-US")}
          {total > MOST_COUNTED && "+"}, {periodSorts[sort].toLowerCase()}
        </p>
      )}
      {(total > 1 || byRating) && (
        <div className="mt-4 max-w-60">
          <SortField
            sort={sort}
            choices={Object.entries(periodSorts).map(([value, label]) => ({
              value,
              label,
              url: periodUrl(period, value as PeriodSort),
            }))}
          />
        </div>
      )}
      {byRating && (
        <p className="mt-3 text-base text-muted">
          Only includes movies with at least {minVotes(period)} votes.
        </p>
      )}
      {total === 0 ? (
        <div className="mt-6 max-w-110">
          <Message kind="error" title="No movies found">
            {byRating
              ? "Try sorting by most popular instead."
              : `TMDB doesn’t list any movies from ${periodName(period)}.`}
          </Message>
        </div>
      ) : (
        <MovieGrid movies={movies} from={periodQuery(period, sort, pages)} />
      )}
      {pages < Math.min(totalPages, MAX_PAGES) && (
        <div className="mt-10">
          <ShowMore url={periodUrl(period, sort, pages + 1)} />
        </div>
      )}
      {pages === MAX_PAGES && totalPages > MAX_PAGES && (
        <p className="mt-10 text-muted">
          That’s as far as this list goes. Try another way to sort it.
        </p>
      )}
    </section>
  );
}
