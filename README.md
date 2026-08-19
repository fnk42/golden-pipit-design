# golden-pipit-design

The single design foundation for every Golden Pipit Group product: Longlist,
CourtPay, Apply Hub, KoiLearn, NextGen tools, and everything that follows.

Based on **Untitled UI** (Figma kit + Tailwind CSS conventions). All projects
share the same naming grammar, semantic token layer, spacing scale, and
component recipes. Only the **primitive brand scales** vary per product
(see `brands/`).

## How a project consumes this repo

Every project — regardless of whether it starts in a Claude chat, Lovable,
or Claude Code — uses this repo the same way:

1. **New project kickoff (Lovable or Claude chat):** paste
   `templates/lovable-first-prompt.md` into the very first prompt, with the
   correct brand block from `brands/` substituted in. The scaffold starts
   on-system instead of being retrofitted.
2. **Every project repo** gets a copy of `templates/DESIGN.md` committed at
   its root, with the brand block filled in. Claude Code reads it on every
   session; it is the project-local contract.
3. **Tokens:** copy `tokens/primitives.css`, `tokens/semantic.css`, the brand
   file (`tokens/brand-golden-pipit.css`), plus `tokens/tailwind-utilities.css`,
   `tokens/utility-colors.css` and `tokens/widths.css` into the project, imported
   in that order. Components must only ever reference the **semantic
   layer** — never primitives, never raw hexes.
   Alternatively install as a dependency so tokens can't drift:
   `npm i github:fnk42/golden-pipit-design` then
   `@import "@golden-pipit/design/primitives.css";` (+ semantic, + brand).
4. **No-build contexts** (Claude artifacts, plain HTML, HTML→PDF decks,
   email templates): use `tokens/tokens.js` — the resolved semantic layer
   with GPG brand + mapping shift pre-applied. Same rule: reference token
   names, never literals.
5. **AI agents** (Claude chat, Claude Code, Claude Projects, Lovable) read
   `CLAUDE.md` at the repo root first — it is the machine-first entry
   point. Paste blocks for Claude Projects and Lovable live in
   `templates/`.
6. **Component work** follows the specs in `components/`. If a component
   isn't specced yet, capture it from the Untitled UI kit first (screenshot
   → spec → then build), the same way `inputs.md`, `filters-bar.md`, and
   `metric-item.md` were made.

## Repo map

```
foundations/          Human-readable spec. The constitution.
  00-naming-conventions.md
  01-colors/          primitives, utility+alpha, semantic (+ gradients TBD)
  02-typography.md
  03-spacing-and-layout.md
  04-radius-and-shadows.md
  05-iconography.md         (stub)
  06-motion.md              (stub)
tokens/               Machine-readable, generated FROM foundations.
brands/               The ONLY thing that varies per project.
components/           Component recipes captured from Untitled UI.
templates/            DESIGN.md + Lovable first-prompt paste block.
```

## Non-negotiables

- Naming grammar per `foundations/00-naming-conventions.md`. Never invent
  parallel names.
- Components consume **semantic tokens only**.
- Typeface: **Geist** preferred, **Inter** as the alternative. Clean
  geometric sans-serif, "nothing curly."
- Steps are always 50–950. Spacing is always the 4px scale.
- WCAG 2.2 contrast is inherited from the Untitled UI palette; don't
  hand-adjust primitive values without re-checking contrast.

## Status

| Area | Status |
|---|---|
| Naming conventions | ✅ Complete |
| Colors: primitives / utility / semantic | ✅ Captured from Untitled UI Foundations |
| Colors: gradients | ⏳ Pending capture upload |
| Typography | ✅ Verified from Typography foundation capture |
| Spacing & layout | ✅ Verified: primitives, tokens, widths, containers, grids |
| Radius & shadows | 🟡 Radius ✅ verified; shadow ramp pending Effect styles capture |
| Iconography / Motion | ⬜ Stubs |
| Components: inputs, filters-bar, metric-item | ✅ Specced from captures |
| Brands: golden-pipit (navy/gold/teal) | ✅ Scales generated + contrast-verified; GPG mapping shift documented |
| Brands: longlist / courtbook | ✅ Inherit parent scales |
| Brands: nextgen | ⏳ Palette not yet captured |
| tokens.js (no-build consumption) | ✅ Generated from v0.4 tokens |
| CLAUDE.md agent entry point | ✅ |
| npm packaging | ✅ `npm i github:fnk42/golden-pipit-design` |
