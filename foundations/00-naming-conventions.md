# 00 — Naming conventions

The grammar below is adopted verbatim from Untitled UI and never varies per
project. Only the values behind the names vary (see `brands/`).

## Token layers

```
Layer 1  PRIMITIVES   {hue}-{step}                      brand-600, red-500, neutral-50
Layer 2  ALPHA        alpha-{white|black}-{10..100}     alpha-black-20
Layer 2  UTILITY      utility-{hue}-{step}              utility-success-300
Layer 3  SEMANTIC     {category}-{role}[_{modifier}]    text-brand-secondary_hover
```

- **Steps:** always `50 100 200 300 400 500 600 700 800 900 950`.
  Never 0–900, never 100–1000.
- **Category** ∈ `text` | `bg` | `fg` | `border`
  (`fg` = non-text foreground: icons, arrows, progress bars).
- **Role** ∈ `primary` `secondary` `tertiary` `quaternary` `white`
  `placeholder` `brand-primary` `brand-secondary` `brand-tertiary`
  `brand-solid` `brand-section` `overlay` `error-*` `warning-*` `success-*`.
- **Modifiers** are always suffixed with underscore:
  `_hover` `_alt` `_subtle` `_on-brand` `_solid_hover`.
- Every semantic token is a **light/dark pair**. Dark mode is a token
  resolution, never a component-level override.

## Layer discipline

1. Components reference **Layer 3 only**.
2. Layer 2 (utility/alpha) is the escape hatch for tricky multicolour
   components (badges, charts) where semantics don't fit.
3. Layer 1 is referenced only by Layers 2 and 3 — never by a component.
4. Raw hex values appear in exactly one place: the primitive definitions.

## Component naming (Figma-style variant matrix)

```
{Component} / {size} / {type} / {property}={value} / State={state}
e.g.  Input field / md / Tags outer / Destructive=False / State=Focused
```

- **size** ∈ `sm` `md` `lg`
- **State** ∈ `Placeholder` `Filled` `Focused` `Disabled` (+ component-specific)
- Boolean props are named positively: `Destructive=True/False`,
  `Label=on/off`, `Required=on/off`.
- In code, mirror the same axes as props:
  `<Input size="md" type="tags-outer" destructive={false} />`

## File & CSS variable naming

- Foundation docs: `NN-name.md`, numbered in the Untitled UI Foundations
  order: colors → typography → spacing → radius/shadows → iconography → motion.
- CSS variables mirror token names 1:1 with `--` prefix and `/`→`-`:
  `--text-brand-secondary_hover` → `--color-text-brand-secondary-hover`
  (underscore modifiers become a final hyphen segment in CSS).
- Tailwind utility usage maps semantic tokens, e.g. `text-primary`
  resolves through `tokens/semantic.css`, not to Tailwind's own palette.

## Non-color token grammar (verified)

```
SPACING   spacing-{none|xxs|xs|sm|md|lg|xl|2xl..11xl}     spacing-3xl = 24px
RADIUS    radius-{none|xxs|xs|sm|md|lg|xl|2xl..4xl|full}  radius-xl = 12px (cards)
WIDTHS    width-{xxs..6xl}                                width-3xl = 1280px
CONTAINER container-padding-{mobile|desktop}, container-max-width-desktop
TYPE      Display {2xl..xs} / Text {xl..xs} × {Regular|Medium|Semibold|Bold}
```
Size ladders always run xxs → xs → sm → md → lg → xl → 2xl…; primitives
behind spacing are numeric (4 = 16px).
