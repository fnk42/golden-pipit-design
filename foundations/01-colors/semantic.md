# 01c — Semantic color variables (Layer 3)

Source: Untitled UI Foundations → Color variables.
**This is the only layer components may reference.**

Four categories: `text-` `border-` `fg-` (non-text foreground: icons,
arrows, progress) `bg-`. Every token is a light/dark pair.

## Text color

| Token | Light | Dark | Usage |
|---|---|---|---|
| text-primary | neutral-900 | neutral-50 | Primary text, page headings |
| text-primary_on-brand | white | neutral-50 | Primary text on solid brand backgrounds |
| text-secondary | neutral-700 | neutral-300 | Labels, section headings |
| text-secondary_hover | neutral-800 | neutral-200 | Secondary text on hover |
| text-secondary_on-brand | brand-200 | neutral-300 | Secondary text on solid brand bg |
| text-tertiary | neutral-600 | neutral-400 | Supporting text, paragraph text |
| text-tertiary_hover | neutral-700 | neutral-300 | Tertiary text on hover |
| text-tertiary_on-brand | brand-200 | neutral-300 | Tertiary text on brand bg |
| text-quaternary | neutral-500 | neutral-400 | Subtle low-contrast text (footer columns) |
| text-quaternary_on-brand | brand-300 | neutral-400 | Quaternary on brand bg (footers) |
| text-white | white | white | Always-white text |
| text-placeholder | neutral-500 | neutral-400 | Input placeholders (neutral-400 acceptable; 500 is more accessible) |
| text-brand-primary | brand-900 | neutral-50 | Brand headings (pricing headers) |
| text-brand-secondary | brand-700 | neutral-300 | Brand buttons, accents, subheadings |
| text-brand-secondary_hover | brand-800 | neutral-200 | Brand secondary hover |
| text-brand-tertiary | brand-600 | neutral-400 | Lighter accented text (metric numbers) |
| text-brand-tertiary_alt | brand-600 | neutral-50 | Alt that is lighter in dark mode (link buttons) |
| text-error-primary | red-600 | red-400 | Error state text (input errors) |
| text-warning-primary | yellow-600 | yellow-400 | Warning state text |
| text-success-primary | green-600 | green-400 | Success state text |

## Border color

| Token | Light | Dark | Usage |
|---|---|---|---|
| border-primary | neutral-300 | neutral-700 | High contrast: input fields, button groups, checkboxes |
| border-secondary | neutral-200 | neutral-800 | Medium contrast — the DEFAULT for most components: cards, file uploaders, tables, dividers |
| border-secondary_alt | #000000 10% | neutral-800 | Alpha alternative; floating menus (dropdowns, notifications) |
| border-tertiary | neutral-100 | neutral-800 | Very subtle dividers, chart axes |
| border-brand | brand-500 | brand-400 | Active/focus states (input focus ring) |
| border-brand_alt | brand-600 | neutral-700 | Brand border that grays out in dark mode (banners, footers) |
| border-error | red-500 | red-400 | Error borders (inputs, file uploaders) |
| border-error_subtle | red-300 | red-500 | Lower-contrast error alternative |

## Foreground color (fg-) — icons, arrows, progress

| Token | Light | Dark | Usage |
|---|---|---|---|
| fg-primary | neutral-900 | white | Highest contrast icons |
| fg-secondary | neutral-700 | neutral-300 | High contrast icons |
| fg-secondary_hover | neutral-800 | neutral-200 | |
| fg-tertiary | neutral-600 | neutral-400 | Medium contrast icons |
| fg-tertiary_hover | neutral-700 | neutral-300 | |
| fg-quaternary | neutral-400 | neutral-500 | Low contrast: help icons, input icons |
| fg-quaternary_hover | neutral-500 | neutral-400 | |
| fg-white | white | white | Always-white foreground |
| fg-brand-primary | brand-600 | brand-500 | Featured icons, progress bars |
| fg-brand-primary_alt | brand-600 | neutral-300 | Grays out in dark mode (active horizontal tabs) |
| fg-brand-secondary | brand-500 | brand-500 | Marketing accents/arrows |
| fg-brand-secondary_alt | brand-500 | neutral-600 | Grays out in dark mode |
| fg-error-primary | red-600 | red-500 | Error icons (featured icons) |
| fg-error-secondary | red-500 | red-400 | Error input icons, negative metric charts |
| fg-warning-primary | yellow-600 | yellow-500 | |
| fg-warning-secondary | yellow-500 | yellow-400 | |
| fg-success-primary | green-600 | green-500 | Success featured icons |
| fg-success-secondary | green-500 | green-400 | Button dots, online dots, positive metric trends |

## Background color

| Token | Light | Dark | Usage |
|---|---|---|---|
| bg-primary | white | neutral-950 | THE primary background, all layouts/components |
| bg-primary_alt | white | neutral-900 | Switches to bg-secondary in dark mode |
| bg-primary_hover | neutral-50 | neutral-800 | Default hover for white-bg components (select items) |
| bg-primary-solid | neutral-950 | neutral-900 | Primary DARK background (tooltips); bg-tertiary in dark |
| bg-secondary | neutral-50 | neutral-900 | Contrast vs white (website sections) |
| bg-secondary_alt | neutral-50 | neutral-950 | Switches to bg-primary in dark (border-style horizontal tabs) |
| bg-secondary_hover | neutral-100 | neutral-800 | Hover for neutral-50 components (nav items, date pickers) |
| bg-secondary-solid | neutral-600 | neutral-600 | Featured icons |
| bg-tertiary | neutral-100 | neutral-800 | Contrast against light backgrounds (toggles) |
| bg-quaternary | neutral-200 | neutral-700 | Contrast against light backgrounds (sliders, progress) |
| bg-overlay | neutral-950 | neutral-800 | Modal overlays |
| bg-brand-primary | brand-50 | brand-500 | Primary brand bg (check icons) |
| bg-brand-primary_alt | brand-50 | neutral-800 | bg-secondary in dark (active horizontal tabs) |
| bg-brand-secondary | brand-100 | brand-600 | Featured icons |
| bg-brand-solid | brand-600 | brand-600 | Solid brand bg (toggles, messages) |
| bg-brand-solid_hover | brand-700 | brand-500 | Solid brand hover (toggles) |
| bg-brand-section | brand-800 | neutral-800 | Website brand sections (CTA, testimonials); bg-secondary in dark |
| bg-brand-section_subtle | brand-700 | neutral-950 | Alt for contrast (FAQ sections); bg-primary in dark |
| bg-error-primary | red-50 | red-950 | Error state bg (buttons) |
| bg-error-secondary | red-100 | red-600 | Featured icons |
| bg-error-solid | red-600 | red-600 | Solid error bg (buttons, featured icons, metric items) |
| bg-error-solid_hover | red-700 | red-500 | Solid error hover (buttons) |
| bg-warning-primary | yellow-50 | yellow-950 | |
| bg-warning-secondary | yellow-100 | yellow-600 | Featured icons |
| bg-warning-solid | yellow-600 | yellow-600 | Featured icons |
| bg-success-primary | green-50 | green-950 | |
| bg-success-secondary | green-100 | green-600 | Featured icons |
| bg-success-solid | green-600 | green-600 | Featured icons, metric items |

## Gradients

⏳ Pending capture upload. Add as `gradients.md` alongside this file.
