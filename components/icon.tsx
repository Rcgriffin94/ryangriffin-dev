type IconProps = {
  path: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Read aloud by screen readers. Leave out when the icon is decoration. */
  label?: string;
};

export function Icon({
  path,
  size = 20,
  strokeWidth = 2,
  className,
  label,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      <path d={path} />
    </svg>
  );
}

export const icons = {
  lock: "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  forward: "M9 5l7 7-7 7",
  back: "M15 5l-7 7 7 7",
  down: "M5 9l7 7 7-7",
  problem: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7.5v5.5 M12 16.5h.01",
  done: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12.5l3 3 5-6",
  spinner: "M12 3a9 9 0 1 1-9 9",
};
