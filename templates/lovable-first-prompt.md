# Lovable first-prompt paste block

Paste the block below (after the feature description) into the FIRST
Lovable prompt of any new GPG project. It front-loads the design system so
the scaffold is on-system from message one — retrofitting later burns
free-tier prompts. Fill {{PLACEHOLDERS}} from `brands/<project>.md`.

---

## DESIGN SYSTEM (non-negotiable, apply to everything you generate)

**Style reference:** Untitled UI — clean SaaS dashboard, Stripe-like
readability. Light mode first.

**Font:** Inter (Google Fonts), weights 400/500/600/700. No serifs, no
rounded/display fonts.

**Colors — define these CSS variables in index.css and use ONLY the
semantic ones in components (never raw hex in a component):**

```css
:root {
  /* primitives */
  --neutral-50:#fafafa; --neutral-100:#f5f5f5; --neutral-200:#e5e5e5;
  --neutral-300:#d4d4d4; --neutral-400:#a3a3a3; --neutral-500:#737373;
  --neutral-600:#525252; --neutral-700:#404040; --neutral-800:#262626;
  --neutral-900:#171717; --neutral-950:#0a0a0a;
  --brand-600:{{BRAND_600}}; --brand-500:{{BRAND_500}};
  --brand-700:{{BRAND_700}}; --brand-50:{{BRAND_50}};
  --red-600:#dc2626; --red-500:#ef4444; --red-50:#fef2f2;
  --green-600:#16a34a; --green-500:#22c55e; --green-50:#f0fdf4;
  --yellow-600:#ca8a04; --yellow-50:#fefce8;

  /* semantic — components use ONLY these */
  --text-primary:var(--neutral-900); --text-secondary:var(--neutral-700);
  --text-tertiary:var(--neutral-600); --text-placeholder:var(--neutral-500);
  --text-error:var(--red-600); --text-success:var(--green-600);
  --border-primary:var(--neutral-300); --border-secondary:var(--neutral-200);
  --border-brand:var(--brand-500); --border-error:var(--red-500);
  --bg-primary:#ffffff; --bg-secondary:var(--neutral-50);
  --bg-brand-solid:var(--brand-600); --bg-brand-solid-hover:var(--brand-700);
}
```

**Spacing:** 4px scale only (4/6/8/12/16/20/24/32). Tight inside controls
(6–8), 12 between sibling controls, 20 card padding, 24 between
cards/sections, 32 page gutters.

**Card recipe (use for EVERY card, no variations):** white bg, 1px
var(--border-secondary), 12px radius, shadow
`0 1px 2px 0 rgb(10 10 10 / 0.05)`, 20px padding.

**Inputs:** 8px radius, 1px var(--border-primary), padding 12px×8px,
label above (14px/500, gap 6), hint text below (14px, --text-tertiary),
focus = --border-brand ring, error = --border-error + red hint.

**List page headers (every list/table page):** a contained card (card
recipe, padding 20×16) holding one row (gap 12): search input (small,
280px, icon-left, labelled) → filter dropdowns (labelled) → spacer →
"Clear all" text button right-aligned. 24px below it, the table card.

**Stat/metric cards:** horizontal row, gap 24, equal widths. Inside
(padding 20, gap 20): optional icon top-left + dots menu top-right; then
label 14px/600 --text-tertiary; value 30px/600 --text-primary with
optional trend (↗ green / ↘ red + "vs last period" in --text-tertiary).

**General:** generous whitespace, minimal decoration, no gradients, no
glassmorphism, no emoji in UI, sentence case everywhere, buttons say what
they do ("Save changes", not "Submit").
