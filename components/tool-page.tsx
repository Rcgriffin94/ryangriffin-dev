import { Suspense, type ReactNode } from "react";
import { Message } from "@/components/message";
import { PageShell } from "@/components/page-shell";
import { PasscodeForm } from "@/components/passcode-form";
import { isUnlocked } from "@/lib/passcode";
import type { Tool } from "@/lib/tools";

type ToolPageProps = { tool: Tool; children: ReactNode };

/**
 * The frame every tool sits in. Put the tool itself inside. If the tool is
 * locked, nothing inside is sent until the visitor enters the passcode.
 */
export function ToolPage({ tool, children }: ToolPageProps) {
  const content = (
    <>
      <h1 className="mt-2 mb-6 font-heading text-4xl/[1.15] font-semibold text-balance">
        {tool.name}
      </h1>
      {children}
    </>
  );

  return (
    <PageShell>
      {tool.locked ? (
        <Suspense
          fallback={
            <div className="mx-auto mt-12 w-full max-w-110">
              <Message kind="loading" title="One moment">
                Opening {tool.name}.
              </Message>
            </div>
          }
        >
          <Locked tool={tool}>{content}</Locked>
        </Suspense>
      ) : (
        content
      )}
    </PageShell>
  );
}

async function Locked({ tool, children }: ToolPageProps) {
  return (await isUnlocked()) ? (
    children
  ) : (
    <PasscodeForm toolName={tool.name} />
  );
}
