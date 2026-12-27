"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/button";
import { TextField } from "@/components/field";
import { unlock } from "@/lib/unlock";

export function PasscodeForm({ toolName }: { toolName: string }) {
  const [state, action, pending] = useActionState(unlock, {});
  const [passcode, setPasscode] = useState("");
  const [edited, setEdited] = useState(false);

  return (
    <form
      action={action}
      onSubmit={() => setEdited(false)}
      noValidate
      className="mx-auto mt-12 mb-6 flex w-full max-w-110 flex-col gap-6"
    >
      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-4xl/[1.15] font-semibold text-balance">
          Hello! This one needs a passcode.
        </h1>
        <p className="text-pretty">
          {toolName} is just for friends and family. Type the passcode Ryan gave
          you, and you’re in.
        </p>
      </div>
      <TextField
        label="Passcode"
        name="passcode"
        value={passcode}
        onChange={(event) => {
          setPasscode(event.target.value);
          setEdited(true);
        }}
        error={edited || pending ? undefined : state.error}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
      />
      <Button type="submit" loading={pending} className="w-full">
        Open {toolName}
      </Button>
      <p className="text-base text-muted">Don’t have it? Just ask Ryan.</p>
    </form>
  );
}
