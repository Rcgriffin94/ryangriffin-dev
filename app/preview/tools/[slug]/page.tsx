import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPage } from "@/components/tool-page";
import { exampleTools } from "../../example-tools";

// Only used on your computer, so page speed doesn't matter here.
export const instant = false;

type Props = PageProps<"/preview/tools/[slug]">;

export function generateStaticParams() {
  return exampleTools.map(({ slug }) => ({ slug }));
}

async function findTool({ params }: Props) {
  if (process.env.NODE_ENV === "production") notFound();
  const { slug } = await params;
  const tool = exampleTools.find((t) => t.slug === slug);
  if (!tool) notFound();
  return tool;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await findTool(props)).name };
}

/** A blank tool page. Only works on your computer. */
export default async function PreviewToolPage(props: Props) {
  return (
    <ToolPage tool={await findTool(props)}>
      <div className="flex min-h-80 flex-1 items-center justify-center rounded-xl border border-dashed border-control p-6 text-center text-muted">
        The tool goes here.
      </div>
    </ToolPage>
  );
}
