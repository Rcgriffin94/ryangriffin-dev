import { io } from "next/cache";
import Link from "next/link";
import { Poster } from "./poster";
import type { Movie } from "./tmdb";

/** Posters that open each movie's page. */
export async function MovieGrid({
  movies,
  from,
}: {
  movies: Movie[];
  /** The search, like "actor=31&sort=newest", so the movie can link back. */
  from: string;
}) {
  await io(); // Reads the date on each visit, not once when the site is built.
  const today = new Date().toISOString().slice(0, 10);

  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
      {movies.map((movie) => (
        <MovieItem key={movie.id} movie={movie} from={from} today={today} />
      ))}
    </ul>
  );
}

function MovieItem({
  movie,
  from,
  today,
}: {
  movie: Movie;
  from: string;
  today: string;
}) {
  const { id, title, releaseDate, posterPath, role, rating } = movie;
  const upcoming = releaseDate !== null && releaseDate > today;

  return (
    <li className="min-w-0">
      <Link
        href={`/tools/movie-search/movie/${id}?${from}`}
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
