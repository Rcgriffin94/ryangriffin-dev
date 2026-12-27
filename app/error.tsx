"use client";

import { useEffect } from "react";
import { Button } from "@/components/button";
import { PageShell } from "@/components/page-shell";

/** Shown when a page breaks. The rest of the site keeps working. */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <h1 className="mt-2 mb-3 font-heading text-4xl/[1.15] font-semibold text-balance">
        Something went wrong here.
      </h1>
      <p className="mb-6">
        Try again. If it keeps happening, please let Ryan know.
      </p>
      <Button onClick={retry} className="self-start">
        Try again
      </Button>
    </PageShell>
  );
}
