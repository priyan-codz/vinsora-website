# Build Summary: VINSORA Portfolio Website

_Date: 2026-11-21_ · _Built from: project-brief.md (Figma v2 approved by the client 2026-11-20), design-spec.md (approval confirmed in the build request 2026-11-20)_

## Progress: all 4 steps built
- Step 1: setup, tokens, shared components, Header, Mobile menu, Hero (review round 1: PASS WITH NOTES, fixes applied).
- Step 2: About and Services (review round 2: PASS WITH NOTES, fixes applied).
- Step 3: Projects, project cards with video previews, `config/projects.json`, detail pages with the video modal (review round 3: PASS, Low fixes applied).
- Step 4: Contact (call card, address, LinkedIn, map), the request form with all states and the service listbox, the Footer on every page, tests, README.

## What was built
- Stack: Next.js 16.4.6 (App Router, Turbopack), React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, ESLint 9.39.5 with eslint-config-next 16.4.6, Prettier 3.10.1, Vitest 5.1.1 with Testing Library and jsdom, Playwright 1.65.1 (screenshots only, uses installed Edge).
- Pages:
  - `/`: Header, Hero, About (`#about`), Services (`#services`), Projects (`#projects`), Contact (`#contact`), Footer.
  - `/projects/[slug]`: 6 statically generated pages from `config/projects.json` (unknown slugs return 404), with the same Header and Footer (anchors go to `/#…`).
