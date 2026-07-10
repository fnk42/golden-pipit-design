# 01a — Color primitives (Layer 1)

Source: Untitled UI Foundations → Colors. Untitled UI uses the Tailwind CSS
v4.2 palette as its primitive base, with WCAG 2.2 contrast ratios published
per step. We inherit that palette wholesale; per-brand scales replace only
the `brand-*` (and optionally secondary accent) hues — see `brands/`.

## Base

| Token | Value |
|---|---|
| white | #FFFFFF |
| black | #000000 |
| transparent | #FFFFFF 0% |

## Brand scale (Untitled UI default — replaced per brand)

| Step | Hex |
|---|---|
| brand-50 | #F9F5FF |
| brand-100 | #F4EBFF |
| brand-200 | #E9D7FE |
| brand-300 | #D6BBFB |
| brand-400 | #B692F6 |
| brand-500 | #9E77ED |
| brand-600 | #7F56D9 |
| brand-700 | #6941C6 |
| brand-800 | #53389E |
| brand-900 | #42307D |
| brand-950 | #2C1C5F |

## Hue inventory (all run 50→950)

Semantic defaults marked by Untitled UI:

- **neutral** — default gray; foundation of the system (text, forms,
  backgrounds, dividers)
- **red** — default error
- **yellow** — default warning (orange/amber available as swaps)
- **green** — default success (lime/emerald/teal available as swaps)
- Brand-swappable accents: cyan, sky, blue, indigo, violet, purple,
  fuchsia, pink, rose
- Gray-swappable neutrals: slate, gray, zinc, stone, taupe, mauve,
  mist, olive

Full hex tables live in the Tailwind v4.2 palette / Untitled UI Colors
foundation. `tokens/primitives.css` carries the machine-readable subset we
actually ship (neutral, brand, error, warning, success + any brand-specific
accents).

## Rules

1. Primitive values are the ONLY place raw hexes exist.
2. Never hand-tweak a step in isolation — contrast ratios are palette-wide.
3. A brand replaces a scale, never a single step.
4. When generating a new brand scale from a single hex (see `brands/`),
   anchor the given hex at the step matching its lightness (usually 600 for
   a dark brand colour like GPG navy → anchor ~900; gold #F5A623 → ~400/500),
   then interpolate in a perceptual colour space (OKLCH) and verify the
   50/600 and 600/white contrast pairs against WCAG 2.2 AA.
