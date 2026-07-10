# Brand: Golden Pipit Group (parent)

Status: ✅ Scales generated 2026-07-09 (OKLCH, Untitled UI curve transplant).
Method: extracted the lightness + chroma-fraction curve from the Untitled UI
reference brand scale, transplanted onto each GPG hue, gamut-mapped to sRGB
with `oklch-chroma`, then pinned the exact source hex at its natural anchor
step. Curve signature preserved: chroma peaks at 700 and falls toward 950.

## navy — the brand scale (`brand-*`)

Source #0F1C2E anchors at **950** (it is a near-black navy).

| Step | Hex | vs white | vs black |
|---|---|---|---|
| 50 | #F5F7FA | 1.07 | 19.57 |
| 100 | #EBF0F6 | 1.15 | 18.33 |
| 200 | #D8E1ED | 1.32 | 15.91 |
| 300 | #BCCBDF | 1.65 | 12.75 |
| 400 | #94AAC9 | 2.37 | 8.85 |
| 500 | #7A94B7 | 3.11 | 6.75 |
| 600 | #5C779E | 4.58 | 4.59 |
| 700 | #49648A | 6.05 | 3.47 |
| 800 | #3C516E | 8.09 | 2.59 |
| 900 | #324258 | 10.22 | 2.06 |
| **950** | **#0F1C2E** | 17.13 | 1.23 | ← exact brand hex |

## gold — accent scale (`gold-*`)

Source #F5A623 anchors at **400**.

| Step | Hex | | Step | Hex |
|---|---|---|---|---|
| 50 | #FEF6EC | | 500 | #CC7F00 |
| 100 | #FDEDD9 | | 600 | #A66500 |
| 200 | #F9DAB4 | | 700 | #8D5400 |
| 300 | #F2BF7E | | 800 | #744300 |
| **400** | **#F5A623** ← brand hex | | 900 | #603600 |
| | | | 950 | #432300 |

## teal — accent scale (`teal-*`)

Source #0F6E56 anchors at **700**.

| Step | Hex | | Step | Hex |
|---|---|---|---|---|
| 50 | #F3F9F6 | | 500 | #5CA28B |
| 100 | #E7F2EE | | 600 | #34876E |
| 200 | #D0E6DD | | **700** | **#0F6E56** ← brand hex |
| 300 | #AFD3C5 | | 800 | #1B5D4A |
| 400 | #7DB7A2 | | 900 | #1B4B3C |
| | | | 950 | #073428 |

## ⚠️ Semantic mapping override (IMPORTANT)

Navy is darker than the Untitled UI reference purple at every step. Using
the stock mapping (`bg-brand-solid` = 600, `border-brand` = 500) passes
WCAG AA by margins of **+0.08** and **+0.11** — technically compliant,
practically zero headroom, and any future tweak breaks it.

**GPG shifts brand mappings down one step:**

| Semantic token | Untitled UI default | **GPG (navy)** | Contrast |
|---|---|---|---|
| bg-brand-solid | brand-600 | **brand-700** | 6.05 on white text |
| bg-brand-solid_hover | brand-700 | **brand-800** | 8.09 |
| border-brand (light) | brand-500 | **brand-600** | 4.58 (need 3.0) |
| text-brand-secondary | brand-700 | brand-700 | 6.05 ✓ unchanged |
| text-brand-primary | brand-900 | brand-900 | 10.22 ✓ |
| text-brand-tertiary | brand-600 | **brand-700** | 6.05 |
| bg-brand-section | brand-800 | brand-800 | 8.09 ✓ |

Dark mode: `border-brand` = brand-400 (8.35 on neutral-950) ✓ unchanged.

Note `navy-950` (#0F1C2E) ≈ `neutral-950` (#0A0A0A) — contrast 1.16. That
is intentional: GPG dark surfaces read as near-black with a blue cast.

## Accent usage rules

- **gold** is a light-anchored accent. `gold-400` (the brand hex) carries
  only 2.03 against white text — **never put white text on gold-400**. Use
  near-black text on gold-400 (8.85), or step to `gold-600`+ for white text
  (4.68). Gold's natural home: badges, highlights, chart series, warm
  accents — not primary buttons.
- **teal** is a solid-capable accent. `teal-700` (brand hex) carries white
  text at 6.20; `teal-600` at 4.34 (large text/UI only). Good for secondary
  CTAs and success-adjacent surfaces. Do not collide with the semantic
  `success` (green) scale — teal is decoration, green is state.
- Type: Geist preferred, Inter alternative.
