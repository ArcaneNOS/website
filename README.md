# Arcane website

The Next.js app serves the public game wiki, news, and rankings. Account and shop pages call the game backend through the site's API routes. The browser keeps its session in an HTTP-only cookie.

## Run locally

Use Node.js 22.18 or later and pnpm 10. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Open [the local site](http://localhost:3000).

Set these values in `.env.local` for Next.js or copy `.dev.vars.example` to `.dev.vars` for the Cloudflare preview.

| Variable | Purpose |
| --- | --- |
| `API_URL` | HTTPS base URL for the game backend. Include the base path if the API uses one. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Turnstile site key for sign-in and registration. |

## Where to make changes

- `src/app` defines page URLs, layouts, and API routes. Wiki routes are grouped under `(wiki)`.
- `src/features` keeps each feature's UI, data, types, and API calls together. Shared UI lives in `src/components`, and shared request handling lives in `src/lib/http`.
- `src/i18n/messages` contains the translations. The wiki data generators in `scripts` read `ARCANE_CLIENT_FILES` and `ARCANE_SERVER_FILES`. Use `pnpm run check:raid-source` to compare a server checkout with the published raid drops.

Run `pnpm test` and `pnpm lint` to check changes. Use `pnpm run build:cf` for the production bundle. Pushing to `main` triggers the Cloudflare deployment. Configure the two runtime variables above in the Worker settings.
