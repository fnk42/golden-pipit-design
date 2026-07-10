# DESIGN.md — {{PROJECT_NAME}}

> Copy of golden-pipit-design contract. Claude Code: read this before any
> UI work. Deviations from this file are defects, not style choices.

## Brand

{{PASTE BRAND BLOCK FROM golden-pipit-design/brands/<project>.md}}

## Hard rules

1. **Semantic tokens only.** Components never reference primitives or raw
   hexes. Tokens live in `src/styles/primitives.css` + `semantic.css`
   (Tailwind v4 `@theme`). If a needed token doesn't exist, add it to the
   semantic layer following the naming grammar — do not inline a value.
2. **Naming grammar:** `{category}-{role}[_{modifier}]`, category ∈
   text|bg|fg|border. Steps 50–950. No parallel naming schemes.
3. **Spacing:** 4px scale only (0 2 4 6 8 12 16 20 24 32 40 48 64…).
   Rhythm: tight inside controls (6–8), 12 between siblings, 16–20 card
   padding, 24 between cards/sections, 32 page gutters.
4. **One card recipe:** bg-primary · 1px border-secondary · radius 12 ·
   shadow-xs. Everywhere.
5. **Type:** Geist (or Inter). Labels Text sm/Semibold text-tertiary;
   values/headings per foundations/02-typography.md. Metric pattern:
   14/20 tertiary label over 30/38 primary value — never flatten.
6. **Inputs:** radius 8, padding 12×8, label gap 6, hint text below,
   focus = border-brand ring, error = border-error + error hint.
7. **List headers** use the Filters bar recipe: contained card, search sm
   280w + labelled dropdowns + right-aligned Clear all, gap 12.
8. **Dark mode** is token resolution only — no component-level dark
   overrides.
9. Component APIs mirror the Figma variant axes:
   size sm|md|lg, type, destructive, state.

## Component specs

See golden-pipit-design/components/ for inputs, filters-bar, metric-item.
Capture-first rule: no new component pattern gets built without a spec.

## STOP conditions for autonomous runs

- STOP if a required token/spec is missing rather than inventing one.
- STOP before adding any new dependency for styling.
- STOP if a change would introduce a second card/input/header treatment.
