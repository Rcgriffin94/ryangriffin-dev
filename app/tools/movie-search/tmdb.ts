import "server-only";
import { cacheLife } from "next/cache";
import { minVotes, type Period, type PeriodSort } from "./period";

export type Movie = {
  id: number;
  title: string;
  /** Like "1994-06-23". Null when TMDB has no date. */
  releaseDate: string | null;
  posterPath: string | null;
  role: string;
  /** Out of 10. Null when nobody has rated it. */
  rating: number | null;
  votes: number;
};

export type Suggestion = {
  id: number;
  name: string;
  photoPath: string | null;
  /** A few titles, to tell apart people with the same name. */
  knownFor: string;
};

type Credit = {
  id: number;
  title: string;
  release_date?: string;
  poster_path: string | null;
  character?: string;
  vote_average?: number;
  vote_count?: number;
  adult: boolean;
};

type Person = {
  id: number;
  name: string;
  adult: boolean;
  profile_path: string | null;
  known_for_department: string | null;
  known_for: { title?: string; name?: string; vote_count?: number }[];
};

/** Reads an id from the address. Anything odd becomes 0, which is nobody's id. */
export function parseId(value: string | string[] | undefined) {
  return /^\d{1,9}$/.test(String(value)) ? Number(value) : 0;
}

