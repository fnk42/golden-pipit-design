# Component: Badge

Source: Untitled UI kit → Base components → Badges (captured 2026-07-14).

Untitled UI ships three closely-related shapes: **Badge modern** (white fill,
1px hue border, colored text), **Badge color** (hue-50 fill, colored text —
no border), **Pill color** (Badge color at radius-full). All three carry an
optional leading dot / trailing ✕ / trailing icon and stack in gap-6 rows
inside filter bars, tables, and inline metadata.

## Anatomy

```
Badge (Hug × Hug, horizontal, gap 4)
├─ [leading dot | leading icon]          (fg-{hue}, 6×6 dot or 12–16 icon)
├─ Label — Text {xs|sm|md}/Medium        (text-{hue} — see recipe)
└─ [trailing icon | ✕]                   (fg-{hue}, 12–16)
```

## Recipe (the ONE that ships)

Three semantic properties per hue. **Verified against the shipped green scale
in `tokens/primitives.css`** (green-700 = `#15803D`, matches the Figma hover):

| Property | Modern (border) | Color (filled) | Pill (filled, radius-full) |
|---|---|---|---|
| bg    | `bg-primary` (white) | `utility-{hue}-50`  | `utility-{hue}-50`  |
| border| `utility-{hue}-200`  | none                | none                |
| text  | `utility-{hue}-700`  | `utility-{hue}-700` | `utility-{hue}-700` |
| dot   | `utility-{hue}-500`  | `utility-{hue}-500` | `utility-{hue}-500` |

Neutral (gray) badges follow the same recipe against `utility-neutral-*` and
are the default when no hue is meaningful (counts, pagination, secondary
metadata, "empty / unknown" states).

### Why utility-, not a new `badge-*` semantic

`foundations/00-naming-conventions.md` §Layer discipline #2 sanctions Layer 2
(`utility-*`) as the escape hatch **for badges specifically**: the semantic
layer's grammar is `{category}-{role}` — `role` names purpose (primary /
error / brand-solid), never hue. Introducing `bg-badge-blue-primary` would
break that grammar and duplicate 12 utility scales into 12×3 badge tokens.

Utility tokens carry the mode-aware light/dark inversion for free (per
`utility-and-alpha.md`): `utility-{hue}-50` resolves to `{hue}-950` in dark
mode, `-200` → `-800`, `-700` → `-300`. The recipe holds across both modes.

## Sizes

`Badge / {sm | md | lg} / {Modern | Color | Pill} / Icon={leading|trailing|dot|none}`

| Size | Type            | Height | Padding | Radius            | Text  |
|------|-----------------|--------|---------|-------------------|-------|
| sm   | Modern / Color  | 22     | 8×2     | `radius-sm` (6)   | xs    |
| sm   | Pill            | 22     | 8×2     | `radius-full`     | xs    |
| md   | Modern / Color  | 24     | 10×2    | `radius-md` (8)   | sm    |
| md   | Pill            | 24     | 10×2    | `radius-full`     | sm    |
| lg   | Modern / Color  | 28     | 12×4    | `radius-md` (8)   | sm    |
| lg   | Pill            | 28     | 12×4    | `radius-full`     | sm    |

`md` is the default across GPG apps — matches the row heights in
[[filters-bar]] and the [[metric-item]] compact trend chip.

## Hue set

The utility layer covers, per `foundations/01-colors/utility-and-alpha.md`:
`neutral, brand, error, warning, success, orange, sky, blue, indigo, purple,
fuchsia, pink, slate` (+ `brand-*_alt` twins that gray out in dark).

**Untitled UI badge captures use a slightly wider set: gray (=neutral),
blue, purple, pink, red (=error), orange, yellow (=warning), green
(=success), emerald, teal, indigo, slate.** The three additions —
`emerald`, `teal`, `yellow` (via `success`/`warning`), `red` (via `error`) —
are handled via the semantic aliases in the current utility layer; the two
that lack utility wrappers today (`emerald`, `teal`) require the utility
layer to be extended before a component can reference them.

⚠️ **Missing today** (STOP-and-say-so, per `CLAUDE.md`): the shipped
`tokens/primitives.css`, `tokens/semantic.css`, and `tokens/tokens.js`
carry only `neutral`, `brand`, `red`, `yellow`, `green`. Consumers that
need the full Untitled UI badge hue palette must extend Layer 1 with the
Tailwind v4.2 primitive scales for `blue purple pink orange emerald teal
indigo slate gray` and Layer 2 with `utility-{hue}-{50,100,200,300,500,700}`
pass-throughs following the inversion pattern in `utility-and-alpha.md`.
Do NOT invent `--color-badge-*` parallel names.

## GPG usage decisions

- **Neutral (gray) — the default.** Counts, pagination, table-cell metadata,
  and every "unclassified / empty / unknown" case use `utility-neutral-*`.
  Reserve neutral for empty state so colored badges retain meaning.
- **Status badges** (`success` / `warning` / `error`) map to the standard
  semantic states — pipeline stage pills, validation results.
- **Category / tag badges** (industry, discipline, tenure band) rotate
  through the full colored hue pool via a deterministic content→hue hash,
  excluding neutral/slate so semantically-neutral badges stay unambiguous
  (see [[industry-badge]] in Longlist for the reference implementation).
- **Never** hand-pick a hue for a category badge — the recipe is
  content-addressed so the same tag always renders the same hue across apps.
- **Trend chips inside [[metric-item]] compact** follow the same recipe;
  the trend prop picks `success` (↗) or `error` (↘), so hue is driven by
  semantic state, not the compact-chip variant.

## Interaction

- Hover on tappable badges: fill steps to `utility-{hue}-100` (Color/Pill)
  or border steps to `utility-{hue}-300` (Modern). Text unchanged.
- Focus: outer `border-brand` focus ring (2px, offset 2), never a hue swap.
- Disabled: opacity 0.5 on the whole badge; the recipe still applies.
- ✕ dismissable: trailing button uses `fg-{hue}` at 60% opacity, 100% on
  hover; click emits the dismiss event; no ripple/animation on removal —
  the badge unmounts.
