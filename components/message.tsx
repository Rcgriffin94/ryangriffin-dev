import type { ReactNode } from "react";
import { Icon, icons } from "@/components/icon";
import { Spinner } from "@/components/spinner";

const kinds = {
  loading: { box: "bg-bark-soft", accent: "text-bark" },
  success: { box: "bg-leaf", accent: "text-primary" },
  error: { box: "bg-error-soft", accent: "text-error" },
};

/** A boxed message that tells people what is happening. */
export function Message({
  kind,
  title,
  children,
}: {
  kind: keyof typeof kinds;
  title: string;
  children?: ReactNode;
}) {
  const { box, accent } = kinds[kind];
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-xl p-4 ${box}`}
    >
      {kind === "loading" ? (
        <Spinner size={24} className={`mt-0.5 ${accent}`} />
      ) : (
        <Icon
          path={kind === "success" ? icons.done : icons.problem}
          size={24}
          className={`mt-0.5 flex-none ${accent}`}
        />
      )}
      <div className="min-w-0">
        <p className={`font-bold ${accent}`}>{title}</p>
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
