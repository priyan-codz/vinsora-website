# VINSORA Design Spec (source of truth = Figma, screenshots in /design)

All values below are the exact values used to draw the Figma frames. Use only these. Reference screenshots:
- `design/01-homepage-desktop.png` (1440 wide), split into `design/parts/desktop-part1..6.png` (1000px slices)
- `design/02-homepage-mobile.png` (390 wide), split into `design/parts/mobile-part1..6.png` (1300px slices)
- `design/03-states.png`: form states, open mobile menu, open service dropdown, project card hover, developer notes
- `design/04-project-detail-desktop.png` (scaled to 1264 wide, real width 1440)
- `design/05-project-detail-mobile.png` (390 wide), split into `design/parts/detail-mobile-part1..4.png`

Reviewers compare the built page at 1440px and 390px viewports against these.

## 1. Tokens (put in tailwind config, nothing else)

### Colours
| Token | Hex | Use |
|---|---|---|
| white | #FFFFFF | page bg, cards |
| surface | #F2F2F0 | light section bg, light cards, light tags |
| ink | #111111 | text, dark sections, dark cards |
| muted | #737373 | secondary text on light |
| accent | #B6F23A | lime: primary buttons, highlights, icon boxes |
| accent-hover | #A3DE22 | primary button hover |
| dark-2 | #1C1C1C | call card bg on dark |
| dark-3 | #2A2A2A | borders/dividers on dark, dark tag bg, icon circles on dark |
| line-dark | #3A3A3A | outline pills/buttons on dark (eyebrow pill, menu button, socials) |
| muted-dark | #A3A3A3 | secondary text on dark, client-logo text |
| nav | #D4D4D4 | desktop nav links |
| pill-text | #E5E5E5 | eyebrow pill text, dark tag text |
| border | #D9D9D6 | inputs, filter chips, divider lines on light |
| card-border | #E8E8E5 | service card border |
| error | #D93636 | error borders, helper text, alert icon |
| error-bg | #FDECEC | error banner bg |
| error-text | #A32020 | error banner title |
| solution | #5C8A00 | "Our solution" eyebrow |
| linkedin | #0A66C2 | LinkedIn circle in contact section |
| map | #E7EAE3 | map fallback bg |
| shot-from / shot-to | #E9E9E6 / #DADAD6 | screenshot placeholder gradient (top to bottom) |
| shot-text | #9A9A96 | "Screenshot" placeholder text |

### Typography
- Family: Plus Jakarta Sans. Weights: Regular 400, Medium 500, SemiBold 600, ExtraBold 800.
- Default rules unless a size says otherwise: size >= 32 → line-height 108%, letter-spacing -2%. Size 20–31 → line-height 125%, letter-spacing -1%. Size < 20 → line-height 150%, letter-spacing 0.
- Eyebrow labels: UPPERCASE, SemiBold, letter-spacing 10%, line-height 120%. 13px on desktop, 12px on mobile. Colour muted (or accent / solution where noted).

### Radius
pill 999px · card 20px · large card 24px (form card, vision/mission desktop, screenshot placeholders) · input 12px · video 12px · icon box 16px (56px box) / 14px (48px box) · logo mark 8px · number badge 12px · dropdown option 8px

### Shadows
- dropdown: 0 8px 24px rgba(0,0,0,0.12)
- project card hover: 0 16px 40px rgba(182,242,58,0.25), plus a 2px inside border in accent

### Layout
- Desktop frame 1440, content width 1200, side padding 120.
- Mobile frame 390, side padding 20.
- Spacing is always the px values below (multiples of 4/8).
- Responsive: mobile layout below `lg` (1024px), desktop layout at 1024px and up. Desktop content is centred at max 1200 and side padding shrinks between 1024 and 1440. Only the 1440 and 390 views are designed and reviewed. Everything in between just has to look clean.

## 2. Icons (inline SVG, copied from the Figma vectors; no icon library)
Stroke icons use `fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"`.