- Metadata from `config/company.json` `seo` on `/`. "<Project> | VINSORA" plus the summary on detail pages, also in Open Graph. `lang="en"`. Plus Jakarta Sans 400/500/600/800 via `next/font/google`.
- Tokens: every colour, radius and shadow from spec section 1, plus font sizes (with the default line-height and letter-spacing rule built in), line-heights, letter-spacings and widths. Tailwind's default scales are reset, so only tokens can be used. Additions: `muted-on-surface` (user decision M-3), `black` (video chips), `video-end` (video gradient), and widths for the detail summary (760), footer tagline (260) and form privacy text (300).
- Shared components: Icon, IconBox, Button, Tag, Logo, Stat, Eyebrow, SectionHeading, Container, VideoFrame, LinkedInBadge.
- Shared hooks: `lib/use-modal-dialog.ts` (Esc, focus trap, focus return, page scroll lock, background inert) for the mobile menu and the video modal. `lib/use-media-query.ts`.
- Steps 1–3: see the previous review rounds. In short: sticky header with mobile menu, hero, About with values swipe row, 7 services plus the CTA tile, project filters, grid and mobile carousel with dots, cards with real or placeholder previews (reduced motion respected), detail pages with an accessible full-video modal.
- Contact section (step 4):
  - Left column: accent eyebrow, H2, call card, address, LinkedIn row and map.
    - Call card: the phone (`tel:`, or `#contact` while it's a placeholder). Desktop has the lime phone circle. Mobile has a full-width Primary "Call Now".
    - Address: the 3 config lines exactly as written, in an `<address>`.
    - LinkedIn row: the whole row is a link, new tab, `rel="noopener noreferrer"`.
    - Map: Google Maps iframe from `mapEmbedUrl` (lazy, titled "VINSORA location map") with the label card and the "Open in Google Maps" pill (Maps search of `address.full`, new tab).
  - Right column: the request form card.
- Request form (`components/contact/RequestForm.tsx`):
  - Fields: Full name, Email, Phone, Service needed, Project details, with the spec's placeholders. Desktop has 2 fields per row and the privacy text left of the button. Mobile is stacked with a full-width button.
  - Service needed: the 7 config service titles plus "Not sure yet", in a custom select-only combobox. Its open state matches frame 03: chevron up, 2px ink border, a list with the dropdown shadow, and the selected row with surface background, SemiBold text and a tick.
    - Keyboard: ArrowUp/ArrowDown open and move, Enter and Space select, Home and End jump, Esc closes. Clicking outside closes it.
    - ARIA: `aria-activedescendant`, `aria-selected`, `aria-required`, `aria-invalid`.
  - Validation on blur and on submit. "Please enter a valid email address." for the email, "Please fill in this field." for the other required fields. An error shows as a 2px error border plus helper text, and the first invalid field gets focus on submit.
  - Sends JSON to `https://formspree.io/f/${NEXT_PUBLIC_FORMSPREE_ID}` with `Accept: application/json`, `_subject` "New request: <service> — <name>" and the `_gotcha` honeypot. 15s timeout.
  - Sending: "Sending…", disabled, 60% opacity, fields stay filled.
  - Success replaces the form: tick circle, "Thanks, <first name>! Your request is in.", "Our team will reply within 1 business day with next steps." (no "copy" sentence, user decision), divider, "Need to talk sooner? Call <phone>", Secondary "Send Another Request" (resets and focuses Full name). Focus moves to the success heading.
  - Error: a `role="alert"` banner above the fields, and the button label becomes "Try Again".
  - Missing `NEXT_PUBLIC_FORMSPREE_ID`: shows the error state without a network call, plus a console warning in development only.
- Footer (homepage and detail pages):
  - Brand column: Logo, tagline from config, dark LinkedIn circle (new tab).
  - Columns: Company (anchors), Services (the 7 short type labels, all to `#services`), Contact (phone link plus the 3 address lines).
  - Bottom row: "© 2026 VINSORA. All rights reserved." and "Privacy Policy · Terms" (plain text).
  - Mobile: the columns wrap 163 / 163 / full width, and the bottom row stacks.
- Client JS is limited to: MobileMenu, ProjectsBrowser, PreviewVideo, VideoModal, RequestForm (with ServiceSelect).

## Button coverage
| Page | Button | Action implemented | File |
|------|--------|--------------------|------|
| Header | About / Services / Projects / Contact | Smooth scroll (`/#…` on detail pages) | components/layout/Header.tsx |
| Header | Phone / mobile call button | `tel:` (placeholder → contact anchor) | components/layout/Header.tsx |
| Header | Start a Project | `#contact` / `/#contact` | components/layout/Header.tsx |
| Header (mobile) | Menu / Close / Esc / links / Start a Project / Call | Open, close, navigate | components/layout/MobileMenu.tsx |
| Hero | Start a Project / View Our Work | `#contact` / `#projects` | components/sections/Hero.tsx |
| Services | Talk to us / Talk to Us | `#contact` | components/sections/services/ServiceCtaTile.tsx |
| Projects | Filter chips | Filter by type, `aria-pressed` | components/projects/ProjectsBrowser.tsx |
| Projects | Project card | `/projects/<slug>` | components/projects/ProjectCard.tsx |
| Projects | Discuss Your Project | `#contact` | components/sections/Projects.tsx |
| Detail | All projects / Start a Similar Project / Visit Live Project (hidden, liveUrl null) | `/#projects` / `/#contact` / liveUrl in a new tab | components/project-detail/DetailHero.tsx |
| Detail | Video block, modal Close / Esc / backdrop | Open and close the full video modal | components/project-detail/VideoModal.tsx |
| Detail CTA | Start a Project / Call Now / Call <phone> | `/#contact` / `tel:` (placeholder → `/#contact`) | components/project-detail/DetailCta.tsx |
| Contact | Call card phone, Call Now (mobile) | `tel:` (placeholder → `#contact`) | components/contact/CallCard.tsx |
| Contact | LinkedIn row | Config LinkedIn URL, new tab | components/contact/ContactDetails.tsx |
| Contact | Open in Google Maps | Maps search of the address, new tab | components/contact/MapCard.tsx |
| Contact | Send Request | Validate, then submit to Formspree | components/contact/RequestForm.tsx |
| Contact | Try Again | Resubmit | components/contact/RequestForm.tsx |
| Contact | Send Another Request | Reset the form | components/contact/FormStatusViews.tsx |
| Footer | LinkedIn circle, Company / Services links, phone | New tab / anchors / `tel:` (placeholder → contact anchor) | components/layout/Footer.tsx |

## Project structure
```
app/                          layout.tsx, page.tsx, globals.css (tokens), projects/[slug]/page.tsx
components/ui/                Icon, IconBox, Button, Tag, Logo, Stat, Eyebrow, SectionHeading, Container, VideoFrame, LinkedInBadge
components/layout/            Header, MobileMenu, Footer
components/sections/          Hero, About, Services, Projects, Contact (+ about/, services/)
components/projects/          ProjectCard, PreviewVideo, ProjectsBrowser
components/project-detail/    DetailHero, DetailVideo, VideoModal, DetailOverview, DetailFeatures, DetailResults, DetailCta
components/contact/           CallCard, ContactDetails, MapCard, RequestForm, TextField, ServiceSelect, FormStatusViews, use-request-form, field-styles (+ RequestForm.test.tsx)
config/projects.json          projects and filter types (company.json is read only)
lib/                          company, projects, phone, navigation, env, request-form, use-media-query, use-modal-dialog (+ phone.test.ts, request-form.test.ts)
scripts/                      shoot.mjs
vitest.config.mts             test setup (jsdom, @ alias)
```

## Environment variables needed
| Variable | Used for | Required? |
|----------|----------|-----------|
| NEXT_PUBLIC_FORMSPREE_ID | Request form submissions (Formspree form ID; the owner email is set in Formspree) | Yes, before the form goes live |

(Values go in `.env.local` locally and in Vercel's Environment Variables. See `.env.example` and README.md. Never share them in chat.) `lib/env.ts` is the only place that reads it.

## How to run
1. Copy `.env.example` to `.env.local` and set the Formspree form ID.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000
4. `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`
5. Deploy: import the repo in Vercel and add `NEXT_PUBLIC_FORMSPREE_ID` (README.md has the full steps, plus where to drop videos).

## Checks run (step 4)
| Check | Result |
|-------|--------|
| Format (Prettier) | Pass |
| Lint (`npm run lint`) | Pass, 0 errors, 0 warnings |
| Type check (`npm run typecheck`) | Pass |
| Tests (`npm test`) | Pass, 21 tests in 3 files (19 in step 4, plus 2 in round 4). `lib/request-form.test.ts`: validation messages, payload and `_subject`, Formspree request (endpoint, Accept, JSON), error status, network failure, missing ID. `lib/phone.test.ts`: placeholder display and links, `tel:` from the number, `phoneLink` override. `components/contact/RequestForm.test.tsx`: blur validation, submit errors with no request sent, keyboard listbox, sending → success (first name, no "copy" sentence, focus, payload) → reset, error banner + Try Again, missing ID. |
| Build (`npm run build`) | Pass. `/` static, 6 detail pages SSG |
| Screenshots | `review/shots/step4-desktop.png`, `step4-mobile.png`, `step4-detail-desktop.png`, `step4-detail-mobile.png` (invoice-system) |
| Form state shots | `review/shots/step4-form-validation-desktop.png`, `-dropdown-desktop`, `-sending-desktop`, `-success-desktop`, `-error-desktop`, `-success-mobile`, `-error-mobile`. Formspree was intercepted in Playwright (held for sending, 200 for success, 500 or aborted for error). The dev server ran with a test form ID passed in the process environment only; no `.env.local` was created. |
| Visual | Contact matches `desktop-part5/6` and `mobile-part5/6`: same wraps, form card 620px tall (Figma 620), the same overlays and stacking. Footer 436px desktop (Figma 429) and 722px mobile (Figma 717); the rest is the 130–135% link line-height rounding. The success, error and dropdown states match frame 03. |
| Behaviour (Playwright, Edge) | Empty submit shows 4 errors and focuses Full name. Tab reaches the combobox, ArrowDown opens it, Enter selects, Esc closes. Sending is disabled at 0.6 opacity. The request has `Accept: application/json` and the right body. Success focuses its heading. Reset clears the form and focuses Full name. A 500 or network failure gives the banner and Try Again. Contact and footer links (new tab with `noopener noreferrer`, placeholder phone → `#contact`) are correct. No horizontal scroll at 320 or 1024. The only console error left is `/favicon.ico` (no favicon, user decision). |

## Fixes applied (round 4)
| Finding | What changed | File |
|---|---|---|
| M-4 | New `isPending` prop on Button: `aria-disabled="true"`, `opacity-60 cursor-not-allowed`, no `disabled` attribute and no hover, so keyboard and screen reader focus stays on the submit button. The form uses it while sending (the `isSending` guard still blocks double submits), and an sr-only `role="status"` line reads "Sending your request…". New test: focus stays on the button from sending through to the error. | components/ui/Button.tsx, components/contact/RequestForm.tsx, components/contact/RequestForm.test.tsx |
| M-5 | The form's 2-column layout (fields, textarea span, footer row, privacy width) now starts at `xl` (1280). From 1024 to 1279 it is stacked with an auto-width button. 1280 and 1440 are unchanged (`review/shots/final-form-1024/1280/1440.png`). | components/contact/RequestForm.tsx |
| M-6 | User decision: new token `input-border` #8C8C88 (3.38:1), used only for form field borders. Focus (ink) and error borders are unchanged, and the rest of the site keeps `border` #D9D9D6. | app/globals.css, components/contact/field-styles.ts |
| L-13 | The phone stays on one line (`whitespace-nowrap`) in the success and error messages | components/contact/FormStatusViews.tsx |
| L-14 | "Privacy Policy · Terms": 8px each side of the dot, and the dot is `aria-hidden` | components/layout/Footer.tsx |
| L-15 | `leading-120` on "Call us directly". The desktop call card is now 104px (Figma 104). | components/contact/CallCard.tsx |
| L-16 | Type-to-jump in the service listbox: a letter opens the list and moves to the next option starting with it (wraps around). New test. | components/contact/ServiceSelect.tsx, components/contact/RequestForm.test.tsx |
| L-17 | Skipped (coordinator) | — |

Checks after round 4: lint 0 problems, type check pass, 21 tests pass, build pass (4 project pages). Screenshots `review/shots/final-desktop.png` and `final-mobile.png`. The dev server was left running.

## Fixes applied (round 3)
| Finding | What changed | File |
|---|---|---|
| L-10 | Outlined full-width buttons get `mx-[1.5px] w-[calc(100%-3px)]` (reset with `lg:mx-0 lg:w-auto` for `fullOnMobile`), so the outside ring stays inside the 350px column | components/ui/Button.tsx |
| L-11 | `-mt-3 lg:mt-0` on the Projects CTA wrapper (12px gap on mobile) | components/sections/Projects.tsx |
| L-12 | Invoice System `detail.duration` is now "0:28" | config/projects.json |

## Fixes applied (rounds 1–2) and user decisions (step 3)
- Round 1: M-1/L-2 hero stats at 1024, M-2 menu scroll lock and inert, L-1 outside ring, L-3 14px badge arrow, L-4 320px, L-7 location from config, 69/81px anchor offset.
- Round 2: L-8 outlined buttons 47px in layout, M-3 `muted-on-surface` for muted text on surface.
- Step 3 decisions: 16:9 files for cards and the detail block (portrait `full-mobile.mp4` only in the mobile modal), mobile card video 276×203, Visit Live Project hidden while `liveUrl` is null.

## Spec notes, assumptions & deviations
(No code comments are allowed in this project, so all spec notes are listed here.)
1. Tailwind v4: tokens are in the `@theme` block of `app/globals.css`, with no `tailwind.config.ts`.
2. Hero value line letter-spacing 0, and 3. hero pill line-height 120%, to match the screenshot (confirmed in review).
4. Location text comes from `config/company.json` `location`. The "7" highlight is the number of services.
5. Side padding from 1024 is 40px with content capped at 1200 (120px at 1440). 6. Anchor offset 69/81px.
7. White nav hover (approved). 8. Focus ring: lime by default, ink in light sections, including the white form card inside the dark Contact section (nested `data-theme` rules). 9. The logo is not a link.
10. TypeScript 6 / ESLint 9 for plugin compatibility. 11. `devIndicators: false`, `agentRules: false`. 12. The phone helper uses `phoneLink` when set.
13–18. Step 2 notes (Vision → Mission gap 20 on mobile, "Talk to us" line-height 120%, mobile tracking, About H2 from config, focusable swipe rows, mobile service cards about 1px shorter): confirmed in review.
19–27. Step 3 notes (type labels once in `types`, empty-filter message, no chips over real footage, chip line-height 120%, placeholder detail content and clients, tint gradient on the detail placeholder, wrapping facts, modal close button and "Video coming soon" style): accepted by the user.
28. **Map label "Malumichampatti, Coimbatore"** isn't a config field. It's built from config: the last part of address line 2 plus `location.city` (`getMapAreaLabel` in `lib/company.ts`). Adding `location.area` to `company.json` would make it explicit.
29. **Form title sizes:** 28px ExtraBold on desktop (measured, the same as the success title) and 24px on mobile (spec). The desktop subtitle adds "We reply within 1 business day." as in the Figma desktop frame. Mobile shows only "Fields marked * are required." (spec).
30. **The empty email** shows "Please enter a valid email address." (the spec's email helper) rather than "Please fill in this field."
31. **Error banner placement:** below the form title and subtitle, directly above the fields.
32. **Phone in the success and error messages** is plain text, not a link. While the number is a placeholder, a link would only jump to the section the visitor is already in. The call card, header and footer phone links already cover calling.
33. **Selected service in the trigger** is truncated to one line with an ellipsis. In the 2-column desktop layout the trigger is about 270px wide, and long titles ("Website Design & Development") would wrap to two lines. Options in the open list wrap normally.
34. **Footer year** is computed at build time (`new Date().getFullYear()`), so it reads "2026" now and updates on the next build.
35. **Field focus look:** a 1px border plus a 1px inset ring in ink (and error colour for errors) gives the spec's 2px border without shifting the text. The global focus outline is turned off on fields because the border is their focus indicator.
36. **Form request timeout** is 15s. On timeout the error state shows.

## Real projects (user decision, 2026-11-21)
`config/projects.json` was rewritten by the coordinator with 4 real projects: Invoice System (desktop-apps), IronForge Fitness (`ironforge`), Speedway Website (`kari-motors`) and UrbanBites Cafe (`urbanbites`). All have videos. The placeholder projects are gone. Code changes:
| Change | File |
|---|---|
| `facts.timeline` is `string \| null`. Empty facts are hidden, and the desktop facts row uses as many equal columns as there are facts (3 now, 384px each). Mobile keeps the 163px 2-up wrap. | lib/projects.ts, components/project-detail/DetailOverview.tsx |
| The results row is hidden when `results` is empty. Tech stack stays. | components/project-detail/DetailResults.tsx |
| The Screenshots block is hidden when `screenshots` is empty and shows the listed images otherwise. The placeholder tiles are removed (user decision). | components/project-detail/DetailResults.tsx |
| Desktop grid: equal row heights (`lg:auto-rows-fr`), so the lone 4th card is the same size (all 384×421) and left-aligned under the first. | components/projects/ProjectsBrowser.tsx |

Checked against the running dev server: 4 cards, each playing its own `preview.mp4`. Filters: Desktop Apps → 1 card (dots hidden), Websites → 3, Automation → the empty message, All → 4. Mobile: 4 dots that follow the scroll. `generateStaticParams` builds `/projects/invoice-system`, `/ironforge`, `/kari-motors` and `/urbanbites`. No tests referenced the old slugs. Lint, type check, 19 tests and the build pass. Screenshots: `review/shots/real-projects-*.png`.

## Not built / known gaps
- Phone number and owner email are still placeholders (user to provide). The owner email goes into Formspree, not the code.
- No favicon (user decision).
- The Google Maps iframe can't be checked in headless screenshots (lazy third-party embed). The `bg-map` fallback colour shows until it loads.

## For the reviewer
- Compare `review/shots/step4-*.png` with `design/parts/desktop-part5/6.png`, `mobile-part5/6.png` and `design/03-states.png`.
- Check the combobox in `components/contact/ServiceSelect.tsx` (keyboard, ARIA), the form flow in `use-request-form.ts` and `lib/request-form.ts`, and the tests.
- Spec notes 28–36 are new in step 4.
