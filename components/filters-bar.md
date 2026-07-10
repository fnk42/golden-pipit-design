# Component: Filters bar

Source: Untitled UI kit → Application components → Filters bar
(captured 2026-07-09). THE standard list-view header for all GPG apps.

## Structure

```
Section (Fill, vertical, gap 24, px 32)          ← shared with table
└─ Filters bar card (Fill × Hug ~94; padding 20×16; gap 16)
   card recipe: bg-primary · 1px border-secondary · radius-xl · shadow-xs
   └─ Row (Fill × Hug ~62, horizontal, gap 12)
      ├─ Search input (sm, Type=Search, Label=on, 280w)
      ├─ 1–3 filter dropdowns (labelled, sm)
      └─ [spacer] Clear all — tertiary/link button, right-aligned
```

## Props

Type = Dropdowns | Search-only | …; Breakpoint = Desktop | Mobile.
Mobile: stacks vertically, search full-width, gaps tighten to 8–12.

## Behaviour

- Clear all resets every filter AND the search text in one click.
- Filter state should be URL-serialised (shareable filtered views).

## GPG applications

- Longlist: candidate list (search + stage + source + Clear all)
- CourtPay: houses/payments (search + CycleSelector + status)
- Apply Hub: role listings (search + department + status)