| Name | viewBox | Stroke | Path |
|---|---|---|---|
| arrow-right | 0 0 14 14 | 2 | M1 7L13 7M8 2L13 7L8 12 |
| arrow-left | 0 0 14 14 | 2 | M13 7L1 7M6 2L1 7L6 12 |
| chevron-down | 0 0 12 7 | 2 | M1 1L6 6L11 1 |
| chevron-up | 0 0 12 7 | 2 | M1 6L6 1L11 6 |
| tick-small | 0 0 12 10 | 2 | M1 5L4.5 8.5L11 1 |
| tick-success | 0 0 24 17 | 3 | M1 9L8 16L23 1 |
| close | 0 0 14 14 | 2 | M1 1L13 13M13 1L1 13 |
| menu | 0 0 24 24 | 1.75 | M4 7L20 7M4 12L20 12M4 17L20 17 |
| play (filled) | 0 0 14 16 | fill | M0 0L14 8L0 16Z |
| phone (filled) | 0 0 22 22 | fill | M5 2L9 2L11 7L8.5 8.5C9.5 10.5 11.5 12.5 13.5 13.5L15 11L20 13L20 17C20 18.5 18.5 20 17 20C9 19.5 2.5 13 2 5C2 3.5 3.5 2 5 2Z |
| pin | 0 0 24 24 | 1.75 | M12 21C12 21 5 14.5 5 9.5C5 5.5 8 3 12 3C16 3 19 5.5 19 9.5C19 14.5 12 21 12 21Z |
| svc-websites | 0 0 24 24 | 1.75 | M12 3C7 3 3 7 3 12C3 17 7 21 12 21C17 21 21 17 21 12C21 7 17 3 12 3ZM3 12L21 12M12 3C9.5 6 9.5 18 12 21M12 3C14.5 6 14.5 18 12 21 |
| svc-custom-software | 0 0 24 24 | 1.75 | M8 7L3 12L8 17M16 7L21 12L16 17M14 4L10 20 |
| svc-automation | 0 0 24 24 | 1.75 | M13 2L4 14L12 14L11 22L20 10L12 10Z |
| svc-desktop-apps | 0 0 24 24 | 1.75 | M3 4L21 4L21 16L3 16ZM8 20L16 20M12 16L12 20 |
| svc-web-apps | 0 0 24 24 | 1.75 | M3 3L10 3L10 12L3 12ZM14 3L21 3L21 8L14 8ZM14 12L21 12L21 21L14 21ZM3 16L10 16L10 21L3 21Z |
| svc-ui-ux | 0 0 24 24 | 1.75 | M12 19L19 12L22 15L15 22ZM18 13L16.5 5.5L2 2L5.5 16.5L13 18ZM2 2L9.6 9.6 |
| svc-maintenance | 0 0 24 24 | 1.75 | M14.7 6.3C14.3 6.7 14.3 7.3 14.7 7.7L16.3 9.3C16.7 9.7 17.3 9.7 17.7 9.3L21.5 5.5C22.5 8.5 21 12 18 13C16.5 13.5 15 13.3 13.7 12.7L6.5 19.9C5.7 20.7 4.3 20.7 3.5 19.9C2.7 19.1 2.7 17.7 3.5 16.9L10.7 9.7C10 8.4 9.8 6.9 10.4 5.4C11.4 2.4 14.9 0.9 17.9 1.9Z |
| val-innovation | 0 0 24 24 | 1.75 | M9 18L15 18M10 22L14 22M12 2C8 2 5 5 5 9C5 11.5 6.5 13.5 8 14.5L8 16L16 16L16 14.5C17.5 13.5 19 11.5 19 9C19 5 16 2 12 2Z |
| val-integrity | 0 0 24 24 | 1.75 | M12 2L20 5L20 11C20 16 16.5 20 12 22C7.5 20 4 16 4 11L4 5ZM8.5 12L11 14.5L15.5 9.5 |
| val-quality | 0 0 24 24 | 1.75 | M12 2L15 8.5L22 9.3L17 14L18.2 21L12 17.6L5.8 21L7 14L2 9.3L9 8.5Z |
| val-collaboration | 0 0 24 24 | 1.75 | M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11ZM2 21C2 17 5 14 9 14C13 14 16 17 16 21M16 3.5C17.8 4 19 5.4 19 7C19 8.6 17.8 10 16 10.5M18 14.5C20.5 15.3 22 17.8 22 21 |
| val-learning | 0 0 24 24 | 1.75 | M2 9L12 4L22 9L12 14ZM6 11L6 16C6 16 8.5 19 12 19C15.5 19 18 16 18 16L18 11M22 9L22 15 |
| linkedin | text "in", ExtraBold, white, ~38% of the circle size, centred (as in Figma) | | |

