import Link from "next/link";
import { getPopularActors } from "./tmdb";

/** Shortcuts for people who don't have an actor in mind. */
export async function PopularActors() {
  let actors;
  try {
    actors = (await getPopularActors()).slice(0, 8);
  } catch (error) {
    // The search box still works without them.
    console.error("Movie Search couldn't load popular actors.", error);
    return null;
  }
  if (actors.length === 0) return null;

  return (
    <section aria-labelledby="popular">
      <h2 id="popular" className="mb-3 font-heading text-xl/[1.3] font-semibold">
        Popular right now
      </h2>
      <ul className="flex flex-wrap gap-3">
        {actors.map((actor) => (
          <li key={actor.id}>
            <Link
              href={`/tools/movie-search?actor=${actor.id}`}
              className="flex min-h-12 items-center rounded-lg border border-control bg-surface px-4 font-semibold text-primary hover:border-primary hover:bg-leaf"
            >
              {actor.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
