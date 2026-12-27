import { Message } from "@/components/message";
import { TryAgain } from "./try-again";

/** Shown in place of a list of movies when TMDB can't be reached. */
export function MoviesFailed() {
  return (
    <div className="flex max-w-110 flex-col items-start gap-4">
      <Message kind="error" title="The movies didn’t load">
        Wait a moment, then try again.
      </Message>
      <TryAgain />
    </div>
  );
}
