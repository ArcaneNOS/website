## Arcane Website

This project uses Next.js for the Arcane website frontend.

## Getting Started

Run the dev server:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Assets

All runtime UI assets are stored locally under `public/assets`.

- Do not point UI images or icons at Figma, MCP, or third-party CDNs at runtime.

To verify the local asset set:

```bash
node scripts/download-assets.mjs
```

That script now checks committed local assets instead of downloading them from an external source.
