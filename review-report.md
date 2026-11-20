# Review Report: VINSORA Portfolio Website (step by step)

_Status: DRAFT, awaiting approval_ · _Date: 2026-11-21_ · _Latest: Round 4 (step 4 review + round 3 re-check)_
_Reviewed against: design-spec.md (approved 2026-11-20), project-brief.md (Figma v2 approved 2026-11-20), build-summary.md (2026-11-21, step 4, notes 28–36)_
_Newest round first. Rounds 3, 2 and 1 are kept below for history._

---

# Round 4: Step 4 (Contact, request form and states, Footer, tests, README) and round 3 re-check

_Scope: the Contact section (call card, address, LinkedIn row, Google Map with overlays), the request form (custom service listbox, validation, Formspree submit, Sending / Success / Error / missing-ID states), the Footer on `/` and `/projects/[slug]`, the Vitest suite and the README. Re-checked L-10 to L-12._
_Project content in `config/projects.json` was not reviewed (it is changing to 4 real projects, and the build already has the 4 new slugs)._

## Verdict (step 4): PASS WITH NOTES

Step 4 matches Figma closely at 1440 and 390. The form card is exactly 636×620 on desktop and 350×814 on mobile, as in Figma. Every step 4 action in spec section 9 works, and all three round 3 Low fixes are confirmed. Lint, types, Prettier, the 19 tests, the production build and the audit are all clean. There are no Critical or High findings. Three Medium items remain. Focus is lost while sending and after an error (M-4). The form is cramped between 1024 and 1279px (M-5). The spec's input border colour fails non-text contrast (M-6, a user decision). There are also five optional Low items.

| Critical | High | Medium | Low |
|----------|------|--------|-----|
| 0 | 0 | 3 | 5 (optional) |

