# 02 — Typography

Status: ✅ Verified against Untitled UI Foundations → Typography
(captured 2026-07-09).

## Typeface

- Untitled UI ships on **Inter**; GPG rule: **Geist** preferred, **Inter**
  alternative (use Inter in Lovable). Clean geometric sans, "nothing curly."
- Weights: Regular 400 · Medium 500 · Semibold 600 · Bold 700.
- Open question (tracked): CourtPay Fraunces headings retro-fit.

## Scale — Display

| Style | Size / Line | Tracking |
|---|---|---|
| Display 2xl | 72 / 90 (4.5/5.625rem) | -2% |
| Display xl | 60 / 72 | -2% |
| Display lg | 48 / 60 | -2% |
| Display md | 36 / 44 | -2% |
| Display sm | 30 / 38 | 0 |
| Display xs | 24 / 32 | 0 |

## Scale — Text

| Style | Size / Line |
|---|---|
| Text xl | 20 / 30 |
| Text lg | 18 / 28 |
| Text md | 16 / 24 |
| Text sm | 14 / 20 |
| Text xs | 12 / 18 |

Every style ships in all four weights. Tracking -2% applies to Display
md and larger only.

## Line length

Paragraph max-width: **720px (45rem)** — the `paragraph-max-width`
variable. Ideal line length 45–85 characters; never let body copy run the
full container.

## Pairing rules (from captures)

- **Metric pattern:** label Text sm/Semibold `text-tertiary` over value
  Display sm/Semibold `text-primary`. The steep 14→30 jump with the
  contrast drop on the label is the signature; never flatten it.
- Page titles: Display xs–sm/Semibold. Card titles: Text lg–md/Semibold.
- Table cells: Text sm; primary cell `text-primary`, secondary meta
  (emails) `text-tertiary`. Labels: Text sm/Medium `text-secondary`.
- Hint/help: Text sm Regular `text-tertiary`. Buttons: Text sm–md/Semibold.
