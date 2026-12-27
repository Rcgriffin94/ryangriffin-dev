import type { Metadata } from "next";
import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";
import { PeriodSearch } from "../period-search";
import { SearchBy } from "../search-by";
import { TmdbCredit } from "../tmdb-credit";

const tool = getTool("movie-search");

export const metadata: Metadata = { title: `${tool.name} by decade` };

type Props = PageProps<"/tools/movie-search/decade">;

export default function Page({ searchParams }: Props) {
  return (
    <ToolPage tool={tool}>
      <div className="flex-1">
        <SearchBy current="decade" />
        <PeriodSearch kind="decade" searchParams={searchParams} />
      </div>
      <TmdbCredit />
    </ToolPage>
  );
}
