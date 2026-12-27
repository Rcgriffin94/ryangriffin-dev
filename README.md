# The Trailhead

Ryan Griffin's collection of small web tools for friends and family, at ryangriffin.dev. Built with Next.js and Tailwind CSS, and hosted on Vercel.

## Run it on your computer

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `FAMILY_PASSCODE` in `.env.local`, then open <http://localhost:3000>.

These pages only work on your computer:

- `/preview`: the homepage with example tools
- `/preview/parts`: every button, field and message

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/tools.ts` | The list of tools. The homepage is built from it. |
| `lib/site.ts` | The site name, intro and footer |
| `lib/passcode.ts` | The family passcode check |
| `app/tools/` | One folder per tool |
| `app/globals.css` | Colors, fonts and screen sizes |
| `components/` | Parts shared by every page |

## Add a tool

Follow [docs/adding-a-tool.md](docs/adding-a-tool.md).

## Settings

| Name | What it does |
| --- | --- |
| `FAMILY_PASSCODE` | Opens the locked tools. At least 12 characters. Changing it signs everyone out. |
| `TMDB_ACCESS_TOKEN` | Lets Movie Search look up movies. It is the "API Read Access Token" in your TMDB API settings. |

Set the same names in Vercel under the project's environment variables. Vercel uses a new value from the next deployment.

## Publishing

Pushing to `main` publishes the site.
