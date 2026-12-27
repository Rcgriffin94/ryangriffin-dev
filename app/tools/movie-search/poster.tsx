import Image from "next/image";
import { Icon } from "@/components/icon";
import { getTool } from "@/lib/tools";

/** A movie poster, or a film icon when there isn't one. */
export function Poster({ path }: { path: string | null }) {
  return (
    <div className="flex aspect-2/3 items-center justify-center overflow-hidden rounded-lg bg-bark-soft text-bark">
      {path ? (
        <Image
          src={`https://image.tmdb.org/t/p/w342${path}`}
          alt=""
          width={342}
          height={513}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <Icon
          path={getTool("movie-search").icon}
          size={48}
          strokeWidth={1.25}
        />
      )}
    </div>
  );
}
