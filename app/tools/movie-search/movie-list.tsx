import { io } from "next/cache";
import Link from "next/link";
import { Message } from "@/components/message";
import { Poster } from "./poster";
import { FEW_VOTES, sortMovies, sorts, type Sort } from "./sort";
import { SortField } from "./sort-field";
import { getActor, type Movie } from "./tmdb";
import { TryAgain } from "./try-again";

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
    return (
      <div className="flex max-w-110 flex-col items-start gap-4">
        <Message kind="error" title="The movies didn’t load">
          Wait a moment, then try again.
        </Message>
        <TryAgain />
      </div>
    );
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
  await io(); // Reads the date on each visit, not once when the site is built.
  const today = new Date().toISOString().slice(0, 10);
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
          <SortField actorId={actorId} sort={sort} />
        </div>
      )}
      {byRating && someFewVotes && (
        <p className="mt-3 text-base text-muted">
          Movies with fewer than {FEW_VOTES} votes are at the end.
        </p>
      )}
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
        {movies.map((movie) => (
          <MovieItem
            key={movie.id}
            movie={movie}
            actorId={actorId}
            sort={sort}
            today={today}
          />
        ))}
      </ul>
    </section>
  );
}

function MovieItem({
  movie,
  actorId,
  sort,
  today,
}: {
  movie: Movie;
  actorId: number;
  sort: Sort;
  today: string;
}) {
  const { id, title, releaseDate, posterPath, role, rating } = movie;
  const upcoming = releaseDate !== null && releaseDate > today;

  return (
    <li className="min-w-0">
      <Link
        // The actor and sort let the movie page link back to this list.
        href={`/tools/movie-search/movie/${id}?actor=${actorId}&sort=${sort}`}
        className="group flex flex-col gap-1 rounded-lg text-base/[1.4] wrap-anywhere"
      >
        <span className="mb-1 rounded-lg outline-primary group-hover:outline-3">
          <Poster path={posterPath} />
        </span>
        <h3 className="font-heading text-lg/tight font-semibold group-hover:text-primary group-hover:underline">
          {title}
        </h3>
        <p className="text-muted">
          {releaseDate?.slice(0, 4) ?? "No date yet"}
          {rating !== null && ` · Rated ${rating.toFixed(1)}`}
        </p>
        {upcoming && <p className="font-semibold text-bark">Upcoming</p>}
        {role && <p className="text-muted">as {role}</p>}
      </Link>
    </li>
  );
}