The service and value icons in config use these keys: globe→svc-websites, code→svc-custom-software, zap→svc-automation, monitor→svc-desktop-apps, layout-dashboard→svc-web-apps, pen-tool→svc-ui-ux, wrench→svc-maintenance, lightbulb→val-innovation, shield-check→val-integrity, badge-check→val-quality, users→val-collaboration, graduation-cap→val-learning.

## 3. Components

**Button** (pill, height 44): padding 6px 6px 6px 22px, gap 14, label 16 SemiBold line-height 120%, badge 32×32 circle with arrow-right (12px) centred.
| Variant | Bg | Border | Label | Badge | Arrow |
|---|---|---|---|---|---|
| Primary | accent (hover accent-hover) | none | ink | ink | accent |
| Secondary | transparent | 1.5px ink | ink | ink | white |
| OnDark | transparent | 1.5px white | white | accent | ink |
On mobile, full-width buttons put the label on the left and the badge on the right (justify-between).

**Tag** (pill): padding 6px 12px, 13 SemiBold line-height 120%. Accent = accent bg / ink text. Light = surface / ink. OnDark = dark-3 / pill-text.

**Logo**: 32×32 accent square (radius 8) with "V" 18 ExtraBold ink, gap 10, then "VINSORA" 20 ExtraBold, letter-spacing 6%, white on dark / ink on light. Text comes from config `logoText`.

**Stat**: column gap 4. Value 40 ExtraBold (mobile hero 26). Label 14 Regular. Dark theme: white / muted-dark. Light theme: ink / muted.

**Video placeholder / video**: 16:9, radius 12, overflow hidden. With no video: linear gradient 135deg from the project tint to #141414 (default #2E2E2E → #161616). Centred play button 56 accent circle with the play icon (14×16, ink, shifted 2px right). Caption chip top-left (12px inset): padding 4px 8px, black 45% bg, pill, 11 SemiBold white, "Preview · autoplay, muted, loop". Duration chip bottom-right (12px inset): black 60% bg, 12 SemiBold white.
With a video (card preview): `<video autoPlay muted loop playsInline preload="metadata" poster=poster.jpg>`. The poster shows until it loads. With prefers-reduced-motion, don't autoplay: show the poster and play button only.

**Project card** (desktop width 384, mobile 300): ink bg, radius 20, padding 12. Video full width (desktop 360×203, mobile 276×155). Content padding 20px 12px 12px 12px, gap 12: meta row (Accent tag with the type label, plus the year 13 Medium muted-dark, space-between). Title 22 ExtraBold white. Description 15 Regular muted-dark. Link row (padding-top 8, gap 8): "View Details" 15 SemiBold accent + arrow-right accent. Cards in a row are equal height. The whole card is one link to `/projects/<slug>`. Hover: lift 4px, 2px accent inside border, project shadow, preview plays.

**Service card** (desktop 282 wide, mobile full width): white bg, 1px card-border, radius 20, padding 28 (mobile 24), gap 16. Icon box 48 accent radius 14 with a 24px icon in ink. Title 20 ExtraBold. Description 15 Regular muted line-height 150%. Equal height per row.

**Value card** (220 wide): surface bg, radius 20, padding 24, gap 14. Icon box 48 radius 14 accent. Title 18 ExtraBold. Description 15 Regular muted line-height 150%. Equal height.

