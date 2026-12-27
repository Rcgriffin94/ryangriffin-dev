<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

- To add or change a tool, follow `docs/adding-a-tool.md`.
- Every server action and route handler of a locked tool must call `requirePasscode()` from `lib/passcode.ts` first.
- Use the shared parts in `components/` and the color names in `app/globals.css`, so tools match in light and dark mode.
- Keep secrets in `.env.local`. Never commit, print or prefix them with `NEXT_PUBLIC_`.
- Pushing to `main` publishes the site, so ask first.
