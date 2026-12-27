import Image from "next/image";
import type { MovieDetails } from "../../tmdb";

const link =
  "text-primary underline underline-offset-4 hover:text-primary-hover";

export function WhereToWatch({ watch }: Pick<MovieDetails, "watch">) {
  const ways = [
    { title: "With a subscription", services: watch.stream },
    { title: "Free or with ads", services: watch.free },
    { title: "Rent or buy", services: watch.rentOrBuy },
  ].filter((way) => way.services.length > 0);

  return (
    <section aria-labelledby="watch" className="mt-12">
      <h2 id="watch" className="font-heading text-3xl/tight font-semibold">
        Where to watch
      </h2>
      {ways.length > 0 ? (
        <div className="mt-4 flex flex-col gap-6">
          {ways.map((way) => (
            <div key={way.title}>
              <h3 className="mb-2 font-semibold">{way.title}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {way.services.map((service) => (
                  <li key={service.id} className="flex items-center gap-2">
                    <Image
                      src={`https://image.tmdb.org/t/p/w92${service.logoPath}`}
                      alt=""
                      width={92}
                      height={92}
                      unoptimized
                      className="size-9 flex-none rounded-lg"
                    />
                    {service.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-2">We couldn’t find this on any US service.</p>
      )}
      <p className="mt-4 max-w-prose text-base text-muted">
        {watch.url && (
          <>
            <a href={watch.url} className={link}>
              See prices and links on TMDB
            </a>
            .{" "}
          </>
        )}
        US only, and it can change at any time. Streaming information comes from{" "}
        <a href="https://www.justwatch.com" className={link}>
          JustWatch
        </a>
        .
      </p>
    </section>
  );
}
