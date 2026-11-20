# Progress

_Updated by the planner, designer, builder, reviewer and fresh-tester agents after every run._

## Status
| Agent | Last run | Done | In progress / waiting on | Files |
|-------|----------|------|--------------------------|-------|
| planner | | | | |
| designer | | | | |
| builder | 2026-11-21 | All 4 steps built. Real projects adapted. Round 4 fixes applied (M-4, M-5, M-6, L-13 to L-16). Lint, type check, 21 tests and the build pass. Dev server running on http://localhost:3000. | Waiting on the final reviewer pass | components/ui/Button.tsx, components/contact/*, components/layout/Footer.tsx, app/globals.css, build-summary.md |
| reviewer | 2026-11-21 | Round 4: step 4 (Contact, request form and states, Footer, tests, README) PASS WITH NOTES. L-10 to L-12 fixed. 0 Critical, 0 High, 3 Medium (M-4 focus lost while sending, M-5 form cramped at 1024–1279, M-6 input border contrast, a user decision), 5 optional Low. 12 of 12 step 4 buttons verified. Lint, types, 19 tests, build and audit clean. | Waiting on the user's M-6 decision and approval of review-report.md | review-report.md, progress.md, review/shots/review4-* |
| fresh-tester | | | | |

## Next steps
1. Reviewer: final check of the round 4 fixes (M-4 focus while sending, M-5 form at 1024/1280, M-6 input borders, L-13 to L-16).
2. User: add the real phone number to config/company.json, create the Formspree form (owner email) and set `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local` and in Vercel, then deploy (README.md).

## Log
<!-- Newest first -->
### 2026-11-21 — builder (round 4 fixes)
- Done: M-4 (pending submit keeps focus, sr-only status), M-5 (form 2 columns from 1280), M-6 (input-border #8C8C88 on form fields only), L-13 to L-16 (no-wrap phone, footer dot spacing, call card line-height, listbox type-ahead). L-17 skipped.
- Checks: lint, type check, 21 tests and the build pass. Screenshots review/shots/final-*. The dev server was left running.
- Next: final reviewer pass. Then the user adds the phone number and Formspree ID and deploys to Vercel.

### 2026-11-21 — reviewer (round 4)
- Done: reviewed step 4. Verdict PASS WITH NOTES. Contact, form states (intercepted Formspree on a separate production build, port 3100, then stopped and rebuilt clean), Footer and README all checked. The user's dev server on port 3000 was left running. L-10 to L-12 fixed.
- Found: M-4 focus drops to the page while sending/after an error, M-5 form cramped at 1024–1279, M-6 input border 1.41:1 (user decision), 5 optional Low.
- Next: user decides M-6 and approves; the builder applies the fix list; reviewer round 5.

### 2026-11-21 — builder (real projects)
- Done: adapted the code to the 4 real projects in config/projects.json. Null timeline and empty facts hidden, empty results and Screenshots blocks hidden, equal-height 3+1 desktop grid. Filters and dots work with 4 cards.
- Checks: lint, type check, 19 tests and the build pass. Screenshots review/shots/real-projects-*. The dev server was not restarted.
- Next: reviewer re-checks the projects section and the detail pages with real content.

### 2026-11-21 — builder (step 4)
- Done: L-10 to L-12. Built Contact (call card, address, LinkedIn, Google Map with overlays), the Formspree request form with validation, keyboard listbox and sending/success/error states, the Footer on home and detail pages, 19 Vitest tests, and an updated README.
- Checks: lint, type check, tests and build pass. Screenshots step4-*, step4-detail-* and step4-form-* saved. Dev server left running for the user.
- Waiting on: reviewer check of step 4 (spec notes 28–36 in build-summary.md).
- Next: review fixes, then deploy once the phone number and Formspree ID are in.

### 2026-11-20 — reviewer (round 3)
- Done: reviewed step 3. Verdict PASS. Card preview video, filters, carousel dots, detail pages, 404 and the video modal (desktop and mobile, focus trap, Esc, backdrop, close) all work. Lint, types, build and audit are clean.
- Re-checked: L-8 and M-3 fixed.
- Next: builder optionally applies L-10 to L-12, then builds step 4.

### 2026-11-20 — builder (step 3 decisions)
- Done: applied the user's decisions. Cards and the detail block use the 16:9 files everywhere, the mobile modal plays the portrait full video uncropped, and the mobile card video is 276×203 (card 444px, Figma 445).
- Checks: lint, type check and build pass. step3 and step3-detail screenshots re-shot.
- Next: reviewer checks step 3.

### 2026-11-20 — builder (step 3)
- Done: L-8 and M-3 fixes. Built Projects (chips with aria-pressed, 3-column grid, mobile carousel with synced dots, Discuss Your Project), project cards (Invoice System plays real previews, reduced motion respected), config/projects.json and 6 static detail pages with an accessible full-video modal.
- Checks: lint, type check and build pass. Behaviour verified in Edge (filters, dots, modal Esc/backdrop/focus, mobile video files, 404 for unknown slugs).
- Waiting on: reviewer check, plus the user's answers to 3 open questions in build-summary.md.
- Next: step 4 (Contact form, Footer).

### 2026-11-20 — reviewer (round 2)
- Done: reviewed step 2 (About + Services) and re-checked the step 1 fixes. Verdict PASS WITH NOTES. Lint, types, build and audit are clean. No overflow at 320–1440.
- Found: M-3 muted-on-surface contrast (spec colours, user decision), L-8 outlined buttons 3px short in layout.
- Next: builder applies L-8 with step 3. The user decides on M-3.

### 2026-11-20 — builder
- Done: step 1 review fixes (hero stats at 1024/320, menu scroll lock + inert via portal, outside ring on outlined buttons, 14px badge arrow, location from config, 69/81px anchor offset). Built step 2: About (paragraphs, Vision/Mission, values swipe row) and Services (7 cards + CTA tile).
- Checks: lint, type check and build pass. Screenshots match the design slices within 1–2px per card.
- Waiting on: reviewer check of step 2. Spec notes 13–18 in build-summary.md.
- Next: step 3 after the review.

### 2026-11-20 — reviewer
- Done: reviewed step 1 (setup, tokens, components, Header, mobile menu, Hero). Verdict PASS WITH NOTES. Visual match within 1–5px at 1440/390.
- Found: hero highlights break at 1024 (M-1), page scrolls behind the open mobile menu (M-2), 7 Low polish items.
- Waiting on: user approval and decisions on favicon, nav hover and config location.
- Next: builder applies the fix list, then step 2.

### 2026-11-20 — builder
- Done: Next.js 16 + Tailwind 4 setup, all spec tokens, Icon/Button/Tag/Logo/Stat/Eyebrow/Container, sticky Header, accessible Mobile menu, Hero. Lint, type check and build pass.
- Waiting on: reviewer check of step 1. Spec notes are listed in build-summary.md.
- Next: step 2 after the review.
