import Link from "next/link";

const searches = {
  actor: { label: "Actor", href: "/tools/movie-search" },
  year: { label: "Year", href: "/tools/movie-search/year" },
  decade: { label: "Decade", href: "/tools/movie-search/decade" },
};

/** Switches between the ways to search. Each one has its own page. */
export function SearchBy({ current }: { current: keyof typeof searches }) {
  return (
    <nav aria-label="Search by" className="mb-6 flex flex-wrap gap-3">
      {Object.entries(searches).map(([key, { label, href }]) => (
        <Link
          key={key}
          href={href}
          aria-current={key === current ? "page" : undefined}
          className="flex min-h-12 items-center rounded-lg border border-control bg-surface px-5 font-semibold text-primary hover:border-primary hover:bg-leaf aria-[current=page]:border-transparent aria-[current=page]:bg-primary aria-[current=page]:text-on-primary"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
