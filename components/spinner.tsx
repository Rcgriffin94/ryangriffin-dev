import { Icon, icons } from "@/components/icon";

export function Spinner({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Icon
      path={icons.spinner}
      size={size}
      strokeWidth={3}
      className={`flex-none animate-spin motion-reduce:animate-none ${className}`}
    />
  );
}
