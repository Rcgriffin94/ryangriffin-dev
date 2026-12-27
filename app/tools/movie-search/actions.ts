"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { getPopularActors } from "./tmdb";

/** Opens a random well-known actor. Only returns if something went wrong. */
export async function openRandomActor(): Promise<{ failed: boolean }> {
  let actors;
  try {
    actors = await getPopularActors();
  } catch (error) {
    console.error("Movie Search couldn't pick a random actor.", error);
    return { failed: true };
  }
  if (actors.length === 0) return { failed: true };

  redirect(`/tools/movie-search?actor=${actors[randomInt(actors.length)].id}`);
}
