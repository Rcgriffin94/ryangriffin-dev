import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

/** The slim green header on every page except the homepage. */
export function SiteHeader() {
  return (
    <header className="on-green gutter flex items-center justify-between bg-panel py-2 text-on-panel">
      <Link
        href="/"
        className="flex min-h-12 items-center gap-3 font-heading text-xl font-semibold"
      >
        <span
          aria-hidden="true"
          className="h-6 w-2.5 flex-none rounded-[1.5px] bg-blaze"
        />
        {site.name}
      </Link>
      <ThemeToggle compact className="-mr-2" />
    </header>
  );
}
