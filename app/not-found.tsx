import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <h1 className="mt-2 mb-3 font-heading text-4xl/[1.15] font-semibold text-balance">
        This page isn’t on the map.
      </h1>
      <p>Check the address, or go back to all the tools.</p>
    </PageShell>
  );
}
