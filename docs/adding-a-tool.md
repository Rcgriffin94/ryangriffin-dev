# How to add a tool

A tool is one entry in a list and one folder. This example adds a "Greeter" tool.

## 1. Add it to the list

In `lib/tools.ts`, add an entry to `tools`. The homepage card appears by itself.

```ts
{
  slug: "greeter",
  name: "Greeter",
  description: "Says hello to anyone.",
  icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 14c2 3 6 3 8 0 M9 9h.01 M15 9h.01",
},
```

- `slug` is the address: this tool lives at `/tools/greeter`.
- `icon` is the path data of a 24 x 24 line icon. `app/preview/example-tools.ts` has 12 to copy.
- `locked: true` asks for the family passcode.
- `comingSoon: true` shows the card, but it can't be opened from the homepage.

## 2. Add its page

Create `app/tools/greeter/page.tsx`. `ToolPage` adds the header, title, footer and passcode check.

```tsx
import type { Metadata } from "next";
import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";
import { Greeter } from "./greeter";

const tool = getTool("greeter");

export const metadata: Metadata = { title: tool.name };

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <Greeter />
    </ToolPage>
  );
}
```

If the page loads private data, load it in a component **inside** `ToolPage`, not in `Page` itself. Only what is inside waits for the passcode.

## 3. Build the tool

Create `app/tools/greeter/greeter.tsx`. Keep everything only this tool uses in its own folder.

```tsx
"use client";

import { useActionState } from "react";
import { Button } from "@/components/button";
import { TextField } from "@/components/field";
import { Message } from "@/components/message";
import { greet } from "./actions";

export function Greeter() {
  const [state, action, pending] = useActionState(greet, {});

  return (
    <form action={action} className="flex max-w-110 flex-col gap-6">
      <TextField label="Name" name="name" error={state.error} />
      <Button type="submit" loading={pending} className="self-start">
        Say hello
      </Button>
      {state.greeting && <Message kind="success" title={state.greeting} />}
    </form>
  );
}
```

Shared parts are in `components/`: `Button`, `TextField`, `SelectField` and `Message`. See them all at `localhost:3000/preview/parts`.

## 4. Do private work on the server

Skip this step if the tool works entirely in the browser. Otherwise, create `app/tools/greeter/actions.ts`. This is where API keys are used.

```ts
"use server";

import { requirePasscode } from "@/lib/passcode";

type GreetState = { greeting?: string; error?: string };

export async function greet(
  _previous: GreetState,
  form: FormData,
): Promise<GreetState> {
  await requirePasscode(); // Locked tools only. Always the first line.

  const name = String(form.get("name") ?? "").trim();
  if (!name) return { error: "Type a name first." };
  return { greeting: `Hello, ${name}!` };
}
```

**A locked tool must call `requirePasscode()` first in every server action and `route.ts` handler.** These can be reached without opening the page, so the page's passcode check doesn't protect them.

## Using an API key

1. Add its name, with no value, to `.env.example`.
2. Add the real value to `.env.local` on your computer, and to the project's environment variables in Vercel, marked Sensitive.
3. Read it only in server code, such as `actions.ts`: `process.env.WEATHER_API_KEY`.

- Never start a key's name with `NEXT_PUBLIC_`. That sends it to every visitor.
- Lock any tool that costs money to run, and set a spending limit with the provider.
- **Before the first paid tool goes live, add limits on passcode guesses and on how often the tool can run. The site has neither yet.**

## Before publishing

```bash
npm run lint
npm run build
```

Then try the tool on a phone-sized window, in light and dark mode, and using only the keyboard.