**Form field**: column gap 8. Label 14 SemiBold line-height 120% ink. Input height 52, radius 12, white bg, 1px border, padding 0 16, text 16 Regular (placeholder muted). Focus: 2px ink border. Error: 2px error border, then a helper line 13 Medium error. Select: chevron-down at the right, native select styled to match. Textarea: height 140, padding 14px 16px.

**Section heading**: eyebrow then H2, gap 16 (About heading gap 20).

## 4. Homepage desktop (1440) — section by section

1. **Header (sticky, top 0)**: ink bg, padding 18px 120px, bottom border 1px white at 8% opacity. Row space-between, centred vertically: Logo · Nav (gap 40: About, Services, Projects, Contact; 16 Medium nav colour, anchor links to sections) · Actions (gap 24): phone 16 SemiBold white (tel: link) + Primary "Start a Project" (→ #contact).
2. **Hero**: ink bg, padding 112px 120px 96px, column gap 40.
   - Eyebrow pill: 1px line-dark border, padding 8px 16px, gap 10, 8px accent dot, "Websites · Software · Business Automation" 14 SemiBold pill-text.
   - H1: tagline from config, 80 ExtraBold, line-height 102%, letter-spacing -2%, white, max width 980. The words "for growth" are accent.
   - Value line: config about[0], 20 Regular muted-dark, line-height 150%, max width 680.
   - CTAs (gap 16): Primary "Start a Project" (→ #contact), OnDark "View Our Work" (→ #projects).
   - Highlights: padding-top 40, 1px dark-3 top border, 4 equal columns gap 24, Stat dark: "7"/"Core services", "End-to-end"/"Design, build & support", "1 team"/"One point of contact", "Coimbatore"/"Tamil Nadu, India".
3. **About** (id about): white, padding 120, column gap 72.
   - Row gap 80: left 420 wide (eyebrow "About us", H2 "About VINSORA" 48 ExtraBold). Right (gap 20): about[0] 22 SemiBold ink line-height 145% letter-spacing -1%, then about[1] and about[2] 18 Regular muted line-height 155%.
   - Vision & Mission row, gap 24, equal height. Vision card: ink, radius 24, padding 48, gap 20, eyebrow "Our vision" (accent), vision text 24 SemiBold white line-height 140% letter-spacing -1%. Mission card: surface, radius 24, padding 48, gap 20, eyebrow "Our mission", mission[0] 20 SemiBold ink line-height 145% letter-spacing -1%, mission[1] 17 Regular muted line-height 155%.
   - Values: eyebrow "Our values", gap 24, then 5 Value cards in one row, gap 24, equal width and height.
4. **Services** (id services): surface bg, padding 120, gap 56. Eyebrow "Services", H2 "Our services" 48. Grid of 4 columns (282 each), gap 24, rows equal height: 7 Service cards in config order, then a CTA tile: ink bg, radius 20, padding 28, gap 14, 48 accent circle with the filled phone icon in ink, "Not sure what you need?" 20 ExtraBold white, "Tell us about your project and we'll suggest the right solution." 15 Regular muted-dark, link "Talk to us" 15 SemiBold accent + arrow (→ #contact).
5. **Projects** (id projects): white, padding 120, gap 40. Eyebrow "Our Projects", H2 "Recent work we're proud of." 48. Filter chips (wrap, gap 8): padding 10px 18px, pill, 15 SemiBold. Active = ink bg, white text. Inactive = 1px border, ink text. Labels: All, Websites, Custom Software, Automation, Desktop Apps, Web Apps & Dashboards, UI/UX, Maintenance & Support. Clicking a chip filters the cards by type. Grid of 3 columns (384), column gap 24, row gap 32. CTA row (centred, gap 24, padding-top 16): "Have a project like these in mind?" 18 Medium ink + Secondary "Discuss Your Project" (→ #contact).
6. **Contact** (id contact): ink bg, padding 120, row gap 64.
   - Left column 500 wide, gap 28: eyebrow "Start a project" (accent); H2 "Let's build something great together." 48 white.
   - Call card: dark-2 bg, 1px dark-3 border, radius 20, padding 24, row gap 16. 48 accent circle with the phone icon, then a column (gap 4): "Call us directly" 14 Medium muted-dark and the phone 28 ExtraBold accent line-height 120% (tel: link).
   - Address row (gap 14, top-aligned): 40 dark-3 circle with the pin icon in white, then a column: "Address" 13 Medium muted-dark and the 3 address lines 16 SemiBold white line-height 145%.
   - LinkedIn row (gap 14, centred): 40 linkedin-blue circle with "in", then "LinkedIn" 13 Medium muted-dark and "Connect with us" 16 SemiBold white. Opens the config URL in a new tab with rel noopener noreferrer.
   - Map: full column width, height 220, radius 20, overflow hidden. Google Maps iframe embed (config mapEmbedUrl, loading lazy, title "VINSORA location map"). Overlays: label card top-left (16 inset, white, radius 12, padding 10px 14px: "VINSORA" 14 ExtraBold ink + "Malumichampatti, Coimbatore" 13 Regular muted). "Open in Google Maps" pill bottom-right (16 inset, ink bg, padding 10px 14px, gap 8, 13 SemiBold white + accent arrow) linking to the Google Maps search of the address in a new tab.
   - Right: Request form card, white, radius 24, padding 40, gap 24, fills the remaining width. See section 6.
7. **Footer**: ink bg, 1px dark-3 top border, padding 64px 120px 40px, gap 48.
   - Top row space-between. Brand column (gap 16): Logo, tagline 15 Regular muted-dark max width 260, a 40 dark-3 circle with "in" (LinkedIn, new tab). Link columns (gap 64), each column gap 12, heading 14 SemiBold white, links 15 Regular muted-dark line-height 130%. Company: About, Services, Projects, Contact (anchors). Services: the 7 short labels (link to #services). Contact: phone (tel:), then the 3 address lines.
   - Bottom row: 1px dark-3 top border, padding-top 24, space-between: "© 2026 VINSORA. All rights reserved." 14 muted-dark · "Privacy Policy · Terms" 14 muted-dark (plain text, no pages exist yet).

## 5. Homepage mobile (390) — differences from desktop
- **Header**: padding 12px 20px. Logo, then (gap 10) a 44 accent call button (phone icon, tel:) and a 44 menu button (1px line-dark border, transparent, white menu icon) that opens the mobile menu.
- **Mobile menu** (design/03-states.png "Mobile menu · open"): full-screen ink overlay. Header row (padding 12px 20px, bottom border dark-3) with Logo and a 44 close button (1px line-dark border, white close icon). Links (padding 16px 20px): About, Services, Projects, Contact, each a row with padding 20px 0, bottom border dark-3, 28 ExtraBold white, accent arrow on the right. Actions (padding 24px 20px 32px, gap 12): full-width Primary "Start a Project" and OnDark "Call <phone>". Then "Coimbatore, Tamil Nadu" 15 Medium muted-dark. Clicking a link closes the menu. Esc closes it. Focus is trapped while open.
- **Hero**: padding 48px 20px 56px, gap 28. Pill padding 6px 12px, text 13 "Websites · Software · Automation". H1 44, line-height 104%. Value line 16. CTAs stacked full width, gap 12. Highlights 2×2 (each 163 wide, gap 24, row gap 24, padding-top 28), value 26.
- **About**: padding 72px 0, gap 24. Inner block padding 0 20, gap 20: eyebrow, H2 "About VINSORA" 32 line-height 110%, about[0] 18 SemiBold line-height 145%, about[1] and about[2] 16 Regular muted line-height 155%. Vision card: ink, radius 20, padding 24, gap 14, text 18 SemiBold white line-height 145%. Mission card: surface, radius 20, padding 24, gap 14, mission[0] 17 SemiBold, mission[1] 15 Regular muted. "Our values" eyebrow (padding 16px 20px 0). Values in a horizontal swipe row (padding 0 20, gap 16, cards 220 wide, equal height, scroll-snap, no scrollbar).
- **Services**: surface, padding 72px 20px, gap 20. H2 "Our services" 32. Cards stacked full width, gap 12, padding 24 (top margin 8 before the list). CTA tile (ink, radius 20, padding 24, gap 12, no icon): title 20, text 15, full-width Primary "Talk to Us".
- **Projects**: padding 72px 0, gap 24. Heading padding 0 20, H2 32. Filter chips in a horizontal scroll row (padding 0 20, gap 8, chip padding 10px 16px, 14px text). Cards in a horizontal swipe carousel (padding 0 20, gap 16, card 300 wide, equal height, scroll-snap). Dots row centred (gap 6): active 20×8 ink pill, others 8×8 border colour, synced to the scroll position. "Swipe to see more projects" 13 Medium muted (centred). Full-width Secondary "Discuss Your Project" (padding 0 20).
- **Contact**: ink, padding 72px 20px, column gap 24. H2 32. Call card stacked (padding 20, gap 16): "Call us directly", phone 26, full-width Primary "Call Now" (tel:). Address (lines 15), LinkedIn, map height 200 (overlays at 12 inset, label 13/12, button 12px text). Form card: radius 20, padding 24, gap 20, title 24, "Fields marked * are required." 14. Fields stacked, privacy line 13, full-width Primary "Send Request".
- **Footer**: padding 48px 20px 32px, gap 28. Brand column (gap 12). Columns wrap: Company 163, Services 163, Contact full width (350). Column gap 10, links 14 line-height 135%. Bottom block stacked (gap 8, padding-top 20, top border), 13px text.

## 6. Request form + states (design/03-states.png)
- Fields (desktop two per row, gap 16): Full name * (placeholder "Your name"), Email * ("you@company.com"), Phone ("+91 98765 43210"), Service needed * (select, placeholder "Choose a service". Options are the 7 service titles from config, then "Not sure yet"), Project details * (textarea, "Tell us about your project, goals and timeline…").
- Desktop footer row: privacy text max width 300 left, Primary "Send Request" right.
- Validation: on blur and on submit. Required fields plus a valid email. Error look = Form field error variant. Email helper text: "Please enter a valid email address." Other required fields: "Please fill in this field."
- Submit: POST JSON to `https://formspree.io/f/${NEXT_PUBLIC_FORMSPREE_ID}` with Accept: application/json. Fields: name, email, phone, service, message, plus `_subject` "New request: <service> — <name>". Honeypot field `_gotcha` (hidden).
- **Sending**: button label "Sending…", disabled, opacity 60%. Fields stay filled in.
- **Success** (replaces the form inside the card): 64 accent circle with tick-success in ink. "Thanks, <first name>! Your request is in." 28 ExtraBold. "Our team will reply within 1 business day with next steps." 16 Regular muted (the user approved dropping the "sent a copy" sentence). 1px border divider. "Need to talk sooner? Call <phone>" 15 SemiBold. Secondary "Send Another Request" resets the form.
- **Error** (form stays, banner on top of the fields): error-bg banner, radius 12, padding 16, gap 12. 24 error circle with "!" 14 ExtraBold white. Column: "We couldn't send your request." 15 SemiBold error-text, "Please check your connection and try again, or call us on <phone>." 14 Regular ink. Button label becomes "Try Again".
- If `NEXT_PUBLIC_FORMSPREE_ID` is missing, show the error state (don't crash) and log a console warning in development only.
- Service dropdown open state: if the native select can't match, build a custom listbox. Option list: white, 1px border, radius 12, padding 6, dropdown shadow. Rows: padding 14px 12px, radius 8, 15px. The selected row has surface bg, SemiBold text and tick-small on the right. Trigger shows chevron-up and a 2px ink border while open. It must be keyboard accessible (arrows, Enter, Esc).

## 7. Project detail page `/projects/[slug]` (design/04 and 05)
Content from `config/projects.json`. All 6 projects use this template. FreshCart has the Figma content. The other 5 reuse the same structure with placeholder detail text from the config.
- Header and footer are the same as the homepage (nav anchors go to `/#about` etc.).
- **Hero**: ink, padding 56px 120px 80px (mobile 32px 20px 40px), gap 28 (mobile 20). Back link "All projects" (arrow-left, 15 SemiBold muted-dark → `/#projects`). Tags row (gap 8): Accent type label, OnDark platform, OnDark year. Title 80 ExtraBold line-height 100% white (mobile 44). Summary 22 Regular muted-dark line-height 150%, max width 760 (mobile 17). Actions (gap 12, mobile stacked full width): Primary "Visit Live Project" (only when `liveUrl` is set, new tab), OnDark "Start a Similar Project" (→ `/#contact`).
- **Video**: ink, padding 0 120 96 (mobile 0 20 40). 16:9 video block 1200 wide (mobile 350): poster or placeholder, caption "Full walkthrough · plays with sound on click", duration chip. Click opens a **modal** playing `full.mp4` with controls and sound: dark backdrop (ink at 90%), video centred max 1200 wide radius 12, white close button top-right. Esc and the backdrop close it. Focus is trapped and returns to the trigger afterwards. If there's no video, the modal shows the placeholder and the text "Video coming soon".
- **Overview**: white, padding 112 120 (mobile 64 20), gap 72 (mobile 40). Facts row: padding 24 0, 1px border top and bottom, 4 columns (mobile 2×2 at 163, row gap 20), each an eyebrow label and a value 18 SemiBold: Client, Service, Timeline, Platforms. Problem & Solution: 2 columns gap 64 (mobile stacked gap 40). Each has an eyebrow ("The problem" muted / "Our solution" solution colour), H3 32 ExtraBold line-height 115% (mobile 26), paragraph 18 Regular muted line-height 155% (mobile 16).
- **Key features**: surface, padding 112 120 (mobile 64 20), gap 40 (mobile 24). Eyebrow "Key features", H2 "What we built" 48 (mobile 32). 2-column grid gap 24 (mobile 1 column gap 12). Card: white, radius 20, padding 32 (mobile 20), gap 10. Number badge 32 accent radius 12 "01" 13 ExtraBold. Title 20 ExtraBold. Description 15 muted.
- **Results & stack**: white, padding 112 120 (mobile 64 20), gap 64 (mobile 40). Results row: 3 light Stats, equal columns (mobile wrap at 163). "Tech stack" eyebrow + Light tags (wrap, gap 8). "Screenshots" eyebrow + 3 equal columns gap 24, height 560, radius 24 (mobile: horizontal swipe, 220×440, gap 12). Placeholder: vertical gradient shot-from → shot-to with "Screenshot" 14 SemiBold shot-text centred. Real images later come from `public/videos/projects/<slug>/screenshot-1.jpg` etc. if listed in config.
- **CTA band**: ink, padding 112 120 (mobile 64 20), gap 24, centred (mobile left-aligned). "Want something like this?" 56 ExtraBold white (mobile 32). "Tell us about your idea and get a fixed quote within one business day." 20 muted-dark (mobile 16). Buttons (gap 12, mobile stacked full width): Primary "Start a Project" (→ /#contact), OnDark "Call <phone>" (mobile label "Call Now").

## 8. SEO / meta
- `<title>` from config seo.title. Meta description from config seo.description. `lang="en"`.
- Detail pages: "<Project> | VINSORA", description = project summary.
- Open Graph title and description use the same values.

## 9. Button and link actions
| Element | Action |
|---|---|
| Nav: About / Services / Projects / Contact | Smooth scroll to #about / #services / #projects / #contact |
| Header phone, call card phone, mobile call button, Call Now, Call <phone> | `tel:` link from config |
| Start a Project (header, hero, mobile menu, detail CTA) | Go to #contact (or /#contact from detail pages) |
| View Our Work | #projects |
| Talk to us / Talk to Us | #contact |
| Filter chip | Filter project cards by type (All shows all) |
| Project card (whole card) | /projects/<slug> |
| Discuss Your Project | #contact |
| LinkedIn icons and row | config LinkedIn URL, new tab |
| Open in Google Maps | Google Maps search of the address, new tab |
| Send Request | Validate, then submit to Formspree |
| Send Another Request | Reset the form |
| Try Again | Resubmit |
| Menu button / close / Esc | Open / close the mobile menu |
| All projects (detail) | /#projects |
| Visit Live Project | liveUrl, new tab (hidden if empty) |
| Start a Similar Project | /#contact |
| Detail video | Open the full.mp4 modal |

## 10. Project content (config/projects.json)
Card order and data (tint = placeholder gradient start colour, duration = chip label):
| slug | title | type key / label | description | year | duration | tint | video |
|---|---|---|---|---|---|---|---|
| lumen-dental | Lumen Dental | websites / Websites | Clinic website with online booking that doubled new-patient enquiries. | 2026 | 0:12 | #1F2A36 | not ready |
| invoice-system | Invoice System | automation / Automation | Invoices created and sent automatically from job sheets, saving hours every week. | 2026 | 0:15 | #36261F | **READY**: public/videos/projects/invoice-system/ has preview.mp4, full.mp4, poster.jpg, preview-mobile.mp4, full-mobile.mp4, poster-mobile.jpg |
| freshcart | FreshCart | web-apps / Web Apps & Dashboards | Online ordering portal with live order tracking and a sales dashboard. | 2026 | 0:18 | #2B3A1F | not ready |
| stockpilot | StockPilot | desktop-apps / Desktop Apps | Desktop inventory app with barcode scanning and daily stock reports. | 2026 | 0:20 | #1F3630 | not ready |
| atlas-realty | Atlas Realty | custom-software / Custom Software | Property management software for listings, tenants and rent tracking. | 2026 | 0:14 | #33263A | not ready |
| meditrack | MediTrack | ui-ux / UI/UX | Redesigned patient app screens for clearer booking and reminders. | 2026 | 0:10 | #262B36 | not ready |

Invoice System replaces Figma's "InvoiceFlow" placeholder (user decision). Keep the InvoiceFlow description text for now, marked as a placeholder in config. On mobile (< lg), use `preview-mobile.mp4` / `poster-mobile.jpg` / `full-mobile.mp4` for that project when `hasMobileVersions` is true. Otherwise use the 16:9 files. Do not modify or delete anything in `public/videos/`, `_tools/`, `_repos/` or `assets/`: another workflow owns those.

FreshCart detail content (from Figma, used as the template content):
- tags: type label, platform "Web", year "2026"; title "FreshCart"; summary "An online ordering portal with live order tracking, saved baskets and a sales dashboard."; liveUrl null; duration "2:30"
- facts: Client "FreshCart Ltd." · Service "Web Applications & Dashboards" · Timeline "12 weeks" · Platforms "Web & mobile browsers"
- problem: "Customers couldn't see their orders" / "Orders came in by phone and WhatsApp. Customers had no idea when deliveries would arrive, and repeat orders took staff hours every week."
- solution: "One portal for ordering, tracking and reordering" / "We designed and built an online ordering portal with live order tracking, saved baskets and a sales dashboard, connected to the store’s existing stock system."
- features: Live order tracking: "Customers follow their driver on a map from shop to door." · Saved baskets & reorders: "Weekly shops reordered in one tap." · Secure online payments: "Card, Apple Pay and Google Pay via Stripe." · Sales dashboard: "Live sales, orders and stock in one view."
- results: 3× "More repeat orders" · 4.8/5 "Customer rating" · −60% "Fewer support calls"
- stack: Next.js, TypeScript, Node.js, Stripe, Firebase, Google Maps API
For the other 5 projects, copy this detail block with their own title/type/summary (= card description) and mark the rest `"placeholder": true` in config.

## 11. Placeholders (keep obviously marked)
- Phone: config shows "<ADD NUMBER>". Display "+91 XXXXX XXXXX" until it's set, and `tel:` links must not dial a fake number (use `#contact` while it's a placeholder).
- Formspree ID: `.env.example` with `NEXT_PUBLIC_FORMSPREE_ID=your_form_id`.
- Videos, posters and screenshots: placeholders until the files exist and `videoReady: true` is set in config/projects.json.
