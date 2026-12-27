import Image from "next/image";
import Link from "next/link";
import { Message } from "@/components/message";
import { Poster } from "../../poster";
import { getMovie, parseId, type MovieDetails } from "../../tmdb";
import { TryAgain } from "../../try-again";
import { WhereToWatch } from "./where-to-watch";

function runtime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} hr`, rest && `${rest} min`]
    .filter(Boolean)
    .join(" ");
}

function longDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

export async function MovieInfo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let movie;
  try {
    movie = await getMovie(parseId(id));
  } catch (error) {
    console.error("Movie Search couldn't reach TMDB.", error);
    return (
      <div className="flex max-w-110 flex-col items-start gap-4">
        <Message kind="error" title="The movie didn’t load">
          Wait a moment, then try again.
        </Message>
        <TryAgain />
      </div>
    );
  }
  if (!movie) {
    return (
      <Message kind="error" title="We couldn’t find that movie">
        Go back and choose another one.
      </Message>
    );
  }

  const facts = [
    movie.releaseDate && longDate(movie.releaseDate),
    runtime(movie.minutes),
    movie.ageRating && `Rated ${movie.ageRating}`,
  ].filter(Boolean);
  const directedBy = new Intl.ListFormat("en-US").format(movie.directors);

  return (
    <article>
      <div className="grid gap-6 sm:grid-cols-[240px_minmax(0,1fr)] sm:gap-10">
        <div className="w-40 sm:w-auto">
          <Poster path={movie.posterPath} />
        </div>
        <div className="flex max-w-prose flex-col items-start gap-4">
          <div>
            <h1 className="font-heading text-4xl/[1.15] font-semibold text-balance wrap-anywhere">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="mt-2 text-xl/[1.4] text-muted">{movie.tagline}</p>
            )}
          </div>
          <div>
            {facts.length > 0 && <p>{facts.join(" · ")}</p>}
            {movie.genres.length > 0 && <p>{movie.genres.join(", ")}</p>}
            {directedBy && <p>Directed by {directedBy}</p>}
          </div>
          <p>
            {movie.rating === null ? (
              "No scores yet"
            ) : (
              <>
                <strong className="font-heading text-xl font-semibold">
                  {movie.rating.toFixed(1)}
                </strong>{" "}
                out of 10, from {movie.votes.toLocaleString("en-US")}{" "}
                {movie.votes === 1 ? "vote" : "votes"} on TMDB
              </>
            )}
          </p>
          <p>{movie.overview || "TMDB doesn’t have a description yet."}</p>
          {movie.trailerUrl && (
            <a
              href={movie.trailerUrl}
              className="inline-flex min-h-13 items-center rounded-lg bg-primary px-6 py-2 leading-tight font-semibold text-on-primary hover:bg-primary-hover"
            >
              Watch the trailer on YouTube
            </a>
          )}
        </div>
      </div>
      <WhereToWatch watch={movie.watch} />
      {movie.cast.length > 0 && <Cast cast={movie.cast} />}
    </article>
  );
}

function Cast({ cast }: Pick<MovieDetails, "cast">) {
  return (
    <section aria-labelledby="cast" className="mt-12">
      <h2 id="cast" className="font-heading text-3xl/tight font-semibold">
        Cast
      </h2>
      <p className="mt-1 mb-6 text-muted">
        Choose someone to see all their movies.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cast.map((person) => (
          <li key={person.id} className="min-w-0">
            <Link
              href={`/tools/movie-search?actor=${person.id}`}
              className="flex h-full min-h-20 items-center gap-4 rounded-xl border border-line bg-surface p-3 hover:border-primary hover:bg-leaf"
            >
              <span className="h-18 w-12 flex-none overflow-hidden rounded bg-bark-soft">
                {person.photoPath && (
                  <Image
                    src={`https://image.tmdb.org/t/p/w185${person.photoPath}`}
                    alt=""
                    width={185}
                    height={278}
                    unoptimized
                    className="size-full object-cover"
                  />
                )}
              </span>
              <span className="min-w-0 wrap-anywhere">
                <span className="block font-semibold">{person.name}</span>
                {person.role && (
                  <span className="block text-base text-muted">
                    as {person.role}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
