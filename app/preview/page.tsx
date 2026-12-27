import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Homepage } from "@/components/homepage";
import { exampleTools } from "./example-tools";

export const metadata: Metadata = { title: "Preview" };

/** The homepage filled with example tools. Only works on your computer. */
export default function PreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Homepage tools={exampleTools} folder="/preview/tools" />;
}
