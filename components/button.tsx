"use client";

import type { ComponentProps } from "react";
import { Spinner } from "@/components/spinner";

const variants = {
  main: "border-transparent bg-primary text-on-primary enabled:hover:bg-primary-hover",
  second:
    "border-control bg-surface text-primary enabled:hover:border-primary enabled:hover:bg-leaf",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  /** Shows a spinner and ignores clicks until it is false again. */
  loading?: boolean;
};

export function Button({
  variant = "main",
  loading = false,
  type = "button",
  className = "",
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) event.preventDefault();
        else onClick?.(event);
      }}
      className={`inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-lg border px-6 py-2 leading-tight font-semibold transition-colors disabled:cursor-not-allowed disabled:border-dashed disabled:border-control disabled:bg-transparent disabled:text-muted aria-busy:cursor-progress motion-reduce:transition-none ${variants[variant]} ${className}`}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
