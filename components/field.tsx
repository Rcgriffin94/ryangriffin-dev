import { useId, type ComponentProps, type ReactNode } from "react";
import { Icon, icons } from "@/components/icon";

const control =
  "block min-h-13 w-full rounded-lg bg-surface text-text placeholder:text-muted placeholder:opacity-100 enabled:hover:border-primary disabled:cursor-not-allowed disabled:border-dashed disabled:bg-transparent disabled:text-muted disabled:opacity-100";
const normal = "border border-control px-4 py-2";
// One pixel less padding, so the thicker border doesn't move anything.
const wrong = "border-2 border-error px-[15px] py-[7px]";

type Shared = {
  label: string;
  /** Help shown under the field. */
  hint?: string;
  /** What went wrong and how to fix it. Turns the field red. */
  error?: string;
};

function useField(given: string | undefined, { hint, error }: Shared) {
  const made = useId();
  const id = given ?? made;
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`]
    .filter(Boolean)
    .join(" ");
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  };
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: Shared & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="self-start font-semibold">
        {label}
      </label>
      {children}
      {/* Always on the page, so screen readers notice when an error appears. */}
      <div id={`${id}-error`} role="alert" className="empty:hidden">
        {error && (
          <span className="flex items-start gap-2 font-semibold text-error">
            <Icon
              path={icons.problem}
              size={22}
              className="mt-[3px] flex-none"
            />
            {error}
          </span>
        )}
      </div>
      {hint && (
        <span id={`${id}-hint`} className="text-base text-muted">
          {hint}
        </span>
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: Shared & ComponentProps<"input">) {
  const shared = { label, hint, error };
  const field = useField(id, shared);
  return (
    <Field {...shared} id={field.id}>
      <input
        type="text"
        {...props}
        {...field}
        className={`${control} ${error ? wrong : normal} ${className}`}
      />
    </Field>
  );
}

/** A dropdown. Put <option> elements inside. */
export function SelectField({
  label,
  hint,
  error,
  id,
  className = "",
  children,
  ...props
}: Shared & ComponentProps<"select">) {
  const shared = { label, hint, error };
  const field = useField(id, shared);
  return (
    <Field {...shared} id={field.id}>
      <div className="relative">
        <select
          {...props}
          {...field}
          className={`${control} ${error ? wrong : normal} cursor-pointer appearance-none pr-12 ${className}`}
        >
          {children}
        </select>
        <Icon
          path={icons.down}
          className="pointer-events-none absolute top-4 right-4 text-muted"
        />
      </div>
    </Field>
  );
}
