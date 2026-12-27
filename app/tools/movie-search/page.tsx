import type { Metadata } from "next";
import { Suspense } from "react";
import { Message } from "@/components/message";
import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";
import { ActorSearch } from "./actor-search";
import { MovieList } from "./movie-list";
import { PopularActors } from "./popular-actors";
import { RandomActor } from "./random-actor";
import { SearchBy } from "./search-by";
import { parseSort } from "./sort";
import { parseId } from "./tmdb";
import { TmdbCredit } from "./tmdb-credit";

const tool = getTool("movie-search");

export const metadata: Metadata = { title: tool.name };

type Props = PageProps<"/tools/movie-search">;

export default function Page({ searchParams }: Props) {
  return (
    <ToolPage tool={tool}>
      <div className="flex-1">
        <SearchBy current="actor" />
        <ActorSearch />
        <RandomActor />
        <div className="mt-10">
          <Suspense>
            <Results searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
      <TmdbCredit />
    </ToolPage>
  );
}

async function Results({ searchParams }: Pick<Props, "searchParams">) {
  const { actor, sort } = await searchParams;
  if (actor === undefined) return <PopularActors />;

  const actorId = parseId(actor);
  return (
    <Suspense
      key={actorId}
      fallback={
        <div className="max-w-110">
          <Message kind="loading" title="Finding movies">
            This should only take a moment.
          </Message>
        </div>
      }
    >
      <MovieList actorId={actorId} sort={parseSort(sort)} />
    </Suspense>
  );
}