## Checks run (round 4)
| Check | Command | Result |
|-------|---------|--------|
| Format | `npx prettier --check app components lib scripts` | Pass |
| Lint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Type check | `npm run typecheck` | Pass |
| Tests | `npm test` | 19 passed, 0 failed (3 files) |
| Build | `npx next build` | Pass. `/` static, the 4 detail pages SSG. Next 16 keeps dev output in `.next/dev`, so the build ran beside the user's dev server without stopping it (port 3000 answered 200 before and after). |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| No comments rule | grep for `//`, `/*`, `{/*`, `<!--` in app, components, lib, scripts and configs | None found |
| Secrets | grep for key/token/secret patterns, `.env*` files | None. Only `.env.example` exists (no `.env.local`). `.env` and `.env*.local` are git-ignored. The project is not a git repo, so there is no history to check. |
| Form states | Playwright (Edge) on a production build served on port 3100, with a dummy form ID in the process environment only, and Formspree intercepted (held / 200 / 500 / aborted / never answered) | All states shown as specified. See "Behaviour verified". Afterwards the port-3100 server was stopped and `.next` was rebuilt without the dummy ID (grep confirms it's gone). |
| Missing form ID | Playwright on the running dev server (it has no ID) | Error banner and "Try Again", 0 requests to Formspree, and one dev-only console warning naming the variable (no value) |
| Screenshots | `npm run shoot` plus element crops | `review/shots/review4-*.png` (desktop/mobile parts 5–6, form validation/dropdown/sending/error/success at 1440 and 390, contact and footer at 320/768/1024/1280, invoice-system detail) |
| Responsive | Playwright at 320 / 768 / 1024 / 1280 | `scrollWidth` = viewport at all four, and nothing in Contact or Footer runs past the right edge. Layout is clean at 320, 768 and 1280. At 1024 the form is cramped (M-5). |
| Console | Playwright, home and detail | Only `404 /favicon.ico` (no favicon, user decision). The 500 and `ERR_FAILED` lines appear only in the runs where I forced those errors. |
| Map lazy-load | Playwright request log | 0 Google Maps requests at page load. They start only after scrolling to Contact. |
| Client JS | `.next/static/chunks` | 688 KB uncompressed in total, mostly the framework. The form's chunk is 32 KB (12 KB gzip). Contact, CallCard, MapCard, ContactDetails and Footer are server components. Only RequestForm (with ServiceSelect) is new client code. |
| Protected folders | timestamps and a `find -newer` scan | `config/company.json` last changed 2026-11-20 21:02 (before step 4). No file in `design/`, `assets/`, `public/videos/`, `_tools/` or `_repos/` changed after round 3 (full scan finished). The only newer file is `config/projects.json` (the project text update, not protected). |

## Round 3 re-check
| ID | Title | Status | Evidence |
|----|-------|--------|----------|
| L-10 | Full-width outlined buttons 3px wider than Figma | **Fixed** | "Discuss Your Project" at 390: the box is x 21.5, w 347, so with the 1.5px ring it spans exactly 20–370. |
| L-11 | Extra gap above "Discuss Your Project" on mobile | **Fixed** | From the bottom of the swipe hint to the top of the outline is 12px, as in Figma. |
| L-12 | Invoice System duration 0:29 vs 0:28 | **Fixed** | `invoice-system.detail.duration` is "0:28". |

## Builder choices (notes 28–36): judged
| Note | Choice | Judgement |
|------|--------|-----------|
| 28 | Map label = last part of address line 2 + `location.city` → "Malumichampatti, Coimbatore" | Accepted. The text matches Figma and comes from config. A `location.area` field would be cleaner, but `company.json` is protected, so only the user can add it. |
| 29 | Desktop subtitle adds "We reply within 1 business day." | Correct, it's in Figma desktop. Mobile shows only the first sentence, as in Figma mobile. |
| 30 | An empty email shows the email message | Accepted. Spec section 6 gives the email field only that one message. |
| 31 | Error banner below the title and subtitle, above the fields | Accepted. It matches "banner on top of the fields". |
| 32 | Phone in the success and error messages is plain text | Accepted while the number is a placeholder. Once the real number is in, linking it is optional. See L-13 for wrapping. |
| 33 | Selected service cut with … in the closed trigger | Accepted at 1280 and up (trigger text 212–251px). At 1024 only 84px is left (the cut shows after "Choose a"). That is part of M-5. |
| 34 | Footer year from the build date | Accepted. It reads "2026" now and changes on a rebuild. |
| 35 | Field focus = 1px border + 1px inset ring | Accepted. It looks like the 2px border without moving the text. |
| 36 | 15s request timeout | Verified. A request that never answers shows the error state after 15.3s. |

## Findings (round 4)

### Medium

#### M-4: Keyboard and screen reader focus is lost while sending and after an error
- **Location:** `components/contact/RequestForm.tsx:150` (`disabled={isSending}`), `components/contact/FormStatusViews.tsx:11`
- **Category:** Accessibility
- **Evidence:** Playwright, at 1440 and 390: fill the form, press "Send Request" and the request is held. `document.activeElement` becomes `<body>` because the focused button turns `disabled`. After the 500 response it is still `<body>`. The "Sending…" state is never announced (no live region), and after an error the user's focus is no longer on "Try Again".
- **Impact:** A keyboard or screen reader user doesn't hear that the request is sending. After an error they have to find their place again. WCAG 2.4.3 (focus order) and 4.1.3 (status messages).
- **How to reproduce:** Tab to "Send Request" with a valid form, press Enter while Formspree is slow or failing, then check `document.activeElement`.
- **Fix:** Keep the button focusable while sending. Add an `isPending` prop to `Button` that renders `aria-disabled="true"` and the same `opacity-60 cursor-not-allowed` look, instead of the `disabled` attribute. `handleFormSubmit` already ignores repeat submits through `isSending`. In `RequestForm`, add a visually hidden `<p role="status" aria-live="polite" className="sr-only">` that reads "Sending your request…" while sending and is empty otherwise. Focus then stays on the button, which becomes "Try Again" after an error, and the `role="alert"` banner is still announced. Add a test asserting the button keeps focus through sending → error.

#### M-5: The contact form is cramped between 1024 and 1279px
- **Location:** `components/contact/RequestForm.tsx:97`, `:126`, `:146`, `:147`
- **Category:** UI (responsive)
- **Evidence:** `review/shots/review4-contact-1024.png`. The 500px left column and the 64px gap leave a 380px card, so each of the 2 field columns is 142px. The email placeholder is cut ("you@compan"), the service trigger shows "Choose a…", and the privacy text wraps to 6 lines next to the button. At 1280 and 1440 the card is 636px and looks as designed.
- **Impact:** Spec section 1 says the in-between widths "just have to look clean". 1024 is a common laptop and tablet-landscape width, and the form is the site's main conversion point.
- **How to reproduce:** Open `/` at 1024×900 and scroll to Contact.
- **Fix:** Use the 2-column field layout and the side-by-side footer row only from `xl` (1280px). Change `lg:grid-cols-2 lg:gap-x-4 lg:gap-y-6` → `xl:grid-cols-2 xl:gap-x-4 lg:gap-y-6` (line 97), `lg:col-span-2` → `xl:col-span-2` (126), `lg:flex-row lg:items-center lg:justify-between lg:gap-6` → `xl:flex-row xl:items-center xl:justify-between xl:gap-6` (146) and `lg:max-w-privacy` → `xl:max-w-privacy` (147). 1280 and 1440 stay unchanged. At 1024–1279 the fields stack at 300px. Re-shoot at 1024 and 1440.

#### M-6: Input borders fail non-text contrast (spec colour, needs a user decision)
- **Location:** `components/contact/field-styles.ts:7` (`border-border`), token `--color-border` #D9D9D6 from spec section 1
- **Category:** Accessibility
- **Evidence:** #D9D9D6 on #FFFFFF = 1.41:1. WCAG 1.4.11 asks for 3:1 for the boundary that shows where an input is. The inputs are white on a white card, so the border is their only outline once the placeholder is replaced by typed text. Error borders (#D93636, 4.63:1) and the focus border (ink) pass.
- **Impact:** Low-vision users may not see where the fields are. Like M-3, this comes from the approved design, not a builder error.
- **Fix (user decision):** (a) Keep the Figma look and accept it. Or (b) add an `input-border` token, e.g. #8C8C88 (3.38:1), and use it only for the default border of inputs, the textarea and the service trigger. Chips and dividers keep `border`.

### Low (optional)

#### L-13: The phone number breaks across two lines in the mobile error banner
- **Location:** `components/contact/FormStatusViews.tsx:21` (and `:55`)
- **Evidence:** `review/shots/review4-form-error-mobile.png`: "…or call us on +91 XXXXX / XXXXX." In Figma the number stays on one line.
- **Fix:** Render the phone inside `<span className="whitespace-nowrap">` in both messages.

#### L-14: Footer "Privacy Policy · Terms" is tighter than Figma
- **Location:** `components/layout/Footer.tsx:82`
- **Evidence:** `desktop-part6.png` / `mobile-part6.png` show about 8px on each side of the dot. The build uses normal spaces (about 4px), see `review4-desktop-part6.png`.
- **Fix:** `<p className="flex gap-2"><span>Privacy Policy</span><span aria-hidden="true">·</span><span>Terms</span></p>`.

#### L-15: The call card is 5–6px taller than Figma
- **Location:** `components/contact/CallCard.tsx:20`
- **Evidence:** Desktop 109px vs Figma 104. Mobile 158 vs 152. That pushes the address, LinkedIn row and map down by 3–8px, and the section is 960 vs 952 on desktop. The cause is the 150% line-height on "Call us directly".
- **Fix:** Add `leading-120` to the label. Desktop becomes about 105px and mobile about 154px.

#### L-16: The service listbox has no type-ahead
- **Location:** `components/contact/ServiceSelect.tsx:73-96`
- **Evidence:** Typing "w" on the closed or open combobox does nothing. Arrows, Enter, Space, Home, End and Esc all work, and that covers what the spec asks for. Type-ahead is an extra the ARIA practices recommend.
- **Fix (optional):** On a printable key, open the list if needed and move `activeIndex` to the next option starting with that letter.

#### L-17: README should say to send a test request after each deploy
- **Location:** `README.md` "Deploy to Vercel"
- **Evidence:** `NEXT_PUBLIC_FORMSPREE_ID` is baked in at build time. In this review the first production build with the variable set came out without it (the Turbopack cache built it in about 2s). A second build had it. I could not reproduce the miss, so this is not a code defect, but a missing ID fails quietly as the error state.
- **Fix:** Add step 5: "After deploying, send one test request from the live site and check that the owner email arrives. If you change the variable, redeploy."

## Behaviour verified (Playwright, Edge, round 4)
- **Validation on submit (empty):** 4 errors with the spec's messages. Name, service and details get "Please fill in this field." and email gets "Please enter a valid email address.". Phone is optional and has no error. Each invalid field has `aria-invalid="true"` and an `aria-describedby` pointing to its helper text. Focus moves to Full name. No request is sent.
- **Validation on blur:** tested in Vitest (name and email). Errors clear on change once the field is valid.
- **Service listbox:** `role="combobox"` on a button, labelled by "Service needed *", `aria-required`, `aria-expanded`, `aria-controls`, `aria-activedescendant` and `aria-selected` on the options. Keyboard: ArrowDown and ArrowUp open it from closed. Inside the list, the arrows move and stop at the ends. Home and End jump to the first and last options. Enter and Space select and close. Esc closes and keeps the value. Tab closes it and moves on. A click outside closes it. Clicking an option doesn't cause a blur error. There are 8 options: the 7 config titles plus "Not sure yet".
- **Sending:** label "Sending…", `disabled`, computed opacity 0.6, fields stay filled. See M-4 for focus.
- **Request:** `POST https://formspree.io/f/<id>`, `Accept: application/json`, `Content-Type: application/json`. Body: `name, email, phone, service, message, _subject: "New request: Website Design & Development — Jane Smith", _gotcha: ""`.
- **Error (500, network failure, 15s timeout):** a `role="alert"` banner with "We couldn't send your request." and "Please check your connection and try again, or call us on +91 XXXXX XXXXX.", fields kept, button "Try Again". Try Again resends. A second failure shows the banner again, and success after that replaces the form.
- **Success:** replaces the form. 64px lime tick circle, "Thanks, Jane! Your request is in." (an h3 that gets focus), "Our team will reply within 1 business day with next steps." (no "copy" sentence, user decision), divider, "Need to talk sooner? Call +91 XXXXX XXXXX", Secondary "Send Another Request".
- **Send Another Request:** the form comes back empty, with service on "Choose a service" and no banner. Focus is on Full name.
- **Honeypot:** `input[name=_gotcha]` is `display:none`, `tabindex=-1`, `aria-hidden` and `autocomplete=off`, and is sent as `_gotcha`.
- **Contact links:** the call card phone and "Call Now" go to `#contact` (placeholder). The LinkedIn row and the footer "in" open `linkedin.com/in/vigneshwaran0` with `target=_blank rel="noopener noreferrer"` and an sr-only "(opens in a new tab)" note or label. "Open in Google Maps" opens the Maps search for `address.full` with the same `target` and `rel`. The address shows the 3 config lines exactly ("SF No 164/4A, Site No 4", no full stops) in an `<address>` element. The iframe has `title="VINSORA location map"` and `loading="lazy"`.
- **Footer:** on `/` the links are `#about…#contact`, the 7 short service labels go to `#services`, and the phone goes to `#contact`. On `/projects/invoice-system` they are all `/#…`. Year "2026". "Privacy Policy · Terms" is plain text.
- **Contrast (step 4 colours):** error helper 4.63, error-text on error-bg 6.60, ink on error-bg 16.5, muted on white 4.74, muted-dark on ink 7.49 and on dark-2 6.76, white on LinkedIn blue 5.69, accent on dark-2 12.8. All pass AA. Input border: see M-6.
- **Touch targets:** buttons are 44px tall, fields 52px, the LinkedIn row 178×44 and the "in" circle 40×40. "Open in Google Maps" is 185×36 (desktop) / 174×34 (mobile) and the call card phone link is 31–34px tall, as drawn in Figma. Footer links are 18–19px tall with a 28–31px pitch. All of these pass WCAG 2.2 AA target size (24px, or the spacing exception). They are below the 44px best practice, but that's the approved design.
- **Security:** no secrets in code. The Formspree form ID is public by design (`NEXT_PUBLIC_`) and is read only in `lib/env.ts`. No `dangerouslySetInnerHTML` or `eval`. Logging is development-only and logs only the status or error object, never form data. Every external link has `rel="noopener noreferrer"`.

## Visual comparison (round 4)
Pixel positions measured against `desktop-part5/6.png` (1440) and `mobile-part5/6.png` (390), using crops in `review/shots/review4-{desktop,mobile}-part5/6.png` that start at the same offset from the top of Contact.
- **Desktop Contact:** the eyebrow, the H2 (two lines, 500 wide) and the form card at +120px (636×620, Figma 636×620) all match, as do the 2-column field rows, the "Send Request" position (x 1099–1280) and the privacy text wrap. The call card is 109 tall vs 104 (L-15), so the address, LinkedIn row and map sit 3–8px lower. The map label card and pill are at 16px insets and match. The whole section starts 32px higher on the page than in Figma because of the project grid above it (content not reviewed this round).
- **Desktop Footer:** 436px vs 429, with the same column x positions (Company 651 vs 649, Services 781 vs 780, Contact 1021). Link pitch is 31–32 vs 31. Differences: the "Privacy Policy · Terms" spacing (L-14) and the 130% line-height rounding the builder noted.
- **Mobile Contact:** the call card with full-width "Call Now" (308 wide, as in Figma), the 4-line address, LinkedIn, the 200px map with 12px insets and the form card (350×814, Figma 814) all match within 6px. The section is 1694 vs 1688.
- **Mobile Footer:** 722 vs 717. Same wrapping ("Web Apps & / Dashboards"), with the 163/163/full-width columns and a stacked bottom block.
- **States vs `03-states.png`:** Sending, Success (minus the "copy" sentence, user decision), Error (banner look, field error look, "Try Again") and the open dropdown (chevron-up, 2px ink border, dropdown shadow, selected row on surface with a tick) all match. Two differences: the open list is the 270px trigger width in the 2-column layout (the frame drew it about 370px), so "Website Design & Development" and "Software Maintenance & Support" wrap to 2 lines. That is acceptable. The mobile banner wraps the phone number (L-13).
- **Map:** the headless browser shows the `bg-map` fallback in place of the map tiles. The Figma map is a drawn placeholder, so the live embed (with Google's own pin) is expected to differ.

## Button coverage (step 4): 12 of 12 verified
| Page | Button | Expected action | Result | Finding ID |
|------|--------|-----------------|--------|------------|
| Contact | Call card phone | `tel:` from config (placeholder → `#contact`) | ✅ | L-15 |
| Contact (mobile) | "Call Now" (Primary, full width) | `tel:` (placeholder → `#contact`) | ✅ | — |
| Contact | LinkedIn row | Config LinkedIn URL, new tab, `noopener noreferrer` | ✅ | — |
| Contact | "Open in Google Maps" | Maps search of the address, new tab | ✅ | — |
| Contact | Service needed (custom listbox) | Choose 1 of 7 services + "Not sure yet", keyboard accessible | ✅ | L-16 |
| Contact | "Send Request" | Validate, then POST to Formspree; Sending state | ✅ | M-4, M-5 |
| Contact | "Try Again" | Resubmit | ✅ | M-4 |
| Contact | "Send Another Request" (Secondary) | Reset the form | ✅ | — |
| Footer | LinkedIn "in" circle | Config LinkedIn URL, new tab | ✅ | — |
| Footer | Company links (About, Services, Projects, Contact) | Anchors (`/#…` on detail pages) | ✅ | — |
| Footer | Services links (7) | `#services` | ✅ | — |
| Footer | Phone | `tel:` (placeholder → contact anchor) | ✅ | — |

**Buttons in code not in spec:** none. The call card's phone text and "Call Now" are both links on mobile, as in Figma.

## Not verified (round 4)
- The real Formspree submission and the email to the owner. There is no form ID or owner email yet, so every submission was intercepted.
- The Google Maps embed content. In headless Edge the iframe requests went out after scrolling (lazy-load works), but the tiles didn't paint.
- Real screen reader announcements (NVDA, VoiceOver). The roles, names and live regions were checked in the DOM only.
- Safari and iOS (Edge emulation only).
## Fix list for builder (round 4)
_Send this section to the builder agent. Fix in order, then re-run the reviewer._
1. [M-4] Keep focus on the submit button while sending. Add an `isPending` prop to `components/ui/Button.tsx` that renders `aria-disabled="true"` with `opacity-60 cursor-not-allowed`, no `disabled` attribute and no hover change. Use it in `components/contact/RequestForm.tsx:150` instead of `disabled={isSending}` (the `isSending` guard in `handleFormSubmit` already blocks double submits). Add `<p role="status" aria-live="polite" className="sr-only">{isSending ? "Sending your request…" : ""}</p>` inside the form. Add a test that focus stays on the button through sending → error.
2. [M-5] In `components/contact/RequestForm.tsx`, start the 2-column layout at `xl`: line 97 `lg:grid-cols-2 lg:gap-x-4` → `xl:grid-cols-2 xl:gap-x-4` (keep `lg:gap-y-6`), line 126 `lg:col-span-2` → `xl:col-span-2`, line 146 `lg:flex-row lg:items-center lg:justify-between lg:gap-6` → `xl:` versions, line 147 `lg:max-w-privacy` → `xl:max-w-privacy`. Re-shoot at 1024, 1280 and 1440 (1280 and 1440 must look the same as now).
3. [M-6] Only if the user chooses option (b): add `--color-input-border: #8c8c88` to `@theme` in `app/globals.css` and use `border-input-border` instead of `border-border` in `FIELD_DEFAULT_CLASSES` (`components/contact/field-styles.ts:7`). Record the decision in build-summary.md.
4. [L-13] Optional: wrap the phone in `<span className="whitespace-nowrap">` in `FormErrorBanner` and `FormSuccess` (`components/contact/FormStatusViews.tsx:21`, `:55`).
5. [L-14] Optional: `components/layout/Footer.tsx:82`: `<p className="flex gap-2"><span>Privacy Policy</span><span aria-hidden="true">·</span><span>Terms</span></p>`.
6. [L-15] Optional: `components/contact/CallCard.tsx:20`: add `leading-120` to the "Call us directly" label.
7. [L-16] Optional: type-ahead in `ServiceSelect` (a printable key opens the list and moves to the next option starting with that letter).
8. [L-17] Optional: README "Deploy to Vercel" step 5: send one test request from the live site after each deploy and redeploy after changing `NEXT_PUBLIC_FORMSPREE_ID`.

## Needs a user decision
- **M-6:** keep the light Figma input border (1.41:1), or use a darker input-only border (#8C8C88, 3.38:1)?
- **Still needed before launch:** the real phone number (`config/company.json`), and the Formspree form ID with the owner email set in Formspree.
- **Optional:** add `location.area` ("Malumichampatti") to `company.json`, so the map label doesn't depend on how address line 2 is split (note 28).

## Next steps (round 4)
- [ ] User: decide on M-6 and review and approve this report.
- [ ] Builder: apply M-4 and M-5 (and M-6 if chosen, plus any Low items), then the reviewer re-checks (round 5).
- [ ] After that: add the phone and Formspree ID, deploy to Vercel, and send one live test request.

---

# Round 3: Step 3 (Projects, projects.json, detail pages, video modal) and round 2 re-check

_Scope: the Projects section (filters, desktop grid, mobile carousel with dots, card hover and video preview), `config/projects.json`, `/projects/[slug]` (6 static pages plus a 404 for unknown slugs), the video modal, and re-checks of L-8 and M-3._
_These user decisions and accepted builder choices were treated as correct: mobile card video box 276×203; 16:9 files in cards and detail blocks; portrait `full-mobile.mp4` only in the modal below lg; "Visit Live Project" hidden while `liveUrl` is null; one `types` list in projects.json; no caption or duration chips over real footage; per-project placeholder client names and tints; long fact values wrap; white circle modal close (build-summary notes 19–27)._

## Verdict (step 3): PASS

Step 3 matches the Figma frames closely. Every spec action for this step works, including the real Invoice System video on its card and in the modal on desktop and mobile. There are no Critical, High or Medium findings. The three Low items are optional polish. Lint, types, Prettier, build and audit are clean.

| Critical | High | Medium | Low |
|----------|------|--------|-----|
| 0 | 0 | 0 | 3 (optional) |

## Checks run (round 3)
| Check | Command | Result |
|-------|---------|--------|
| Format | `npx prettier --check app components lib scripts` | Pass |
| Lint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Type check | `npm run typecheck` | Pass |
| Tests | n/a | None yet. Filtering and dot sync were tested in the browser (below). |
| Build | `npm run build` | Pass. `/` is static, and the 6 `/projects/[slug]` pages are SSG (`dynamicParams = false`) |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Unknown slug | `curl /projects/nope` | 404 |
| Screenshots | `npm run shoot -- <url> review3…` | `review3-desktop/mobile.png`, `review3-freshcart-desktop/mobile.png`, `review3-invoice-desktop/mobile.png` |
| Responsive | Playwright at 768 / 1024 / 1280 (home and detail) | No horizontal overflow (`scrollWidth` = viewport) |
| Console | Playwright, all pages | Only `404 /favicon.ico` (no favicon by user decision). No app errors or hydration warnings. |
| Client JS | `.next/static/chunks` | 632 KB uncompressed in total, almost all of it the Next/React framework. Client components: MobileMenu, ProjectsBrowser (filters and dots), PreviewVideo (reduced-motion check so the preview isn't downloaded) and VideoModal. Each needs to be a client component. Cards stay server-rendered and are passed in as nodes. |
| Dev server | `npm run dev` | Started for testing, then stopped (port 3000 free) |

## Round 2 re-check
| ID | Title | Status | Evidence |
|----|-------|--------|----------|
| L-8 | Outlined buttons 3px short in layout | **Fixed** | `my-[1.5px]` on Secondary and OnDark. The hero divider is at y 688 (1440) and 641 (390), against Figma's 689 and 642. The remaining 1px is text rounding. |
| M-3 | Muted text on surface fails AA | **Fixed** (user chose a new token) | `--color-muted-on-surface: #6b6b6b` ≈ 4.75:1 on #F2F2F0. Used for value card text, the Mission eyebrow and paragraph, the "Services" eyebrow and the detail "Key features" eyebrow. Muted text on white (feature cards, swipe hint, empty state) stays #737373 at 4.74:1, which passes. |
| L-9 | Mobile service cards about 1px short | Accepted | — |

## Findings (round 3)

### Low (optional)

#### L-10: Full-width outlined buttons on mobile are 3px wider than in Figma
- **Location:** `components/ui/Button.tsx:17`, `:21`, `:28-29`
- **Evidence:** The ring sits outside a 350px box, so on mobile "Discuss Your Project" spans x 18–371 visually. Figma spans 20–369 (pixel bands in `review3-mobile.png` vs `02-homepage-mobile.png`). The same applies to every full-width Secondary or OnDark button: hero "View Our Work", menu "Call …", detail "Start a Similar Project", detail "Call Now". The outline reaches 1.5px into the 20px side padding.
- **Fix (optional):** In `Button`, when the variant is outlined and the width is `full` or `fullOnMobile`, add `mx-[1.5px] w-[calc(100%-3px)]`. For `fullOnMobile`, reset with `lg:mx-0 lg:w-auto`. The visual width is then exactly 350.

#### L-11: Extra 10px gap above "Discuss Your Project" on mobile
- **Location:** `components/sections/Projects.tsx:21`, `:24`
- **Evidence:** In Figma the swipe hint text ends at y 5135 and the button outline starts at 5152, about 12px between the boxes. The build has 5123 → 5150 (the Container's `gap-6` = 24px). Everything else in the section is within 2px.
- **Fix (optional):** Add `-mt-3 lg:mt-0` to the CTA wrapper `div` at `Projects.tsx:24`. Desktop keeps `gap-10` + `pt-4`.

#### L-12: Invoice System detail duration chip says 0:29, but the player shows 0:28
- **Location:** `config/projects.json` (`invoice-system.detail.duration`)
- **Evidence:** `full.mp4` is 28.7s. The browser controls show "0:28", and the chip shows "0:29" (build-summary note 23 rounds up).
- **Fix (optional):** Set it to "0:28" so the chip and the player agree.

## Behaviour verified (Playwright, Edge)
- **Card video:** Invoice System `preview.mp4` autoplays muted, loops, uses `playsInline`, `preload="metadata"`, poster `poster.jpg`, readyState 4 and currentTime advancing. On mobile the same 16:9 file plays in a 276×203 box (user decision).
- **Reduced motion:** no `<video>` is rendered and none is requested. The poster and play button show. Smooth scroll is off. The hover lift still applies without animation (`motion-reduce:transition-none`), which is fine.
- **Filters:** `aria-pressed` toggles. Automation → invoice-system only. Websites → lumen-dental only. Maintenance & Support → "No projects in this category yet." (`role="status"`, accepted note 20). All → all 6. Chips are 40px tall (Figma 39/38 at 120%). Filtering resets the carousel to the first card.
- **Mobile carousel:** cards are 300×444 (Figma 445). Scrolling to cards 1, 3 and 5 moved the active dot to 1, 3 and 5. The section has no page overflow.
- **Card:** one link per card, accessible name "<Title>, View Details" plus the description through `aria-describedby`. Enter opens `/projects/<slug>`. Hover and focus-visible both give a 4px lift, a 2px inset accent ring and the lime shadow, plus the ink focus outline on keyboard focus (checked visually; matches the "Project card · hover" frame).
- **Keyboard order (home):** the 8 chips → the 6 cards → "Discuss Your Project", all with a visible ink outline.
- **Detail pages:** title "<Project> | VINSORA", description = summary, OG title the same. The header nav goes to `/#about` etc. and "All projects" goes to `/#projects`. "Visit Live Project" is absent (liveUrl null). Heading order is h1 → h2 (problem, solution, "What we built") → h3 ×4 → h2 CTA. Problem and solution are H2 rather than the spec's "H3", which is the correct level because no other H2 comes before them.
- **Video modal (invoice-system):** at 1440, `full.mp4` plays with sound (`muted: false`) and controls in a 1200×675 box centred on an ink/90% backdrop. At 390, `full-mobile.mp4` plays in a 350×622 box with `object-fit: contain`. Focus starts on "Close video". Tab cycles video ↔ close (trapped). Page scroll is locked and the background is inert. Esc, a backdrop click and the close button all close it. Focus returns to the video trigger, and no video keeps playing after close.
- **Video modal (freshcart, no video):** "Video coming soon" on the tint gradient. Focus stays trapped on Close.
- **public/videos:** no code writes there (only read paths through `getProjectAssetPath`). The newer timestamps on `invoice-system/full*.mp4` and `poster*.jpg` (21:23–21:42) match the same files for ironforge, kari-motors and urbanbites. That is the separate video pipeline that owns the folder, not this build.

## Visual comparison (round 3)
Measured with pixel row bands against `01-homepage-desktop.png`, `02-homepage-mobile.png`, `04-project-detail-desktop.png` (scaled to 1440) and `05-project-detail-mobile.png`.
- **Desktop Projects:** eyebrow, H2 (x 123–760), chips row (x 120–1273 vs 1275, 40px), and card rows 421px tall vs Figma 423 all match. Cards are 384 wide, gap 24 / row gap 32 as designed, and the CTA row is centred (x 453–989 vs 451–990). The section sits about 7px higher than Figma because of the accepted drift from earlier sections.
- **Mobile Projects:** heading wraps, chip scroll row, card 444 vs 445, dots and hint all match. See L-10 and L-11 for the CTA button.
- **Detail desktop:** the hero (back link, tags, 80px title, summary, Start a Similar Project), the 1200×675 video block, facts row, problem/solution columns, 2×2 features, 3 results, tech stack tags, 3 screenshot placeholders 560px tall and the centred CTA band all line up with the scaled Figma frame. The differences are the user's decisions (no Visit Live button, tinted placeholder per note 24) and the footer (step 4).
- **Detail mobile:** the same structure, stacked. Facts wrap "Web Applications & Dashboards" (note 25, accepted). Feature cards are 162/139 vs 163/140. The screenshot swipe row runs to the screen edge where Figma clips at the frame. That matches the other swipe rows and is fine. The CTA is left-aligned with "Call Now", as specified.

## Button coverage (step 3): 9 of 9 verified
| Page | Button | Expected action | Result | Finding ID |
|------|--------|-----------------|--------|------------|
| Home / Projects | Filter chips (8) | Filter cards by type, All shows all | ✅ | — |
| Home / Projects | Project card (whole card, 6) | `/projects/<slug>` | ✅ | — |
| Home / Projects | "Discuss Your Project" (Secondary) | #contact | ✅ | L-10, L-11 |
| Detail | "All projects" | `/#projects` | ✅ | — |
| Detail | "Visit Live Project" | liveUrl in a new tab, hidden if empty | ✅ hidden (liveUrl null). In code: `isExternal` → `target="_blank" rel="noopener noreferrer"` | — |
| Detail | "Start a Similar Project" (OnDark) | `/#contact` | ✅ | L-10 |
| Detail | Detail video | Open the full.mp4 modal | ✅ desktop and mobile, plus the coming-soon state | L-12 |
| Detail | Modal close / Esc / backdrop | Close, return focus | ✅ | — |
| Detail CTA | "Start a Project" / "Call <phone>" ("Call Now" on mobile) | `/#contact`; `tel:` (placeholder → `/#contact`) | ✅ | L-10 |

**Buttons in code not in spec:** none.

## Not verified (round 3)
- Safari or iOS autoplay and the inline-video behaviour on a real phone (Edge emulation only).
- Real touch swiping and momentum on the carousel (scroll was driven programmatically).
- Production-mode network transfer sizes (checked the build chunk sizes instead).

## Fix list for builder (round 3)
_All optional. Nothing blocks step 4._
1. [L-10] In `components/ui/Button.tsx`, give full-width outlined buttons `mx-[1.5px] w-[calc(100%-3px)]` (with `lg:mx-0 lg:w-auto` for `fullOnMobile`), so the outline stays inside the 20px side padding on mobile.
2. [L-11] In `components/sections/Projects.tsx:24`, add `-mt-3 lg:mt-0` to the CTA wrapper so the mobile gap under the swipe hint is 12px, as in Figma.
3. [L-12] In `config/projects.json`, set `invoice-system.detail.duration` to "0:28" to match the player.

## Next steps (round 3)
- [ ] Builder: optionally apply L-10 to L-12, then build step 4 (Contact with the form, Footer).
- [ ] Reviewer: review step 4 and re-check L-10 to L-12 if they were applied.
- [ ] User: review and approve this report. Still needed: the phone number and the Formspree form ID.

---

# Round 2: Step 2 (About + Services) and step 1 re-check

_Scope: About (paragraphs, Vision/Mission, 5 Value cards), Services (7 cards + "Not sure what you need?" tile), new IconBox / SectionHeading / `no-scrollbar`, light/dark focus ring, and the step 1 fixes._

## Verdict (step 2): PASS WITH NOTES

At 1440 and 390, About and Services match Figma to within about 1–2px per element. All step 1 Medium findings are fixed. Lint, types, Prettier, build and audit are clean. Both new step 2 buttons work. The one new Medium (M-3) is a contrast problem in the spec's own colours, so the user must decide on it. It is not a builder error. There are no Critical or High findings.

| Critical | High | Medium | Low |
|----------|------|--------|-----|
| 0 | 0 | 1 | 2 |

## Checks run (round 2)
| Check | Command | Result |
|-------|---------|--------|
| Format | `npx prettier --check app components lib scripts` | Pass |
| Lint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Type check | `npm run typecheck` | Pass |
| Tests | n/a | None yet (no logic in steps 1–2) |
| Build | `npm run build` | Pass, `/` static |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Screenshots | `npm run shoot -- http://localhost:3000 review2` | `review/shots/review2-desktop.png` (1440×3047), `review2-mobile.png` (390×4346) |
| Responsive | Playwright at 320 / 768 / 1024 / 1280 | No horizontal overflow at any width. Layout is clean at all four. |
| Console | Playwright | Only `404 /favicon.ico` (the user chose no favicon for now). No app errors. |
| Dev server | `npm run dev` | Started for the review, then stopped |

## Step 1 findings re-check
| ID | Title | Status | Evidence |
|----|-------|--------|----------|
| M-1 | Hero highlights break at 1024 | **Fixed** | At 1024, "End-to-end" is on one line, "Coimbatore" ends inside the content edge, and there is no overflow. 1280 and 1440 are unchanged. |
| M-2 | Page scrolls behind the open menu / not inert | **Fixed** | The menu is portalled to `<body>`. While it is open, `html` overflow is `hidden`, a wheel scroll leaves `scrollY` at 0, and header/main/route-announcer are `inert`. Esc restores overflow, removes all `inert` and focuses "Open menu". Menu links still navigate: `#services` and `#about` land at section top 69 (= header height). "Start a Project" goes to `#contact`. |
| L-1 | Outlined buttons border inside | **Partly fixed** (see L-8) | Visually 47px now (ring outside). But Figma also counts the stroke in layout, so content below is still 3px higher than the design. |
| L-2 | Mobile hero stat line-height/tracking | **Fixed** | Value and label glyphs now sit 34/66px below the divider in both the design and the build. |
| L-3 | Badge arrow 12px | **Fixed** | The header badge arrow measures 14×12, the same as Figma. |
| L-4 | 320px overflow | **Fixed** | `scrollWidth` = 320 at 320. |
| L-5 | Favicon 404 | **Closed, won't fix** (user decision) | The 404 remains in the console. Add an icon when branding is final. |
| L-6 | Nav hover addition | **Closed, approved by user** | — |
| L-7 | Location not from config | **Fixed** | `config/company.json` now has `location` {city, region, short}, added with the user's approval as the builder reports. Hero and menu read it. All other config fields are unchanged (phone placeholder, address, tagline, 3 about / 5 values / 7 services). |
| (note) | scroll-padding 1px short | **Fixed** | 69px / 81px. |

## Findings (round 2)

### Medium

#### M-3: Muted text on the surface background fails WCAG AA contrast (spec colours)
- **Location:** spec tokens `muted` #737373 on `surface` #F2F2F0, used in `components/sections/about/ValueCard.tsx:16`, `components/sections/about/VisionMission.tsx:16` and `:21` (Mission eyebrow and paragraph), and `components/ui/SectionHeading.tsx:21` via `Eyebrow` in Services ("SERVICES" on surface)
- **Category:** Accessibility (design-level)
- **Evidence:** The contrast ratio of #737373 on #F2F2F0 is about **4.2:1**. AA for normal text (under 18.66px bold / 24px) needs 4.5:1. That covers the value card descriptions (15px), the mission paragraph (15/17px) and the 12–13px eyebrows. The same colour on white is 4.74:1 and passes. The builder used the spec's exact tokens, so this is not a build error.
- **Impact:** Low-vision visitors may find the value descriptions, mission text and the Services eyebrow hard to read. This will also affect other text on surface later (filter chips, detail page features).
- **Fix (needs user or designer approval, because tokens are locked):** Option A: add a token such as `muted-on-surface` #6B6B6B (about 4.8:1 on surface) and use it for muted text on surface backgrounds only. Option B: darken `muted` to #6B6B6B everywhere (still about 5.3:1 on white). The visual change is barely noticeable. Until the user decides, nothing changes for the builder.

### Low

#### L-8: Outlined buttons are still 3px shorter in layout than in Figma (follow-up to L-1)
- **Location:** `components/ui/Button.tsx:17`, `:21`
- **Evidence:** In Figma the 1.5px stroke counts in auto layout. On mobile, Primary ends at y=554, OnDark's outer edge starts at 567 (gap 12), it ends at 613, and the divider is at 642. In the build the ring is drawn outside a 44px box, so everything after the hero CTAs sits 3px higher. Together with about 1px of rounding, the About section starts 5px higher than the design at both 1440 and 390. The same applies to "Discuss Your Project" (Secondary) in step 3.
- **Fix:** Add `my-[1.5px]` to the `secondary` and `onDark` root classes. Vertically the layout box then matches Figma's 47px and the ring stays where it is. Don't add horizontal margin: on desktop Figma does not offset the button horizontally, and on mobile the button must stay full width.

#### L-9: Mobile service cards about 1px shorter each (accepted, no fix needed)
- **Location:** `components/sections/services/ServiceCard.tsx:13`
- **Evidence:** The content bands are 223/198px in the build vs 224/199px in Figma, so the gap grows by about 8px by the end of the Services list on mobile. Padding, gap, sizes and line-heights all match the spec exactly. The difference is sub-pixel rounding of 15px × 150% (22.5px) lines in Figma. Desktop cards match within 1–2px.
- **Verdict:** Acceptable. Don't chase it with non-token values.

## Builder's question: values row as a focusable list
**Acceptable as built. No change needed.** On mobile the row overflows (scrollWidth 1204 vs 390), and `tabIndex={0}` with `aria-label="Our values"` is what lets keyboard users scroll it. ArrowRight moved it 236px in testing, and Safari doesn't make scroll containers focusable on its own. On desktop it adds one tab stop with a clear ink ring around a labelled list (checked visually). That doesn't harm anyone and doesn't break WCAG. Making it focusable only when it overflows would need a client component and a resize observer, which goes against the "only the menu is client JS" rule. That isn't worth one tab stop.

## Visual comparison (round 2)
Measured with pixel row bands on `design/01-homepage-desktop.png` / `02-homepage-mobile.png` vs the review2 shots (about a 5px global offset carried from the hero, see L-8).
- **Desktop About:** eyebrow, H2 (x 120–1260/1261), lead (3 lines at 32px pitch), muted paragraphs (28px pitch, same wraps and right edges ±1px) all match. Vision/Mission cards are 317 vs 318px tall and equal height (318/318). The values eyebrow matches. Value cards are 223/224px, equal height (all 223), with the same wraps ("Continuous / Learning" on 2 lines). Icons match.
- **Desktop Services:** eyebrow, H2 (x 122–402) match. Row 1 is 253 vs 255 and row 2 is 259 vs 260 (bands). Rows are equal height (256 ×4, 259 ×4). The CTA tile has the phone circle, title wrap "Not sure what you / need?", text and "Talk to us →" all as designed.
- **Mobile About:** all line wraps are identical (lead 4 lines, paragraphs 5 + 3 lines, vision 6 lines, mission 5 + 4 lines). The values swipe row has 220px cards at 223px equal height, snaps, and shows no scrollbar.
- **Mobile Services:** 7 stacked cards plus the tile (no icon) with a full-width "Talk to Us" (302×44). Wraps are identical. About 1px per card drift (L-9).
- **768:** clean single-column mobile layout. **1024:** clean. Values cards are narrow (about 133px of text), so descriptions wrap to 4–5 lines, but they stay equal height and readable. **1280:** clean.

## Accessibility and rules (round 2)
- Heading order: H1 → H2 About → H3 ×5 values → H2 Services → H3 ×8. Correct.
- Focus ring: lime on dark (header, hero, CTA tile "Talk to us"), ink on light sections (values row). Checked with computed `outline-color`.
- Touch targets: "Talk to Us" is 302×44. There are no other interactive elements in step 2.
- Contrast: M-3. Everything else passes (muted on white 4.74, muted-dark on ink about 7.9, accent on ink about 14, ink on accent about 14).
- Only `MobileMenu.tsx` is a client component. No code comments. Only spec tokens are used (spacing uses the 4px Tailwind scale: `py-18` = 72, `py-30` = 120, `w-105` = 420, `w-55` = 220). Company text comes from config. The section labels ("About us", "Our vision" etc.) are spec UI copy.

## Button coverage (step 2): 2 of 2 verified
| Page | Button | Expected action | Result | Finding ID |
|------|--------|-----------------|--------|------------|
| Services (desktop) | "Talk to us" link (15 SemiBold accent + arrow) | #contact | ✅ | — |
| Services (mobile) | "Talk to Us" (Primary, full width) | #contact | ✅ | — |

All 13 step 1 buttons were re-tested and still work (menu actions, Esc, focus return, links). **Buttons in code not in spec:** none.

## Not verified (round 2)
- Safari, Firefox and real touch swiping on a phone (Edge desktop emulation only).
- That the user approved the `config/company.json` change. This comes from the builder's report. The file content looks correct.

## Fix list for builder (round 2)
_Send this section to the builder agent. None of these block step 3._
1. [L-8] In `components/ui/Button.tsx`, add `my-[1.5px]` to the `secondary` and `onDark` root classes so the outlined buttons take 47px in layout like Figma. Check that the hero divider is at y 689 (1440) and 642 (390).
2. [M-3] **Waiting on the user. Don't change anything yet.** If the user approves, add a `muted-on-surface` token (#6B6B6B), or darken `muted` to #6B6B6B, and use it for muted text on `surface` backgrounds.
3. [L-9] No action.

## Next steps (round 2)
- [ ] User: decide on M-3 (contrast of muted text on surface).
- [ ] Builder: apply L-8 (one class) with step 3 (Projects).
- [ ] Reviewer: re-check L-8 (and M-3 if approved) in the step 3 review.
- [ ] User: review and approve this report.

---

# Round 1: Step 1 (setup, tokens, components, Header, mobile menu, Hero)

_Scope: project setup, design tokens, shared UI components, sticky Header, mobile menu overlay, Hero._

## Verdict: PASS WITH NOTES

Step 1 matches the Figma frames at 1440 and 390 to within about 1 to 5px. Every step 1 button does what the spec says. Lint, type check, Prettier, build and audit are all clean. Two Medium issues remain and should be fixed before or with step 2: the hero highlights break at 1024px, and the open mobile menu lets the page behind it scroll. Everything else is Low polish.

| Critical | High | Medium | Low |
|----------|------|--------|-----|
| 0 | 0 | 2 | 7 |

## Checks run
| Check | Command | Result |
|-------|---------|--------|
| Format | `npx prettier --check app components lib scripts` | Pass, all files formatted |
| Lint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Type check | `npm run typecheck` | Pass |
| Tests | n/a | None yet. Step 1 has no business logic. Tests for the form come with the Contact step. |
| Build | `npm run build` | Pass. `/` prerendered as static |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| App started locally | `npm run dev` | Started and served `/` with 200. Dev server stopped after review. |
| Screenshots | `npm run shoot -- http://localhost:3000 review1` | `review/shots/review1-desktop.png` and `review1-mobile.png` saved |
| Behaviour (Playwright, Edge) | scratch script | Menu: focus starts on Close, Tab wraps (Close → About … Call → Close), Esc closes and returns focus to "Open menu", a link click closes the menu and goes to `#projects`. Header stays at top 0 after scrolling. CLS = 0. |
| Browser console | Playwright at 320/390/768/1024/1280/1440 | No app errors. One `404 /favicon.ico` (L-5). The rest is the normal React DevTools and HMR messages. |

## Findings

### Medium

#### M-1: Hero highlights break at 1024px
- **Location:** `components/sections/Hero.tsx:55`, `components/ui/Stat.tsx:11`
- **Category:** UI (responsive)
- **Evidence:** At 1024 the content is 944 wide, so each of the 4 columns is about 218px. The 40px values don't fit. "End-to-end" wraps as "End-to- / end", and "Coimbatore" runs about 11px past the right content edge (to x≈995, padding edge 984). See screenshot `w1024.png` (reproduce below). 1280 and 1440 are fine.
- **Impact:** The desktop layout looks broken on common laptop and tablet-landscape widths. The spec says in-between widths "just have to look clean".
- **How to reproduce:** Open `/` at 1024×900 and look at the highlights row.
- **Fix:** Use an existing size token between `lg` and `xl`. In `Stat.tsx` change the hero size to `"text-26 leading-108 tracking-display lg:text-32 xl:text-40"` (this includes the L-2 fix). 32px fits the 218px columns, and 1280+ keeps the 40px design size. Also add `whitespace-nowrap` to the value span so a hyphen never splits "End-to-end".

#### M-2: Page behind the open mobile menu still scrolls and stays exposed
- **Location:** `components/layout/MobileMenu.tsx:46-76`, `:99-106`
- **Category:** Accessibility / UX
- **Evidence:** With the menu open at 390, a mouse wheel or touch scroll moved the page behind it (`scrollY` went from 0 to 18). `body` overflow stays `visible` and `main` is not `inert`. The Tab trap works, but a screen reader's virtual cursor can still reach the page content behind the dialog.
- **Impact:** On phones the page scrolls behind the overlay, so after closing, the visitor is not where they were. Screen-reader users can leave the "modal" menu.
- **How to reproduce:** At 390 wide, open the menu and scroll or swipe. Then close it. The page has moved.
- **Fix:** In the `isOpen` effect, set `document.documentElement.style.overflow = "hidden"` and restore the previous value in the cleanup. Also mark the rest of the page inert while open, for example by setting `inert` on `<main>` (and on the future footer) in the effect and removing it in the cleanup.

### Low

#### L-1: Outlined buttons draw the border inside, but Figma draws it outside
- **Location:** `components/ui/Button.tsx:17`, `:21`
- **Category:** UI
- **Evidence:** "View Our Work" in Figma is 192×47 (y 602–648, a 1.5px stroke outside a 44px box). The build is 190×44 (y 601–644), the same height as the Primary button. The same applies to the mobile "View Our Work" and the menu "Call +91 XXXXX XXXXX" (design 47 tall, build 44).
- **Impact:** The outlined pills look slightly smaller than in the design, and the label sits 1.5px tighter to the edge.
- **Fix:** Replace `border-[1.5px] border-white` / `border-ink` with an outside ring that doesn't change layout: `ring-[1.5px] ring-white` / `ring-ink`. The ring is a box-shadow, so it doesn't clash with the focus outline.

#### L-2: Mobile hero stat values use 125% line-height and -1% tracking; Figma uses 108% and -2%
- **Location:** `components/ui/Stat.tsx:11`
- **Category:** UI
- **Evidence:** At 390 the labels sit 3–5px lower than in the design. Design: "End-to-end" glyph top at 676 and label at 708. Build: 673 and 708 for row 1, and for row 2 design 753/785, build 754/790. "End-to-end" also ends at x=361 in the build and 358 in the design, which fits -2% tracking. Like spec notes 2 and 3, the Figma stat keeps the 40px style's 108% / -2% when it is shrunk to 26px.
- **Fix:** Covered by the M-1 class string: `text-26 leading-108 tracking-display` for the hero size below `lg`.

#### L-3: Button badge arrow is 2px smaller and thinner than in Figma
- **Location:** `components/ui/Button.tsx:65`
- **Category:** UI
- **Evidence:** Lime pixel bounding box of the arrow in the header "Start a Project" badge: design 14×12, build 12×10. `size={12}` scales the whole 14×14 viewBox down to 12, so the stroke drops to about 1.7px. The spec's "12px" is the drawn arrow length (path from x=1 to x=13), not the box.
- **Fix:** Remove `size={12}` so the icon renders at its native 14×14. This also matches the mobile menu arrows, which already use 14.

#### L-4: 3px horizontal scroll at 320px
- **Location:** `components/sections/Hero.tsx:55`
- **Category:** UI (responsive / reflow)
- **Evidence:** At 320, `scrollWidth` is 323. "Coimbatore" at 26px (about 152px) doesn't fit its 128px column.
- **Fix:** Below 360px, use `gap-x-4` and a 22px value (`max-[359px]:gap-x-4` on the grid and `max-[359px]:text-22` on the hero stat value). Or, simpler, use `min-w-0` with `[overflow-wrap:anywhere]` on the value. Either way, check that 320 has no horizontal scroll.

#### L-5: `/favicon.ico` returns 404 (console error)
- **Location:** `app/` (no `icon` file), `public/` (no favicon)
- **Category:** Bug (console)
- **Evidence:** `curl http://localhost:3000/favicon.ico` → 404. The browser console shows "Failed to load resource: 404".
- **Fix:** Add `app/icon.svg` with the logo mark (32×32 accent square, radius 8, "V" ExtraBold ink). This is not in the spec, so ask the user first. Otherwise leave it until branding is final.

#### L-6: Desktop nav hover colour is an addition not in the spec
- **Location:** `components/layout/Header.tsx:29` (`transition-colors hover:text-white`)
- **Category:** UI (spec deviation, needs approval)
- **Evidence:** Spec section 4.1 gives no hover state. Build-summary note 7 flags it. The project brief says "Don't add … anything".
- **Fix:** Keep it if the user approves. Otherwise remove `transition-colors hover:text-white`. Not a blocker.

#### L-7: Location text in the Hero and mobile menu isn't read from config
- **Location:** `components/sections/Hero.tsx:15`, `components/layout/MobileMenu.tsx:10`
- **Category:** Quality (content source)
- **Evidence:** "Coimbatore" / "Tamil Nadu, India" and "Coimbatore, Tamil Nadu" are constants in components. CLAUDE.md says company details must come from `config/company.json`. The builder may not edit that file (build-summary note 4). The strings match the spec copy exactly.
- **Fix:** No change for the builder now. The user decides whether to add a `location` field (for example `{ "city": "Coimbatore", "region": "Tamil Nadu", "country": "India" }`) to `company.json`. If they do, read it in both components.

Also minor and optional: `scroll-padding-top` is 68/80px, but the header is 69/81px with its 1px border (`app/globals.css:141`, `:146`). Use 69/81 if you touch that file.

## Builder decisions (requested verdicts)
| Decision | Verdict |
|---|---|
| Hero value line letter-spacing 0 instead of -1% | **Correct.** The build wraps on the same words as Figma (3 lines, glyph rows 478/508/538 vs 479/509/539, same right edges 736/703). |
| Hero pill line-height 120% instead of 150% | **Correct.** Pill height matches exactly: 35px desktop (y 193–227 in both), 30px mobile. |
| `scroll-padding-top` anchor offset | **Accepted.** Good for usability. See the 1px note above. |
| 2px lime focus ring (`:focus-visible`, offset 2) | **Accepted.** Checked: `rgb(182,242,58)`, 2px, visible on dark and around the lime button thanks to the offset gap. Add an ink variant for light sections in step 2, as the builder noted. |
| White hover on desktop nav links | **Needs user approval** (L-6). Not a blocker. |
| Tailwind v4 tokens in `@theme`, no `tailwind.config.ts` | Accepted. The defaults are reset (`--color-*: initial` etc.), so only spec tokens are available. Every colour, radius and shadow matches spec section 1. |
| Logo is not a link | Accepted. It matches the spec's action table. |

## Visual comparison (1440 and 390)
Measured with row/column pixel bands on `design/parts/*-part1.png` vs `review/shots/review1-*.png`.

**Desktop 1440:** Header (44px row at y 18–61, border at y 80), logo, nav positions, phone and CTA all match within 2px. Pill matches exactly. H1 is 2 lines with the same wrap and widths (x 120–1032), 1px higher. Value line is the same 3-line wrap, 1px higher. CTAs are 1–2px higher, and "View Our Work" is 3px shorter (L-1). Highlights border is at y 685 vs 689 and values 4px higher, caused by the small offsets above. Column positions match (120/426/732/1038). Badge arrows are smaller (L-3). Text on dark (pill, "View Our Work", phone) looks slightly heavier in Edge on Windows than in the Figma render. That is OS font rasterisation, not a code issue (weights are 600 as specified).

**Mobile 390:** Header, call and menu buttons (44×44) match exactly. The pill is 2px wider. H1 has 4 lines with the same breaks and is 1–2px higher. The value line is the same 4 lines. The full-width buttons have the label left and the badge right, as specified. The outlined button is 44 vs 47 tall (L-1). The stats grid is 2×2 at columns 20/207 as designed, but the labels sit 3–5px low (L-2).

**Mobile menu at 390 vs `design/03-states.png`:** Header row with logo and a 44 close button, 4 link rows (76px pitch, 28 ExtraBold, lime arrows, dark-3 dividers), Primary and OnDark full-width buttons, and the location line all match within about 1–3px. The only visible difference is the OnDark button height (L-1).

**Responsive:** 768 has no overflow. The mobile layout with full-width buttons is clean. 1024 has broken highlights (M-1). 1280 is clean, and the header has enough room. 320 has 3px of overflow (L-4).

## Security summary
- Secrets found in code: none. No `.env` or `.env.local` exists yet. The project is not a git repo, so there is no history to check.
- **Keys to rotate:** none.
- `.env` git-ignored: yes (`.env`, `.env*.local`). `.env.example` complete: yes (`NEXT_PUBLIC_FORMSPREE_ID`, a placeholder value as the spec asks).
- Input validation, auth, injection, XSS: nothing to check in step 1. There are no inputs, no API routes and no `dangerouslySetInnerHTML`.

## UI vs design-spec.md
| Page | Route | Layout | Components | Tokens | States | Accessibility | Notes |
|------|-------|--------|------------|--------|--------|---------------|-------|
| Homepage (step 1 sections: Header, Mobile menu, Hero) | `/` | ✅ 1440/390. ⚠️ 1024 (M-1) | ✅ Button, Tag, Logo, Stat, Eyebrow, Icon (all 22 spec icons with exact paths and stroke widths, plus the config key map) | ✅ only spec tokens. `border-[1.5px]` is the spec's exact border width. | Menu open/closed ✅ | ✅ one H1, aria-labels on icon buttons, SVGs `aria-hidden`, visible focus, focus trap + Esc + focus return, touch targets ≥ 44 (call/menu/close 44×44, menu links 350×76, buttons 44 tall). ⚠️ background not inert (M-2) | Metadata title, description, OG and `lang="en"` from config ✅ |

Contrast (WCAG AA): muted-dark #A3A3A3 on ink ≈ 7.9:1. nav #D4D4D4 on ink ≈ 13:1. pill-text on ink ≈ 15:1. ink on accent ≈ 14:1. Accent on ink ≈ 14:1. All pass.

Performance: Plus Jakarta Sans via `next/font/google` (400/500/600/800, `display: swap`, preloaded). Sticky header is in normal flow, so CLS = 0. `MobileMenu.tsx` is the only `"use client"` file. Smooth scroll is turned off under `prefers-reduced-motion` (checked: `scroll-behavior: auto`).

Rules: no code comments (the only `//` and `/*` matches are inside strings and globs). The phone is not hardcoded. The placeholder "+91 XXXXX XXXXX" comes from the spec, and every phone link resolves to `#contact` while `company.json` still has `<ADD NUMBER>` (header phone, mobile call button, menu "Call" button). Tagline, about[0], logo text, SEO and the service count come from config. `config/` and `design/` were not changed (no files newer than the build). `public/videos/` and `assets/` have new files for other projects (ironforge, kari-motors, urbanbites). These come from the separate capture workflow that owns those folders, not from this build. No step 1 code references them.

## Button coverage: 13 of 13 verified (step 1 scope)
| Page | Button | Expected action | Result | Finding ID |
|------|--------|-----------------|--------|------------|
| Header (desktop) | About / Services / Projects / Contact | Smooth scroll to #about/#services/#projects/#contact | ✅ (anchors with `scroll-smooth` and the header offset) | L-6 (hover) |
| Header (desktop) | Phone "+91 XXXXX XXXXX" | `tel:` from config. Placeholder → #contact | ✅ `#contact` | — |
| Header (desktop) | "Start a Project" (Primary) | #contact | ✅ | L-3 |
| Header (mobile) | Call button (44, accent) | `tel:`. Placeholder → #contact | ✅ `#contact`, aria-label "Call +91 XXXXX XXXXX" | — |
| Header (mobile) | Menu button | Open the mobile menu | ✅ aria-expanded/controls, focus moves to Close | M-2 |
| Mobile menu | Close button | Close the menu | ✅ focus returns to the trigger | — |
| Mobile menu | Esc | Close the menu | ✅ | — |
| Mobile menu | About / Services / Projects / Contact | Close the menu and go to the section | ✅ (checked with #projects) | — |
| Mobile menu | "Start a Project" (Primary, full width) | #contact and close | ✅ | — |
| Mobile menu | "Call +91 XXXXX XXXXX" (OnDark, full width) | `tel:`. Placeholder → #contact | ✅ | L-1 |
| Hero | "Start a Project" (Primary) | #contact | ✅ | L-3 |
| Hero | "View Our Work" (OnDark) | #projects | ✅ | L-1 |
| Hero (mobile) | Both CTAs full width, label left / badge right | Stacked, gap 12 | ✅ | — |

**Buttons in code not in spec:** none.

## Not verified
- Real `tel:` dialling, because the phone number is still a placeholder.
- Screen-reader output with a real screen reader. The ARIA was checked in code and the DOM only.
- Safari and Firefox rendering. Only Edge (Chromium) was available to Playwright.
- Whether the new files in `public/videos/` and `assets/` are expected. They belong to the other workflow that owns those folders.

## Fix list for builder
_Send this section to the builder agent. Fix in order, then re-run the reviewer._
1. [M-1] In `components/ui/Stat.tsx`, set the hero size to `"text-26 leading-108 tracking-display lg:text-32 xl:text-40"` and add `whitespace-nowrap` to the value span. Check at 1024 that "End-to-end" is on one line and "Coimbatore" stays inside the 984px content edge. Check that 1280 and 1440 are unchanged.
2. [M-2] In `components/layout/MobileMenu.tsx`, lock page scroll while the menu is open: save `document.documentElement.style.overflow`, set it to `"hidden"`, and restore it in the cleanup. Also set `inert` on `<main>` (and on the footer later) while it is open, and remove it in the cleanup.
3. [L-1] In `components/ui/Button.tsx`, replace `border-[1.5px] border-ink` / `border-white` with `ring-[1.5px] ring-ink` / `ring-white`, so the outline sits outside the 44px box as in Figma (visual 47px).
4. [L-2] Covered by fix 1 (`leading-108 tracking-display` on the 26px mobile value).
5. [L-3] In `components/ui/Button.tsx:65`, remove `size={12}` so the arrow renders at its native 14×14.
6. [L-4] Make sure 320px has no horizontal scroll. For example, add `max-[359px]:gap-x-4` to the hero highlights grid and use a 22px value below 360px.
7. [L-5] Optional, ask the user first: add `app/icon.svg` with the logo mark to stop the favicon 404.
8. [L-6] Waiting on the user: keep or remove the nav `hover:text-white`.
9. [L-7] Waiting on the user: add a `location` field to `config/company.json` if they want the location text to come from config. Then read it in `Hero.tsx` and `MobileMenu.tsx`.
10. Optional: set `scroll-padding-top` to 69px / 81px in `app/globals.css` to include the header's 1px border.

## Next steps
- [ ] Builder applies fixes 1–6 (with step 2 or before it). The reviewer re-checks them in the step 2 review.
- [ ] User decides on L-5, L-6 and L-7.
- [ ] User reviews and approves this report.
