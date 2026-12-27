import { io } from "next/cache";
import { Suspense } from "react";
import { Message } from "@/components/message";
import { decadesUntil, parseDecade, parseYear, yearsUntil } from "./period";
import type { Period } from "./period";
import { PeriodField } from "./period-field";
import { PeriodResults } from "./period-results";

type Props = {
  kind: Period["kind"];
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** The dropdown of years or decades, and the movies from the chosen one. */
export function PeriodSearch({ kind, searchParams }: Props) {
  return (
    <Suspense fallback={<PeriodField kind={kind} current={null} starts={[]} />}>
      <Search kind={kind} searchParams={searchParams} />
    </Suspense>
  );
}

async function Search({ kind, searchParams }: Props) {
  const { [kind]: given, sort, pages } = await searchParams;
  await io(); // Reads the date on each visit, not once when the site is built.
  const thisYear = new Date().getFullYear();
  // Next year is there for looking up what's coming out.
  const starts =
    kind === "year" ? yearsUntil(thisYear + 1) : decadesUntil(thisYear);
  const parsed = kind === "year" ? parseYear(given) : parseDecade(given);
  const period = parsed && starts.includes(parsed.start) ? parsed : null;

  return (
    <>
      <PeriodField kind={kind} current={period?.start ?? null} starts={starts} />
      <div className="mt-10">
        {period ? (
          <PeriodResults period={period} sort={sort} pages={pages} />
        ) : (
          given !== undefined && (
            <div className="max-w-110">
              <Message kind="error" title={`That isn’t a ${kind} we can search`}>
                Choose one from the list above.
              </Message>
            </div>
          )
        )}
      </div>
    </>
  );
}
