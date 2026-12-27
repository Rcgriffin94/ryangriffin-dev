import type { NextRequest } from "next/server";
import { findActors } from "../tmdb";

/** Name suggestions for the search box: /tools/movie-search/actors?name=tom */
export async function GET(request: NextRequest) {
  const name = (request.nextUrl.searchParams.get("name") ?? "").trim();
  if (name.length < 2 || name.length > 60) {
    return Response.json({ actors: [] });
  }

  try {
    return Response.json(
      { actors: await findActors(name) },
      // Browsers remember an answer for an hour, and Vercel for a day.
      { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
    );
  } catch (error) {
    console.error("Movie Search couldn't reach TMDB.", error);
    return Response.json({ actors: [] }, { status: 502 });
  }
}
