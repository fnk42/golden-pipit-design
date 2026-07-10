# 04 — Radius & shadows

Radius: ✅ verified (Foundations → Spacing, radius & grids → Radius,
captured 2026-07-09). Shadows: 🟡 shadow-xs evidenced; full Effect
styles ramp pending capture.

## Radius scale

| Token | rem | px | Used on (evidenced) |
|---|---|---|---|
| radius-none | 0 | 0 | tables-in-card edges |
| radius-xxs | 0.125 | 2 | |
| radius-xs | 0.25 | 4 | checkboxes, tiny chips |
| radius-sm | 0.375 | 6 | small tags/badges |
| radius-md | 0.5 | 8 | **inputs, buttons, dropdowns** |
| radius-lg | 0.625 | 10 | |
| radius-xl | 0.75 | 12 | **cards** (metric, filters bar, tables) |
| radius-2xl | 1 | 16 | modals, large panels |
| radius-3xl | 1.25 | 20 | |
| radius-4xl | 1.5 | 24 | |
| radius-full | ∞ | 9999 | avatars, pills, dots |

⚠️ Correction over v0.1 of this repo: cards are **radius-xl (12)**,
not "radius-lg". radius-lg is 10px. Value unchanged; token name fixed.

## Shadows

| Token | Value | Status |
|---|---|---|
| shadow-xs | 0 1px 2px 0 rgb(10 10 10 / 0.05) | ✅ default card/input elevation |
| shadow-sm…3xl | — | ⏳ capture Effect styles page |

## Card recipe (the one recipe, everywhere)

```
bg-primary · 1px border-secondary · radius-xl (12) · shadow-xs
```
Filters bar, metric items, table containers, future cards. Two card
treatments in one app is a defect.
