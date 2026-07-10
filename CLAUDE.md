# CLAUDE.md — how AI agents consume this repo

You are reading the canonical Golden Pipit Group design system (v0.4).
**Read order for any UI task:**

1. `foundations/00-naming-conventions.md` — the grammar. Non-negotiable.
2. `brands/<project>.md` — the ONLY per-project variation. Default: `golden-pipit.md`.
3. `foundations/01-colors/semantic.md` — the only color layer components may reference.
4. `foundations/02-typography.md`, `03-spacing-and-layout.md`, `04-radius-and-shadows.md`.
5. `components/*.md` for any component you are about to build.

## Hard rules (violations are defects, not style choices)

- Components reference **semantic tokens only** — never primitives, never raw hex.
- **GPG mapping shift:** `bg-brand-solid` = `brand-700` (NOT 600),
  `bg-brand-solid_hover` = `brand-800`, `border-brand` = `brand-600`.
  Evidence in `brands/golden-pipit.md`.
- **Never white text on `gold-400`** (contrast 2.03). Dark text on gold, or step to gold-600+.
- One card recipe: `bg-primary · 1px border-secondary · radius-xl(12) · shadow-xs`.
- Inputs: radius-md(8), padding 12×8, label gap 6. Spacing: 4px scale only.
- Type: Geist preferred, Inter alternative. Metric pattern: Text sm/Semibold
  `text-tertiary` label over Display sm/Semibold `text-primary` value.
- If a needed token or spec is missing: STOP and say so. Do not invent.

## Environment recipes

- **Tailwind v4 project:** import `tokens/primitives.css` → `tokens/semantic.css`
  → `tokens/brand-golden-pipit.css`, in that order.
- **No build step (Claude artifacts, plain HTML, HTML→PDF decks, email):**
  use `tokens/tokens.js` — a resolved JS object of the semantic layer with the
  GPG brand + mapping shift already applied. Import or paste it; reference
  tokens by name (`T.bg.brandSolid`), never literals.
- **Lovable first prompt:** paste `templates/lovable-first-prompt.md`.
- **New repo:** commit a filled copy of `templates/DESIGN.md` at root.
