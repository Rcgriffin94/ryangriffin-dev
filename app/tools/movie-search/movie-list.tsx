import { Message } from "@/components/message";
import { MovieGrid } from "./movie-grid";
import { MoviesFailed } from "./movies-failed";
import { FEW_VOTES, resultsUrl, sortMovies, sorts, type Sort } from "./sort";
import { SortField } from "./sort-field";
import { getActor } from "./tmdb";

export async function MovieList({
  actorId,
  sort,
}: {
  actorId: number;
  sort: Sort;
}) {
  let actor;
  try {
    actor = await getActor(actorId);
  } catch (error) {
    console.error("Movie Search couldn't reach TMDB.", error);
    return <MoviesFailed />;
  }
  if (!actor) {
    return (
      <Message kind="error" title="We couldn’t find that actor">
        Search for their name above.
      </Message>
    );
  }

  const { name } = actor;
  const movies = sortMovies(actor.movies, sort);
  const byRating = sort === "highest" || sort === "lowest";
  const someFewVotes = movies.some((movie) => movie.votes < FEW_VOTES);
  const count = movies.length === 1 ? "1 movie" : `${movies.length} movies`;

  return (
    <section aria-labelledby="results">
      <h2 id="results" className="font-heading text-3xl/tight font-semibold">
        {name}
      </h2>
      <p role="status" className="mt-1 text-muted">
        {movies.length > 0
          ? `${count}, ${sorts[sort].toLowerCase()}`
          : "TMDB doesn’t list any movie roles for them."}
      </p>
      {movies.length > 1 && (
        <div className="mt-4 max-w-60">
          <SortField
            sort={sort}
            choices={Object.entries(sorts).map(([value, label]) => ({
              value,
              label,
              url: resultsUrl(actorId, value as Sort),
            }))}
          />
        </div>
      )}
      {byRating && someFewVotes && (
        <p className="mt-3 text-base text-muted">
          Movies with fewer than {FEW_VOTES} votes are at the end.
        </p>
      )}
      <MovieGrid movies={movies} from={`actor=${actorId}&sort=${sort}`} />
    </section>
  );
}