/** Asks TMDB for something. Returns null when TMDB says it doesn't exist. */
async function tmdb<T>(path: string): Promise<T | null> {
  const response = await fetch(`https://api.themoviedb.org/3${path}`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}` },
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`TMDB answered ${response.status}.`);
  return response.json();
}

const isActor = (person: Person) => person.known_for_department === "Acting";

/** People whose name matches, actors first. */
export async function findActors(name: string): Promise<Suggestion[]> {
  const found = await tmdb<{ results: Person[] }>(
    `/search/person?include_adult=false&query=${encodeURIComponent(name)}`,
  );
  return (found?.results ?? [])
    .filter((person) => !person.adult)
    .sort((a, b) => Number(isActor(b)) - Number(isActor(a)))
    .slice(0, 6)
    .map((person) => ({
      id: person.id,
      name: person.name,
      photoPath: person.profile_path,
      knownFor: person.known_for
        .map((work) => work.title ?? work.name)
        .filter(Boolean)
        .slice(0, 2)
        .join(", "),
    }));
}

/** Well-known actors who are popular on TMDB right now, most popular first. */
export async function getPopularActors() {
  "use cache: remote";
  cacheLife("days");

  const pages = await Promise.all(
    Array.from({ length: 25 }, (_, index) =>
      tmdb<{ results: Person[] }>(`/person/popular?page=${index + 1}`),
    ),
  );
  const actors = new Map<number, { id: number; name: string }>();
  for (const person of pages.flatMap((page) => page?.results ?? [])) {
    const wellKnown = person.known_for.some(
      (work) => (work.vote_count ?? 0) >= 10_000,
    );
    if (isActor(person) && !person.adult && wellKnown) {
      actors.set(person.id, { id: person.id, name: person.name });
    }
  }
  return [...actors.values()];
}

function toMovie(credit: Credit, role: string): Movie {
  return {
    id: credit.id,
    title: credit.title,
    releaseDate: credit.release_date || null,
    posterPath: credit.poster_path,
    role,
    rating: credit.vote_count ? (credit.vote_average ?? null) : null,
    votes: credit.vote_count ?? 0,
  };
}

/** Matches "Self", "Himself - Host", "Self (archive footage)" and so on. */
const AS_THEMSELVES = /^(as )?(self|himself|herself|themself|themselves)\b/i;

/**
 * An actor and every movie they play a role in. Leaves out documentaries and
 * shows they appear in as themselves. Null when there is no such person.
 * Remembered for a day.
 */
export async function getActor(
  id: number,
): Promise<{ name: string; movies: Movie[] } | null> {
  "use cache: remote";
  cacheLife("days");

  const person = await tmdb<{
    name: string;
    adult: boolean;
    movie_credits: { cast: Credit[] };
  }>(`/person/${id}?append_to_response=movie_credits`);
  if (!person || person.adult) return null;

  // An actor with two roles in a movie is listed twice, so join them.
  const movies = new Map<number, Movie>();
  for (const credit of person.movie_credits.cast) {
    const role = credit.character?.trim() ?? "";
    if (credit.adult || AS_THEMSELVES.test(role)) continue;
    const known = movies.get(credit.id);
    if (known) {
      known.role = [known.role, role].filter(Boolean).join(" / ");
      continue;
    }
    movies.set(credit.id, toMovie(credit, role));
  }

  return { name: person.name, movies: [...movies.values()] };
}

function periodOrder(period: Period, sort: PeriodSort) {
  if (sort === "popular") {
    // TMDB's popularity order shifts between pages, which repeats some movies
    // and skips others. Votes hold still, but future movies don't have any.
    return period.start > new Date().getUTCFullYear()
      ? "sort_by=popularity.desc"
      : "sort_by=vote_count.desc";
  }
  const direction = sort === "highest" ? "desc" : "asc";
  return `sort_by=vote_average.${direction}&vote_count.gte=${minVotes(period)}`;
}

/** One page of movies first released in a year or decade. Remembered for a day. */
export async function getMoviesFrom(
  period: Period,
  sort: PeriodSort,
  page: number,
): Promise<{ movies: Movie[]; total: number; totalPages: number }> {
  "use cache: remote";
  cacheLife("days");

  const { kind, start } = period;
  const end = kind === "decade" ? start + 9 : start;
  const found = await tmdb<{
    results: Credit[];
    total_results: number;
    total_pages: number;
  }>(
    `/discover/movie?include_adult=false&primary_release_date.gte=${start}-01-01&primary_release_date.lte=${end}-12-31&${periodOrder(period, sort)}&page=${page}`,
  );
  return {
    movies: (found?.results ?? [])
      .filter((movie) => !movie.adult)
      .map((movie) => toMovie(movie, "")),
    total: found?.total_results ?? 0,
    totalPages: found?.total_pages ?? 0,
  };
}

type Provider = { provider_id: number; provider_name: string; logo_path: string };

export type Service = { id: number; name: string; logoPath: string };

/** Joins lists of services, leaving out repeats. */
function toServices(...lists: (Provider[] | undefined)[]): Service[] {
  const services = lists
    .flatMap((list) => list ?? [])
    .map((p) => ({ id: p.provider_id, name: p.provider_name, logoPath: p.logo_path }));
  return [...new Map(services.map((s) => [s.id, s])).values()];
}

export type MovieDetails = {
  title: string;
  tagline: string;
  overview: string;
  posterPath: string | null;
  /** Like "1994-06-23". */
  releaseDate: string | null;
  minutes: number;
  /** The US age rating, such as "PG-13". */
  ageRating: string | null;
  genres: string[];
  rating: number | null;
  votes: number;
  directors: string[];
  trailerUrl: string | null;
  /** Ways to watch in the US. */
  watch: {
    stream: Service[];
    free: Service[];
    rentOrBuy: Service[];
    /** TMDB's page with prices and links to each service. */
    url: string | null;
  };
  cast: { id: number; name: string; role: string; photoPath: string | null }[];
};

/** Everything the movie page shows. Null when there is no such movie. */
export async function getMovie(id: number): Promise<MovieDetails | null> {
  "use cache: remote";
  cacheLife("days");

  const movie = await tmdb<{
    title: string;
    adult: boolean;
    tagline: string | null;
    overview: string | null;
    poster_path: string | null;
    release_date?: string;
    runtime: number | null;
    genres: { name: string }[];
    vote_average?: number;
    vote_count?: number;
    credits: {
      cast: {
        id: number;
        name: string;
        character?: string;
        profile_path: string | null;
      }[];
      crew: { name: string; job: string }[];
    };
    videos: {
      results: { site: string; type: string; key: string; official: boolean }[];
    };
    release_dates: {
      results: {
        iso_3166_1: string;
        release_dates: { certification: string }[];
      }[];
    };
    "watch/providers": {
      results: {
        US?: {
          link: string;
          flatrate?: Provider[];
          free?: Provider[];
          ads?: Provider[];
          rent?: Provider[];
          buy?: Provider[];
        };
      };
    };
  }>(
    `/movie/${id}?append_to_response=credits,videos,release_dates,watch/providers`,
  );
  if (!movie || movie.adult) return null;

  const trailers = movie.videos.results.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );
  const trailer = trailers.find((video) => video.official) ?? trailers[0];
  const ageRating = movie.release_dates.results
    .find((country) => country.iso_3166_1 === "US")
    ?.release_dates.find((release) => release.certification)?.certification;

  const us = movie["watch/providers"].results.US;

  return {
    title: movie.title,
    tagline: movie.tagline ?? "",
    overview: movie.overview ?? "",
    posterPath: movie.poster_path,
    releaseDate: movie.release_date || null,
    minutes: movie.runtime ?? 0,
    ageRating: ageRating ?? null,
    genres: movie.genres.map((genre) => genre.name),
    rating: movie.vote_count ? (movie.vote_average ?? null) : null,
    votes: movie.vote_count ?? 0,
    directors: movie.credits.crew
      .filter((person) => person.job === "Director")
      .map((person) => person.name),
    trailerUrl: trailer
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}`
      : null,
    watch: {
      stream: toServices(us?.flatrate),
      free: toServices(us?.free, us?.ads),
      rentOrBuy: toServices(us?.rent, us?.buy),
      url: us?.link ?? null,
    },
    // Someone with two separate cast entries is only shown once.
    cast: [...new Map(movie.credits.cast.map((p) => [p.id, p])).values()]
      .slice(0, 12)
      .map((person) => ({
        id: person.id,
        name: person.name,
        role: person.character?.trim() ?? "",
        photoPath: person.profile_path,
      })),
  };
}
