# Component: Input field

Source: Untitled UI kit → Inputs page (captured 2026-07-09).

## Anatomy (top→bottom, gap 6)

1. Label — Text sm/Medium text-secondary; required `*` in text-brand-tertiary
   or text-error; optional help icon (?) fg-quaternary
2. Field container — radius-md (8), 1px border-primary, bg-primary,
   shadow-xs; padding 12×8; internal gap 8 (leading icon ↔ text)
3. Hint — Text sm Regular text-tertiary ("This is a hint text to help user.")

## States

| State | Border | Notes |
|---|---|---|
| Placeholder | border-primary | text-placeholder |
| Filled | border-primary | text-primary |
| Focused | border-brand + focus ring | fill unchanged |
| Disabled | border-secondary | bg-secondary, text-quaternary |
| Destructive | border-error | hint switches to text-error-primary |

## Variant matrix

`Input field / {sm|md|lg} / {Type} / Destructive={T|F} / State={...}`
Types: Default · Search · Tags inner · Tags outer · Trailing dropdown ·
Payment input · Number counter (+vertical) · Verification code · URL ·
Textarea (320×180 @ md) · File upload (SVG/PNG/JPG/GIF hint, Browse button,
"Upload failed. Please try again." error).

## GPG usage decisions

- Tag inputs: prefer **Tags outer** (chips wrap below field; stable field
  height, scannable in dense views) for candidate skills/sources.
- Trailing dropdown → inline stage selector (Sourced→Shortlisted→Submitted).
- URL type → LinkedIn/portfolio fields. File upload → CV upload.
- Search type → see filters-bar.md (sm, 280w, label on, everything else off).
