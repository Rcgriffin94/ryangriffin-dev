import type { Metadata } from "next";
import { Suspense } from "react";
import { Message } from "@/components/message";
import { BackLink } from "@/components/page-shell";
import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";
import {
  parseDecade,
  parsePages,
  parsePeriodSort,
  parseYear,
  periodUrl,
} from "../../period";
import { parseSort, resultsUrl } from "../../sort";
import { getMovie, parseId } from "../../tmdb";
import { TmdbCredit } from "../../tmdb-credit";
import { MovieInfo } from "./movie-info";

type Props = PageProps<"/tools/movie-search/movie/[id]">;

const tool = getTool("movie-search");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  // The page itself explains any problem, so only the tab's title is at stake.
  const movie = await getMovie(parseId(id)).catch(() => null);
  return { title: movie?.title ?? tool.name };
}

export default function MoviePage({ params, searchParams }: Props) {
  return (
    <ToolPage
      tool={tool}
      hideTitle
      back={
        <Suspense
          fallback={<BackLink href="/tools/movie-search">Movie Search</BackLink>}
        >
          <BackToSearch searchParams={searchParams} />
        </Suspense>
      }
    >
      <div className="mt-4 flex-1">
        <Suspense
          fallback={
            <div className="max-w-110">
              <Message kind="loading" title="Opening the movie">
                This should only take a moment.
              </Message>
            </div>
          }
        >
          <MovieInfo params={params} />
        </Suspense>
      </div>
      <TmdbCredit />
    </ToolPage>
  );
}

async function BackToSearch({ searchParams }: Pick<Props, "searchParams">) {
  const { actor, year, decade, sort, pages } = await searchParams;
  const period = parseYear(year) ?? parseDecade(decade);
  if (period) {
    return (
      <BackLink
        href={periodUrl(period, parsePeriodSort(sort), parsePages(pages))}
      >
        Back to results
      </BackLink>
    );
  }
  const actorId = parseId(actor);
  return actorId ? (
    <BackLink href={resultsUrl(actorId, parseSort(sort))}>
      Back to results
    </BackLink>
  ) : (
    <BackLink href="/tools/movie-search">Movie Search</BackLink>
  );
}
