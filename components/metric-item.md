# Component: Metric item

Source: Untitled UI kit → Application components → Metric item
(captured 2026-07-09).

## Structure (default / Icon 03 type)

```
Metric group (Fill × 174, horizontal, gap 24)
└─ Metric item (420 Fill × Hug; padding 20; vertical gap 20)
   card recipe: bg-primary · 1px border-secondary · radius-xl · shadow-xs
   ├─ Header row: Featured icon (lg, Gray, Modern, swappable) | dots menu
   └─ Content (gap 8):
      Label   Text sm/Semibold  text-tertiary
      Row (gap 8):
        Value  Display sm/Semibold (30/38)  text-primary
        _Change: Trend=Positive|Negative
          Positive: ↗ + text-success-primary / fg-success-secondary
          Negative: ↘ + text-error-primary / fg-error-secondary
          suffix "vs last month" text-tertiary
```

## Compact variant (evidenced in dashboard captures)

No icon header; value + trend **badge** (bordered pill, ↗ 12%) on one row.
Use where vertical space is tight (mobile, dense dashboards).

## Props

Type = Icon 01..03 | Compact; Breakpoint; Dropdown icon on/off;
Featured icon on/off; _Change: Type, Trend=Positive/Negative.

## GPG usage

Longlist stat cards: Sourced / Shortlisted / Submitted counts.
Trend slot reserved for "vs last week" even before wired — layout must not
reflow when it lands. Trend colour is ALWAYS driven by the Trend prop →
semantic success/error tokens, never hand-picked.
