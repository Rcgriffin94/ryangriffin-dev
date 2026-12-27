"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/button";

/** Opens the same list with more movies, without moving the page. */
export function ShowMore({ url }: { url: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button
      variant="second"
      loading={pending}
      onClick={() =>
        startTransition(() => router.replace(url, { scroll: false }))
      }
    >
      Show more
    </Button>
  );
}
