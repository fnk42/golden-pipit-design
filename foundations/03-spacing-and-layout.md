# 03 — Spacing & layout

Status: ✅ Verified against Untitled UI Foundations → Spacing, radius &
grids (Spacing primitives, Spacing, Grid layouts, Notes; captured
2026-07-09).

## Layer 1 — Spacing primitives (numeric, 4px base)

Named by multiples of 4 (16px = "4"). 1 unit = 0.25rem = 4px.

```
0=0  0.5=2  1=4  1.5=6  2=8  3=12  4=16  5=20  6=24  8=32  10=40
12=48  16=64  20=80  24=96  32=128  40=160  48=192  56=224  64=256
80=320  96=384  120=480  140=560  160=640  180=720  192=768
256=1024  320=1280  360=1440  400=1600  480=1920
```

## Layer 3 — Spacing tokens (use these in designs)

| Token | px | | Token | px |
|---|---|---|---|---|
| spacing-none | 0 | | spacing-4xl | 32 |
| spacing-xxs | 2 | | spacing-5xl | 40 |
| spacing-xs | 4 | | spacing-6xl | 48 |
| spacing-sm | 6 | | spacing-7xl | 64 |
| spacing-md | 8 | | spacing-8xl | 80 |
| spacing-lg | 12 | | spacing-9xl | 96 |
| spacing-xl | 16 | | spacing-10xl | 128 |
| spacing-2xl | 20 | | spacing-11xl | 160 |
| spacing-3xl | 24 | | | |

## Widths

| Token | px | | Token | px |
|---|---|---|---|---|
| width-xxs | 320 | | width-2xl | 1024 |
| width-xs | 384 | | width-3xl | 1280 |
| width-sm | 480 | | width-4xl | 1440 |
| width-md | 560 | | width-5xl | 1600 |
| width-lg | 640 | | width-6xl | 1920 |
| width-xl | 768 | | | |

## Containers & paragraphs (dedicated variables)

| Token | Value |
|---|---|
| container-padding-mobile | 16 |
| container-padding-desktop | 32 |
| container-max-width-desktop | 1280 |
| paragraph-max-width | 720 (45rem) |

## Grid layouts

| Breakpoint | Frame | Columns | Margin/gutter | Content |
|---|---|---|---|---|
| Desktop | 1280 | 12 (auto) | 32 | 1216 |
| Tablet | 768 | 8 (auto) | 32 | 704 |
| Mobile (iPhone) | 375 | 4 (auto) | 16 | 343 |

Container grids inside layouts: 12 / 6 / 5 / 3 / 2 columns (auto).

## The rhythm rule (verified across component captures)

Tightest gaps innermost; loosen as you zoom out.

| Level | Token | px | Example |
|---|---|---|---|
| Inside a control | spacing-sm/md | 6–8 | icon↔text 8; label↔field 6 |
| Between sibling controls | spacing-lg | 12 | filter row |
| Card internal padding | spacing-xl/2xl | 16–20 | filters bar 20×16; metric 20 |
| Between blocks in a card | spacing-xl/2xl | 16–20 | metric gap 20 |
| Between cards / card↔section | spacing-3xl | 24 | metric group; filters↔table |
| Page gutters | spacing-4xl | 32 | container-padding-desktop |

## Worked examples

**Filters bar**
```
Section (Fill, vertical, gap 3xl/24, px 4xl/32)
└─ Filters bar card (padding 2xl×xl / 20×16, gap xl/16)
   └─ Row (gap lg/12): Search sm 280w (label gap sm/6; field pad 12×8,
      icon gap md/8) → dropdowns → [spacer] Clear all
```

**Metric group**
```
Group (Fill×174, horizontal, gap 3xl/24)
└─ Item ×3 (420 Fill, padding 2xl/20, gap 2xl/20)
   ├─ Icon row  └─ Content (gap md/8): label + value row (gap md/8)
```

## Best practices (Untitled UI Notes page)

- 4px **soft** grid: aim for multiples of 4, but text layers and icon
  optics won't always land exactly — that's fine.
- **Optical balance beats mathematical padding:** icon-leading buttons
  trim ~2px from the icon side so they *look* even. Optics win.
- Define the limited set and stay inside it; arbitrary values are how
  systems rot.
- Cap paragraphs at paragraph-max-width (720) regardless of container.
