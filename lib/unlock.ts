"use server";

import { tryPasscode } from "@/lib/passcode";

export type UnlockState = { error?: string };

export async function unlock(
  _previous: UnlockState,
  form: FormData,
): Promise<UnlockState> {
  const guess = form.get("passcode");
  if (typeof guess !== "string" || !guess.trim()) {
    return { error: "Type the passcode first, then try again." };
  }

  switch (await tryPasscode(guess.slice(0, 200))) {
    case "right":
      // Saving the cookie also refreshes the page, which now shows the tool.
      return {};
    case "wrong":
      return {
        error: "That passcode didn’t work. Check the spelling and try again.",
      };
    case "not-set-up":
      return { error: "The passcode isn’t set up yet. Please let Ryan know." };
  }
}
