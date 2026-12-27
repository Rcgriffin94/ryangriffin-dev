import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { ToolCard } from "@/components/tool-card";
import { site } from "@/lib/site";
import type { Tool } from "@/lib/tools";

export function Homepage({
  tools,
  folder = "/tools",
}: {
  tools: Tool[];
  /** Where the tool pages live. Only the local preview changes this. */
  folder?: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="on-green relative bg-panel px-5 pt-14 pb-8 text-center text-on-panel sm:pt-8 md:p-12">
        <ThemeToggle className="absolute top-1 right-1 sm:top-4 sm:right-4" />
        <div className="flex items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="h-10 w-4 flex-none rounded-xs bg-blaze"
          />
          <h1 className="font-heading text-4xl/[1.1] font-semibold text-balance md:text-5xl/[1.1]">
            {site.name}
          </h1>
        </div>
        {site.intro && (
          <p className="mt-3 text-xl/[1.4] text-pretty">{site.intro}</p>
        )}
      </header>
      <main className="mx-auto w-full max-w-[78rem] flex-1 px-5 py-6 md:p-12">
        {tools.length > 0 ? (
          <ul
            aria-label="Tools"
            className="flex flex-wrap justify-center gap-3 sm:gap-4"
          >
            {tools.map((tool) => (
              <li
                key={tool.slug}
                className="min-w-0 basis-full sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
              >
                <ToolCard tool={tool} folder={folder} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-12 text-center text-muted">
            The first tool is on its way.
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
