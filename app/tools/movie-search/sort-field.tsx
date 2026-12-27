"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { SelectField } from "@/components/field";

export type SortChoice = { value: string; label: string; url: string };

/** The "Sort by" dropdown. Each choice has its own address. */
export function SortField({
  sort,
  choices,
}: {
  sort: string;
  choices: SortChoice[];
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  // Shows the new choice right away, while the list catches up.
  const [shown, setShown] = useOptimistic(sort);

  return (
    <SelectField
      label="Sort by"
      value={shown}
      onChange={(event) => {
        const next = choices.find(({ value }) => value === event.target.value);
        if (!next) return;
        startTransition(() => {
          setShown(next.value);
          router.replace(next.url, { scroll: false });
        });
      }}
    >
      {choices.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </SelectField>
  );
}
