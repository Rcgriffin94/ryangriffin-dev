import Image from "next/image";
import tmdbLogo from "./tmdb-logo.svg";

/** TMDB requires its logo, unaltered, and this notice. */
export function TmdbCredit() {
  return (
    <div className="mt-12 flex max-w-prose items-center gap-4 text-base text-muted">
      <Image src={tmdbLogo} alt="TMDB" className="h-12 w-auto flex-none" />
      <p>
        Movie details and posters come from{" "}
        <a
          href="https://www.themoviedb.org"
          className="text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          TMDB
        </a>
        . This product uses the TMDB API but is not endorsed or certified by
        TMDB.
      </p>
    </div>
  );
}
