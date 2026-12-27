import Link from "next/link";
import { Icon, icons } from "@/components/icon";
import type { Tool } from "@/lib/tools";

const base =
  "flex h-full min-h-20 items-center gap-4 rounded-xl border p-4 transition-colors motion-reduce:transition-none";

export function ToolCard({ tool, folder }: { tool: Tool; folder: string }) {
  const content = (
    <>
      <span className="flex size-12 flex-none items-center justify-center rounded-lg bg-bark-soft text-bark">
        <Icon path={tool.icon} size={26} strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-x-2">
          <span className="font-heading text-xl/[1.3] font-semibold">
            {tool.name}
            {tool.locked && (
              <Icon
                path={icons.lock}
                label="Needs the passcode"
                className="ml-2 inline align-[-3px] text-bark"
              />
            )}
          </span>
          {tool.comingSoon && (
            <span className="text-base/[1.3] font-semibold text-bark">
              Coming soon
            </span>
          )}
        </span>
        <span className="text-base/[1.4] text-muted">{tool.description}</span>
      </span>
    </>
  );

  if (tool.comingSoon) {
    return (
      <div className={`${base} border-dashed border-control`}>{content}</div>
    );
  }

  return (
    <Link
      href={`${folder}/${tool.slug}`}
      className={`${base} group border-line bg-surface hover:border-primary hover:bg-leaf active:bg-leaf`}
    >
      {content}
      <Icon
        path={icons.forward}
        className="flex-none text-muted transition-transform group-hover:translate-x-[3px] group-hover:text-primary motion-reduce:transition-none"
      />
    </Link>
  );
}
