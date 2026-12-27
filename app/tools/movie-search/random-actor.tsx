"use client";

import { useActionState } from "react";
import { Button } from "@/components/button";
import { Message } from "@/components/message";
import { openRandomActor } from "./actions";

export function RandomActor() {
  const [state, action, pending] = useActionState(openRandomActor, {
    failed: false,
  });

  return (
    <form action={action} className="mt-4 flex max-w-110 flex-col gap-4">
      <Button
        type="submit"
        variant="second"
        loading={pending}
        className="self-start"
      >
        Random actor
      </Button>
      {state.failed && !pending && (
        <Message kind="error" title="That didn’t work">
          Wait a moment, then try again.
        </Message>
      )}
    </form>
  );
}
