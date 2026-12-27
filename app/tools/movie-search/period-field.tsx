"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { SelectField } from "@/components/field";
import { periodUrl, type Period } from "./period";
import { RandomPeriod } from "./random-period";

const words = {
  year: { label: "Year", choose: "Choose a year", ending: "" },
  decade: { label: "Decade", choose: "Choose a decade", ending: "s" },
};

/** Opens a year's or decade's movies as soon as it is chosen. */
export function PeriodField({
  kind,
  current,
  starts,
}: {
  kind: Period["kind"];
  /** The year or decade on the page, like 1990. */
  current: number | null;
  /** The years or decades to choose from. */
  starts: number[];
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  // Shows the new choice right away, while the list catches up.
  const [shown, setShown] = useOptimistic(current);
  const { label, choose, ending } = words[kind];

  return (
    <div className="flex max-w-60 flex-col gap-4">
      <SelectField
        label={label}
        value={shown ?? ""}
        onChange={(event) => {
          const start = Number(event.target.value);
          startTransition(() => {
            setShown(start);
            router.push(periodUrl({ kind, start }, "popular"));
          });
        }}
      >
        <option value="" disabled>
          {choose}
        </option>
        {starts.map((start) => (
          <option key={start} value={start}>
            {`${start}${ending}`}
          </option>
        ))}
      </SelectField>
      <RandomPeriod kind={kind} />
    </div>
  );
}
