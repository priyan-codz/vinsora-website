# Agency Name – Portfolio Website (Draft)

Figma file: https://www.figma.com/design/2S6iJPdRKwXiJiemyeNOxJ

## Brief
- Web & app development agency portfolio, first draft for client approval
- Placeholder brand "Agency Name", neutral palette + one accent, Inter
- Frames: Homepage desktop 1440, Homepage mobile 390, Project detail 1440
- 8px grid, auto layout, reusable components (buttons, cards, form fields)

## Design choices
| # | Question | Options | Choice |
|---|----------|---------|--------|
| 1 | Colour palette | A Ink & Electric Blue · B Warm Stone & Coral · C Graphite & Lime | **C — Graphite & Lime** (bg #FFFFFF, surface #F2F2F0, text #111111, muted #737373, accent #B6F23A) |
| 2 | Font pairing | A Inter only · B Space Grotesk + Inter · C Plus Jakarta Sans | **C — Plus Jakarta Sans** (ExtraBold headings, Regular body) |
| 3 | Hero layout | A Centered statement · B Split text + visual · C Bold dark hero | **C — Bold dark hero** (graphite bg, oversized headline with lime highlight, CTAs + trust stats row) |
| 4 | Project card style | A Clean bordered card · B Image-first, no box · C Dark card, lime accents | **C — Dark card, lime accents** (graphite #111 card, lime play button + View Details link) |
| 5 | Button style | A Soft rounded 8px · B Pill with arrow badge · C Sharp with offset shadow (see exports/Q5-button-style.png) | **B — Pill with arrow badge** (fully rounded, 28px round arrow badge; primary lime + dark badge, secondary outline) |

## Status
- 2026-11-20: Hit the Figma MCP limit for a Starter plan View seat (20 calls/month). The Q4 board was created but not checked visually.

## Build spec (all choices locked 2026-11-20)
- Colours: bg #FFFFFF · surface #F2F2F0 · text #111111 · muted #737373 · accent #B6F23A (dark text on lime) · dark sections #111111
- Type: Plus Jakarta Sans. Headlines ExtraBold (72 / 56 / 40 / 32, -2% tracking, 105–110% line height). Body Regular 18 / 16 / 14 at 150%. Labels SemiBold.
- Grid: 8px spacing; desktop 1440 with a 1200 content width (120 side padding); mobile 390 with 20 side padding
- Hero: graphite full-bleed, oversized left-aligned headline with lime highlight, value line, Start a Project + View Our Work pills, trust stats row
- Project cards: dark #111 card, 20 radius, video thumbnail with lime play button + duration, title, description, tech tags, lime "View Details →"
- Buttons: pill (999 radius), arrow badge; variants Primary / Secondary / on-dark; hover darker lime #A3DE22
- Components to build: Button (variants), Project Card, Service Card (icon), Stat, Form Field (text / select / textarea), Tag, Nav header, Footer
- Frames: Homepage 1440, Homepage 390, Project Detail 1440
