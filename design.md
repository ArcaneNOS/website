# Arcane Wiki Design System

## Product frame

- Audience: prospective and existing Arcane players deciding what to do next or checking an exact live value.
- Primary jobs: choose a progression route, find an item source, check a changed mechanic, or follow the next quest step.
- Genre: modern-minimal, game-native reference tool.
- Macrostructures: Field Guide for the task-first home; Workbench for search, index, and quest browsing; Long Document for system guides.
- Density: compact, scan-first, with tables for exact values and rules between related rows.

## Visual language

- Display: Tomorrow. Body: IBM Plex Sans. Data: IBM Plex Mono.
- Near-black neutral surfaces; cyan marks navigation and links; gold is reserved for rewards and progression. Eclipse violet and sunrise orange identify only their respective live events.
- Corners are 4-8px. Only repeated records, callouts, and framed tools use containers.
- The wiki sidebar and page table of contents remain pinned on wide screens. Mobile uses a compact disclosure.
- Motion is limited to search-result appearance, disclosure rotation, and short hover/focus feedback.

## Component rules

- Search is a combobox backed by the complete wiki index. Each result states the item or topic and its source.
- The wiki home begins with routes a player can act on, then exposes live rates and events before the complete guide directory.
- Guide sections are unframed and numbered in a persistent editorial rail. Bullets use rules, steps use a numbered sequence, and tables use a single framed sheet.
- Quest pages show one chapter at a time with chapter navigation, deep links, start and target NPC sprites, destination art, and reward icons.
- Large catalogs use a searchable master-detail browser. Raid boxes select one canonical raid, then one box, and render only that box's rewards.
- Player-facing item records use real client artwork resolved from the client's vnum-to-image ID mapping. Never assume the vnum is the image ID.
- Internal item and NPC IDs are data keys, not visible labels.
- Never nest cards. A framed table, callout, or repeated result owns its own surface.

## CSS tokens

```css
:root {
  --wiki-canvas: oklch(0.105 0.012 255);
  --wiki-surface: oklch(0.145 0.018 255 / 0.96);
  --wiki-surface-strong: oklch(0.19 0.025 250);
  --wiki-line: oklch(0.68 0.045 245 / 0.28);
  --wiki-text: oklch(0.965 0.012 248);
  --wiki-muted: oklch(0.75 0.035 247);
  --wiki-accent: oklch(0.79 0.14 224);
  --wiki-accent-ink: oklch(0.105 0.012 255);
  --wiki-gold: oklch(0.84 0.17 88);
  --wiki-eclipse: oklch(0.72 0.17 300);
  --wiki-sunrise: oklch(0.79 0.16 55);
  --wiki-danger: oklch(0.7 0.18 25);
  --wiki-success: oklch(0.73 0.14 155);
  --wiki-radius-sm: 0.25rem;
  --wiki-radius-md: 0.5rem;
  --wiki-space-1: 0.25rem;
  --wiki-space-2: 0.5rem;
  --wiki-space-3: 0.75rem;
  --wiki-space-4: 1rem;
  --wiki-space-6: 1.5rem;
  --wiki-space-8: 2rem;
  --wiki-space-12: 3rem;
}
```

## Tailwind v4 theme

```css
@theme inline {
  --color-wiki-canvas: var(--wiki-canvas);
  --color-wiki-surface: var(--wiki-surface);
  --color-wiki-surface-strong: var(--wiki-surface-strong);
  --color-wiki-line: var(--wiki-line);
  --color-wiki-text: var(--wiki-text);
  --color-wiki-muted: var(--wiki-muted);
  --color-wiki-accent: var(--wiki-accent);
  --color-wiki-gold: var(--wiki-gold);
  --font-wiki-display: var(--font-wiki-display);
  --font-wiki-body: var(--font-wiki-body);
  --font-wiki-mono: var(--font-wiki-mono);
}
```

## DTCG tokens

```json
{
  "wiki": {
    "color": {
      "canvas": { "$type": "color", "$value": "oklch(0.105 0.012 255)" },
      "surface": { "$type": "color", "$value": "oklch(0.145 0.018 255 / 0.96)" },
      "text": { "$type": "color", "$value": "oklch(0.965 0.012 248)" },
      "muted": { "$type": "color", "$value": "oklch(0.75 0.035 247)" },
      "accent": { "$type": "color", "$value": "oklch(0.79 0.14 224)" },
      "accentInk": { "$type": "color", "$value": "oklch(0.105 0.012 255)" },
      "gold": { "$type": "color", "$value": "oklch(0.84 0.17 88)" },
      "eclipse": { "$type": "color", "$value": "oklch(0.72 0.17 300)" },
      "sunrise": { "$type": "color", "$value": "oklch(0.79 0.16 55)" }
    },
    "radius": {
      "sm": { "$type": "dimension", "$value": "4px" },
      "md": { "$type": "dimension", "$value": "8px" }
    }
  }
}
```

## shadcn variables

```css
.wiki-theme {
  --background: var(--wiki-canvas);
  --foreground: var(--wiki-text);
  --card: var(--wiki-surface);
  --card-foreground: var(--wiki-text);
  --popover: var(--wiki-surface-strong);
  --popover-foreground: var(--wiki-text);
  --primary: var(--wiki-accent);
  --primary-foreground: var(--wiki-canvas);
  --secondary: var(--wiki-surface-strong);
  --secondary-foreground: var(--wiki-text);
  --muted: var(--wiki-surface-strong);
  --muted-foreground: var(--wiki-muted);
  --accent: var(--wiki-accent-soft);
  --accent-foreground: var(--wiki-text);
  --border: var(--wiki-line);
  --input: var(--wiki-line);
  --ring: var(--wiki-accent);
  --radius: var(--wiki-radius-md);
}
```
