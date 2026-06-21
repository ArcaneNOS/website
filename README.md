# Arcane Frontend

Frontend application for the Arcane game server website. This project is built with Next.js App Router and includes public marketing pages, authentication flows, protected account pages, shop and wheel experiences, and backend API proxy routes.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- `next-intl` for localization
- SWR for client-side data fetching
- React Hook Form and Zod for forms and validation

## Prerequisites

- Node.js
- npm
- Access to the backend API used by this frontend

## Environment Variables

Create a local environment file before running the app.

```env
API_URL=https://api.arcanegn.com
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
```

Notes:

- `API_URL` is used by the Next.js server routes to proxy requests to the backend API and must use HTTPS.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is used on the login and registration pages and is committed as a public site key.
- If `API_URL` is not set, the app falls back to `https://api.arcanegn.com`.

## Available Scripts

```bash
pnpm dev        # Next.js dev server
pnpm build      # Next.js production build
pnpm start      # Serve the Next.js production build
pnpm lint       # ESLint
pnpm preview    # Build with OpenNext and preview on the Cloudflare Workers runtime locally
pnpm deploy     # Build with OpenNext and deploy to Cloudflare
pnpm cf-typegen # Generate Cloudflare env types from wrangler.jsonc
```

## Deployment (Cloudflare)

This app is deployed to Cloudflare via the [OpenNext](https://opennext.js.org/cloudflare)
Cloudflare adapter (`@opennextjs/cloudflare`), which runs the full Next.js
server — App Router, middleware, and the API proxy routes — on the Cloudflare
Workers runtime (the platform Cloudflare Pages builds on).

Adapter configuration:

- `wrangler.jsonc` — Worker name, `nodejs_compat` flag, and the static `ASSETS` binding.
- `open-next.config.ts` — OpenNext build config.
- `next.config.ts` — `output: "standalone"` and `initOpenNextCloudflareForDev()` so `pnpm dev` sees Cloudflare bindings.

> **Build with webpack, not Turbopack.** Next 16 builds with Turbopack by
> default, but its server chunk loading is not compatible with the Cloudflare
> Workers runtime (causes a `ChunkLoadError` at request time). The Cloudflare
> build therefore runs `next build --webpack` followed by
> `opennextjs-cloudflare build --skipBuild` — wrapped in the `build:cf` script.

### Production environment variables

Runtime variables are **not** committed. Set them as Worker variables/secrets:

`API_URL` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are committed as non-secret Worker
variables in `wrangler.jsonc`.

(or via the Cloudflare dashboard → Workers → Settings → Variables). For local
`pnpm preview`, copy `.dev.vars.example` to `.dev.vars`.

### Deploying

- **Auto-deploy (recommended):** `.github/workflows/deploy.yml` builds and
  deploys on every push to `main` (and via manual *Run workflow*). It runs on
  Linux, so the OpenNext bundle builds with no Windows symlink caveat. Add these
  repository secrets (GitHub → Settings → Secrets and variables → Actions):
  - `CLOUDFLARE_API_TOKEN`
  - `CLOUDFLARE_ACCOUNT_ID`
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build-time public var)
- **Local (Windows):** run `pwsh -File scripts/deploy.ps1` after setting
  `$env:CLOUDFLARE_API_TOKEN` and `$env:CLOUDFLARE_ACCOUNT_ID`. The script handles
  the hoisted-install symlink workaround automatically.
- **Local (other):** `pnpm deploy` (requires `wrangler login` or the env vars above).

> **Windows note:** local OpenNext bundling uses symlinks and requires Windows
> Developer Mode (or an Administrator shell) when using pnpm's default linked
> `node_modules`; `scripts/deploy.ps1` works around this. This does not affect
> Cloudflare's Linux build environment (CI or Workers Builds).

### Custom domain

`arcanegn.com` (and `www`) is attached to the Worker as a **Custom Domain** in
the Cloudflare dashboard (Workers & Pages → `website` → Settings → Domains &
Routes → Add → Custom Domain). It persists across deploys, so it is not declared
in `wrangler.jsonc` (which keeps `workers_dev: false`).

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Add the required environment variables.

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Application Structure

```text
src/
  app/
    (auth)/         Login and registration pages
    (protected)/    Authenticated pages
    api/            Next.js API routes and backend proxies
  components/       UI and feature components
  hooks/            Client-side hooks and SWR integrations
  lib/              Shared utilities, auth helpers, API helpers
  services/         Frontend service wrappers for API calls
messages/           Translation files
public/assets/      Local UI assets
scripts/            Project utility scripts
middleware.ts       Protected-route auth redirect middleware
```

## Routing Model

- Public pages:
  - `/`
  - `/login`
  - `/register`
- Protected pages:
  - `/dashboard`
  - `/account-settings`
  - `/shop`
  - `/wheel`
  - `/buy-coins`

Protected routes are enforced through `middleware.ts` and server-side layout checks. Unauthenticated users are redirected to the login page with a return path.

## Localization

Supported locales:

- `en`
- `fr`
- `it`
- `es`
- `de`
- `ru`
- `pl`
- `cs`

Translations are stored in the `messages/` directory.

## Assets

- Core UI assets are stored locally under `public/assets`.
- The utility script below verifies the required committed asset set:

```bash
node scripts/download-assets.mjs
```

## Operational Notes

- The shop page currently ships with mock catalog data enabled in [src/app/(protected)/shop/page.tsx](src/app/(protected)/shop/page.tsx) via `USE_MOCK = true`. Switch this to `false` when the backend shop catalog is ready.
- The app uses backend proxy routes under `src/app/api` for auth, shop, user, and wheel flows.
- Authentication state is bootstrapped server-side and shared through the client auth provider.

## Quality Checks

Before merging changes, run:

```bash
npm run lint
npm run build
```
