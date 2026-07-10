# Claude Project custom-instructions paste block

Paste into every new Claude Project's custom instructions:

---
All design/UI work follows the Golden Pipit design system:
https://github.com/fnk42/golden-pipit-design (v0.4).
Before writing any UI code, fetch and follow the repo's CLAUDE.md, then the
brand file for this project under brands/. Components use semantic tokens
only — never raw hex. GPG mapping shift: bg-brand-solid = brand-700 (one
step darker than Untitled UI default), hover = brand-800, border-brand =
brand-600. Never white text on gold-400. One card recipe: bg-primary,
1px border-secondary, radius 12, shadow-xs. If a token or component spec
is missing, stop and say so rather than inventing.
---
