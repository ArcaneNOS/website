# Arcane Wiki Design System

## Product frame

- Audience: existing Arcane players who need an exact answer while playing.
- Primary jobs: find an item source, check a changed mechanic, or follow the next quest step.
- Genre: modern-minimal, game-native reference tool.
- Macrostructures: Workbench for search, index, and quest browsing; Long Document for system guides.
- Density: compact, scan-first, with tables for exact values and rules between related rows.

## Visual language

- Display: Tomorrow. Body: IBM Plex Sans. Data: IBM Plex Mono.
- Dark neutral navy surfaces; cyan marks navigation and links; gold is reserved for rewards and progression.
- Corners are 4-8px. Only repeated records, callouts, and framed tools use containers.
- The wiki sidebar and page table of contents remain pinned on wide screens. Mobile uses a compact disclosure.
- Motion is limited to search-result appearance, disclosure rotation, and short hover/focus feedback.

## Component rules

- Search is a combobox backed by the complete wiki index. Each result states the item or topic and its source.
- Guide sections are unframed. Bullets use rules, steps use a numbered sequence, and tables use a single framed sheet.
- Quest pages show one chapter at a time with chapter navigation and deep links to individual quests.
- Never nest cards. A framed table, callout, or repeated result owns its own surface.

## CSS tokens

```css
:root {
  --wiki-canvas: oklch(0.145 0.035 258);
  --wiki-surface: oklch(0.19 0.04 258 / 0.92);
  --wiki-surface-strong: oklch(0.225 0.045 258);
  --wiki-line: oklch(0.72 0.08 247 / 0.24);
  --wiki-text: oklch(0.97 0.012 247);
  --wiki-muted: oklch(0.77 0.035 249);
  --wiki-accent: oklch(0.78 0.13 232);
  --wiki-accent-ink: oklch(0.145 0.035 258);
  --wiki-gold: oklch(0.84 0.17 88);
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
      "canvas": { "$type": "color", "$value": "oklch(0.145 0.035 258)" },
      "surface": { "$type": "color", "$value": "oklch(0.19 0.04 258 / 0.92)" },
      "text": { "$type": "color", "$value": "oklch(0.97 0.012 247)" },
      "muted": { "$type": "color", "$value": "oklch(0.77 0.035 249)" },
      "accent": { "$type": "color", "$value": "oklch(0.78 0.13 232)" },
      "accentInk": { "$type": "color", "$value": "oklch(0.145 0.035 258)" },
      "gold": { "$type": "color", "$value": "oklch(0.84 0.17 88)" }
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
