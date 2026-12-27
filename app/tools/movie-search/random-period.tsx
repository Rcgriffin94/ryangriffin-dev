"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/button";
import { decadesUntil, periodUrl, yearsUntil, type Period } from "./period";

/** Movies from before this are mostly short clips, so they are never picked. */
const EARLIEST = 1920;

/** Opens a random year or decade, but never the one already on the page. */
export function RandomPeriod({ kind }: { kind: Period["kind"] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function openRandom() {
    const thisYear = new Date().getFullYear();
    const all =
      kind === "year" ? yearsUntil(thisYear) : decadesUntil(thisYear);
    const current = Number(new URLSearchParams(location.search).get(kind));
    const choices = all.filter((s) => s >= EARLIEST && s !== current);
    const start = choices[Math.floor(Math.random() * choices.length)];
    startTransition(() =>
      router.push(periodUrl({ kind, start }, "popular")),
    );
  }

  return (
    <Button
      variant="second"
      loading={pending}
      onClick={openRandom}
      className="self-start"
    >
      Random {kind}
    </Button>
  );
}
