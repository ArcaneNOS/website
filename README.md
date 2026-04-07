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
API_URL=http://localhost:5000
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
```

Notes:

- `API_URL` is used by the Next.js server routes to proxy requests to the backend API.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is used on the login and registration pages.
- If `API_URL` is not set, the app falls back to `http://localhost:5000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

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
