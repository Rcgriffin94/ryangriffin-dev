"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { SelectField } from "@/components/field";
import { parseSort, resultsUrl, sorts, type Sort } from "./sort";

export function SortField({ actorId, sort }: { actorId: number; sort: Sort }) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  // Shows the new choice right away, while the list catches up.
  const [shown, setShown] = useOptimistic(sort);

  return (
    <SelectField
      label="Sort by"
      value={shown}
      onChange={(event) => {
        const next = parseSort(event.target.value);
        startTransition(() => {
          setShown(next);
          router.replace(resultsUrl(actorId, next), { scroll: false });
        });
      }}
    >
      {Object.entries(sorts).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </SelectField>
  );
}
