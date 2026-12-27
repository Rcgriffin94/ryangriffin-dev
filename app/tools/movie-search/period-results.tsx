import { Suspense } from "react";
import { Message } from "@/components/message";
import {
  parsePages,
  parsePeriodSort,
  periodName,
  type Period,
} from "./period";
import { PeriodList } from "./period-list";

/** A year's or decade's movies, with a message while they load. */
export function PeriodResults({
  period,
  sort,
  pages,
}: {
  period: Period;
  /** Straight from the address. */
  sort: string | string[] | undefined;
  pages: string | string[] | undefined;
}) {
  return (
    <Suspense
      key={periodName(period)}
      fallback={
        <div className="max-w-110">
          <Message kind="loading" title="Finding movies">
            This should only take a moment.
          </Message>
        </div>
      }
    >
      <PeriodList
        period={period}
        sort={parsePeriodSort(sort)}
        pages={parsePages(pages)}
      />
    </Suspense>
  );
}
