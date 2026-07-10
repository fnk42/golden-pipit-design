# 01b — Utility & alpha colors (Layer 2)

Source: Untitled UI Foundations → Color utility variables.

These are the "backup" variables for tricky or multicolour components
(e.g. badges) where the semantic layer doesn't fit. They are **mode-aware
wrappers** over primitives: each resolves to a light-mode and a dark-mode
primitive.

## Alpha colors

Manage white/black opacity fills across light and dark modes.

| Token | Light mode | Dark mode |
|---|---|---|
| alpha-white-10 … alpha-white-100 | white 10% … 100% | neutral-950 10% … 100% |
| alpha-black-10 … alpha-black-100 | black 10% … 100% | white 10% … 100% |

(Steps in increments of 10.)

## Utility colors — the inversion pattern

Every hue gets `utility-{hue}-{50..700}` (neutral runs to 900). Light mode
resolves to the same step; dark mode resolves to the **inverted** step:

```
utility-{hue}-50   →  light: {hue}-50    dark: {hue}-950
utility-{hue}-100  →  light: {hue}-100   dark: {hue}-900
utility-{hue}-200  →  light: {hue}-200   dark: {hue}-800
utility-{hue}-300  →  light: {hue}-300   dark: {hue}-700
utility-{hue}-400  →  light: {hue}-400   dark: {hue}-600
utility-{hue}-500  →  light: {hue}-500   dark: {hue}-500   (pivot)
utility-{hue}-600  →  light: {hue}-600   dark: {hue}-400
utility-{hue}-700  →  light: {hue}-700   dark: {hue}-300
```

Hues covered: neutral, brand (with `_alt` variants that resolve to
neutral in dark mode), error, warning, success, orange, sky, blue, indigo,
purple, fuchsia, pink, slate.

### `utility-brand-*_alt`

Each brand utility step has an `_alt` twin that switches to **neutral** in
dark mode (e.g. `utility-brand-300_alt` → light: brand-300, dark:
neutral-700). Use for elements that should be branded in light mode but
recede to gray in dark mode.

## Rules

1. Reach for Layer 2 only when Layer 3 semantics genuinely don't fit
   (badge colour families, chart series, avatars).
2. Never mix layers on one element (e.g. semantic border + utility fill is
   fine across elements, but one element's related properties should come
   from one layer).
