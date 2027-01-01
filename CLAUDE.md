# Agency Portfolio Website

## Client
A web and app development agency. They get customers through cold calls and inbound requests. Branding (name, logo, colours) is not provided yet, so use placeholders.

## Goal
A clean, appealing portfolio site that makes visitors want to contact the company.

## Structure
Single scrolling homepage:
1. Sticky header with nav and "Start a Project" button
2. Hero: headline, value proposition, CTAs
3. About: company intro, services (Web, App, UI/UX), trust stats
4. Projects: cards with video thumbnail, name, short description, tech tags, "View Details"
5. Contact: phone, email, location, socials
6. Service request form: name, email, phone, service needed, project details. Submissions are emailed automatically to the company owner.
7. Footer

Each project has its own detail page: video, overview, problem and solution, features, tech stack, screenshots, CTA.

## Process
1. Design in Figma first using the Figma MCP, show it to the client for approval, then build.
2. Ask design questions one at a time as multiple choice (A, B, C), with visual sample frames in Figma for each option. Wait for my choice before continuing.

## Rules
- Work inside this folder only.
- Do not add comments in code.

## Status (2026-11-21)
The website is BUILT and passed all 4 review rounds (see review-report.md). The client approved the Figma design on 2026-11-20. Stack: Next.js 16 (App Router, TypeScript) + Tailwind 4, Formspree, ready for Vercel. Lint, typecheck, 21 tests and build all pass.

### Version control
- GitHub: https://github.com/priyan-codz/vinsora-website (PRIVATE), remote `origin`, chosen by the user on 2026-12-31. `main` holds the newest work (`remake-project-videos` and `light-theme` were merged into it on 2026-12-31). The earlier copy is Priyadharshan-proz/vinsora-website, remote `old-origin`, no longer updated.
- Hand over to the client by adding them as a collaborator, or with GitHub Settings → Transfer.
- The 4 old source projects (formerly `_repos/`) were moved to `my-saas\_old-project-repos` (outside this folder). They have no GitHub remote, so that folder may be the only copy.
- Not in git (see .gitignore): node_modules, .next, .env*.local, review/shots, and the video tools' rebuildable output (`_tools/video/build*`, `stills`, `public`, `out`).

### Build files
- `design-spec.md`: exact tokens, sizes and text from Figma (the build's source of truth). `project-brief.md`: stack and decisions. `build-summary.md`: everything built plus decision notes 1–36. `review-report.md`: review rounds 1–4. `README.md`: run, env, deploy, videos.
- `design/`: full-size Figma screenshots of every frame, used for visual review.
- `config/company.json`: all company details. `config/projects.json`: projects and detail-page content.
- Videos: `public/videos/projects/<slug>/` (preview.mp4, full.mp4, poster.jpg, plus -mobile versions). These are made by the separate video workflow in `_tools/`; never modify them from the site build.
- 2026-12-08: all 4 project videos were remade with HyperFrames (from AI-edits tools) in `_tools/hf/` (storyline A "cursor tour", see `_tools/hf/SPEC.md`). Pipeline: start the old apps from `my-saas/_old-project-repos` on ports 5173-5176, `node _tools/hf/capture/record.mjs <slug> all` (frame-by-frame recording), `node _tools/hf/build.mjs <slug>`, `_tools/hf/render-all.sh full mobile preview preview-mobile`, `_tools/hf/encode-web.sh` (web copies + posters into `_tools/hf/out/web`), then copy into `public/videos/projects/<slug>/`. No music (HeyGen sign-in was skipped); bundled Pixabay click/whoosh/pop sounds only. Voice-over added 2026-12-08 to full and full-mobile (previews stay silent): scripts in `_tools/hf/VOICEOVER.md` and `projects/<slug>/voice.json`, free local Kokoro voice af_heart from the venv `_tools/hf/.venv` (kokoro-onnx), made with `node _tools/hf/gen-voice.mjs` before `build.mjs`. Names are spelled for speech in voice.json ("Iron Forge", "Urban Bites", "Vinsora"). Capture configs in `_tools/hf/capture/projects/` hold real client names, so they are gitignored. The old Remotion tool in `_tools/video` is kept but no longer used.
- `npm run shoot -- <url> <name>`: Playwright (Edge channel) screenshots at 1440 and 390 into `review/shots/`.

### Live projects (user approved 2026-11-21)
4 real projects, all with videos: Invoice System (Desktop Apps, client name kept private), IronForge Fitness, Speedway Website (slug kari-motors, client name kept private), UrbanBites Cafe. The Figma placeholder projects were removed. The detail text was drafted from each repo and approved (project-details-draft.md). There are no results numbers or timelines, and the screenshots row is hidden when empty.

### User decisions made during the build
- A card opens /projects/<slug>. The detail video opens a modal with full.mp4. On mobile the modal plays full-mobile.mp4 (portrait), and the cards/detail boxes use the 16:9 files.
- Mobile card video box is 276×203 (as drawn in Figma).
- Form: Formspree (NEXT_PUBLIC_FORMSPREE_ID; the owner email is set in the Formspree dashboard). The success message does not claim a copy was sent to the visitor.
- Accessibility colour tweaks: `muted-on-surface` #6B6B6B for grey text on #F2F2F0, and `input-border` #8C8C88 for form fields.
- No favicon for now. White hover on nav links kept. `location` field added to company.json.
- 2026-11-21: removed the hero pill ("● Websites · Software · Business Automation") because the user felt it looked like generic AI-template styling. Also removed the repeated small capital labels above the homepage headings (ABOUT US, SERVICES, OUR PROJECTS, START A PROJECT). Kept the labels inside cards (Our vision / mission / values) and on project pages. Avoid adding template-style badges or pills like this again; ask first.

### Update 2026-12-31 (review and must-fix)
- Project filters now show only types that have at least one project (`getUsedProjectTypes` in `lib/projects.ts`).
- Privacy page added at /privacy (text in `config/privacy.json`, a draft for the user to approve). The form and footer link to it. The unlinked "Terms" text was removed from the footer.
- Sirpi added as a project with `"status": "In progress"`. A project with a status and no video shows its name instead of a play button, and has no video section. The client's personal name, the exact platform and the tools are left out until the user confirms them.
- IronForge and UrbanBites were re-recorded because their photos had failed to load. Capture configs can now list `images: { deadPhotoId: livePhotoId }`, and `record.mjs` prints MISSING IMAGE when a photo fails: check for that before rendering. The 4 dead Unsplash photos are swapped only in the recordings, not in the old source projects. The fixed videos were published to the site on 2026-12-31 (covers taken at 1.45 s and 3.2 s, set by hand after `encode-web.sh`, because its default 2.4 s lands mid-scroll).
- `DetailCta.tsx` promises "a fixed quote within one business day". The user confirmed on 2027-01-01 that the team can do this: keep it.
- The name "Gearhead Auto Services" is visible in the Invoice System video and cover. The user confirmed on 2027-01-01 that this is fine to show publicly: keep the project.

### Update 2026-12-31 (parent company and Kollywood Games)
- VINSORA is a service company under **Bilet Kollywood Games Private Limited** (kollywoodgames.com). Text and links live in `parent` in `config/company.json`. Shown in the desktop header, the mobile hero, the "Part of Bilet Kollywood Games." homepage section (`ParentCompany.tsx`, which also promotes the game) and the footer.
- Kollywood Games is the first project (the user wants it first) and is live on Google Play. Projects can now have a `storeUrl`, which adds a "Get it on Google Play" button. It is typed as Custom Software because there is no mobile app service.
- Its video is recorded from the live site kollywoodgames.com. `PROJECTS=<slug>` limits `render-all.sh` and `encode-web.sh` to one project. `captionRight` in copy.json moves a caption to the right side.
- The user confirmed on 2026-12-31 that VINSORA's own team built the Kollywood Games app, so "What we built" stays. The exact parent company wording is still not confirmed.

- Four other homepage designs were tried on 2026-12-31 and the user rejected all of them, then decided to keep the current design. The drafts were removed. Do not redesign the homepage unless asked.

- 2026-12-31: the user asked for the VINSORA name in the header to be styled, without the lime "V" square. `Logo.tsx` is now a drawn wordmark (lime last letter). The hero shows the Kollywood Games website with its phone app, plus UrbanBites. The Invoice System picture ("Gearhead Auto Services") was removed from the hero because the user does not like it. The project videos still end with the old V logo.

- 2026-12-31: at the user's request the hero pictures became a turning 3D stage (`HeroShowcase.tsx`, maths in `lib/showcase.ts`, CSS 3D only, no library). Four panels: Kollywood Games, UrbanBites, Speedway, IronForge, each with its phone version in front. It turns by itself, and can be dragged, swiped or stepped with the arrows. On phones it sits right under the headline. The user approved it on 2026-12-31: keep it.

### Update 2026-12-31 (light theme)
- The user found the site too dark and asked for a simple, clean, eye-catching theme with all content kept. Every page is now light: white and #F2F2F0 backgrounds, ink text, lime as the only bright colour (game section, "Not sure what you need?" card, project page call to action). Only the video popup backdrop stays dark. Do not use lime text on white (it is unreadable).
- Button variants are now `primary` (lime), `secondary` (outline) and `solid` (ink, for lime backgrounds). `onDark` and the Tag variants were removed. The desktop header is 83px, matching `scroll-padding-top`. `solution` green is #527c00 for contrast.
- `Logo.tsx`: black wordmark, the O has a lime centre. No V square.
- About now has a "Part of Bilet Kollywood Games." block (`parent.title`, `parent.text`), and `ParentCompany.tsx` only promotes the game.
- The user likes the light look, but said the lime box behind "for growth" looked like AI slop: removed. Do not add highlight boxes behind words again. Small uppercase labels are now plain sentence case.
- Headings use Archivo, slightly wide (`font-heading` in `globals.css`: 112% width, weight 600), to match the wordmark. Body text stays Plus Jakarta Sans. Largest heading is `text-72`.
- One grid for every section at desktop: 1200px wide, 24px gaps, split in halves, thirds or quarters. Two-part sections always start their right side on the middle line. New sections must follow this.
- 3D display: the user disliked the lime turntable under it and asked for a stable, fixed frame that keeps the 3D effect. A grey rounded frame was tried and felt "cut in a square", so there is no box: the side websites fade out into the white page with a soft mask. It has no swaying and no mouse tilt. The panels only move when turning to the next website (every 4.5 s, or by drag, swipe or arrows). Do not bring back the lime disc or the sway.
- The user approved this look on 2026-12-31, and it was merged into `main` at their request. The earlier dark design is commit `fc2dc67`.

### Online (2027-01-01)
- Live at https://vinsora-website-three.vercel.app (Vercel team `vinsora`, project `vinsora-website`, set up by the user). It is public and opens without a sign-in. It was put online so the user can show it to their head.
- It is connected to GitHub, so pushing to `main` should update the live site. Ask before pushing. Vercel's free plan only deploys commits whose author is the Vercel owner, so commits here must be authored as priyan-codz (375462384+priyan-codz@users.noreply.github.com). The computer's global Git name is Priyadharshan-proz, and a commit with that author was blocked on 2027-01-01.
- All pages and all 5 project videos were checked on the live link. The contact form is connected (2027-01-01): Formspree form "VINSORA website", ID xgayqdqv, in the user's own Formspree account, set in Vercel as NEXT_PUBLIC_FORMSPREE_ID and in `.env.local`. A test message sent by script from the live site reached Formspree with every field, but its Formshield filter put it in Spam (made-up example.com address). The user then sent a real message from the live site and confirmed it arrived in their inbox, so the form works end to end. The account is on a Business trial until 2027-01-15, then the free plan allows 50 messages a month: check the form again after that date. Vercel asks the user for an emailed code before a manual redeploy.

### Still placeholders / to do before launch
1. DONE 2026-11-21: phone "+91 73396 63729" (tel:+917339663729) added to config/company.json. The form's receiving email was changed on 2027-01-01 to the user's own priyadharshan@kollywoodgames.com; they chose it over support@kollywoodgames.com. The site code doesn't use the email; Formspree delivers to the email its form is registered with.
2. DONE 2027-01-01: Formspree is connected, see "Online" above.
3. Optional: live URLs (`liveUrl`), screenshots, results and timelines for projects, a favicon, and a Terms page.
4. Ironforge/kari-motors/urbanbites videos were made by the video workflow. Any new project = a folder of videos plus a config entry.

### Run locally
`npm install`, copy `.env.example` to `.env.local` (add the Formspree ID), then `npm run dev` → http://localhost:3000. Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

---
_Earlier status (design phase), kept for history:_ Figma design v2 (VINSORA branding and content) was completed and approved. See Handoff below.

## Company details (VINSORA)
- All company details live in `config/company.json`. The build must read them from there and never hardcode them.
- Hero tagline (chosen): "Your trusted technology partner for growth."
- Page title: "VINSORA | Websites, Software & Business Automation". The meta description is in the config.
- Keep the address exactly as given ("SF No 164/4A, Site No 4", with no full stops). The user declined the grammar fix.
- LinkedIn link is the personal profile linkedin.com/in/vigneshwaran0 (user confirmed). It opens in a new tab.
- Phone: +91 73396 63729 (in config). Form messages go to priyadharshan@kollywoodgames.com. Never put this email in config/company.json: that file ends up in the public JavaScript. `ownerEmail` was removed from it on 2027-01-01 for this reason.
- Use the user's About, Vision, Mission and Values text word for word. The service one-liners and meta description were written by Claude and approved by the user.
- 7 services, which also set the project filter types: Website Design & Development, Custom Software Development, Business Automation, Desktop Applications, Web Applications & Dashboards, UI/UX Design, Software Maintenance & Support.
- Ask the user every decision as clickable choices, not as typed A/B/C text.

## Handoff (2026-11-20)

### Figma file
- Link: https://www.figma.com/design/2S6iJPdRKwXiJiemyeNOxJ
- Page: **01 Website v1** (all new work). Page **00 Choices** holds the earlier A/B/C option boards.
- Previous account (Starter plan, View seat, 20 MCP calls/month) stopped with 4 calls left. The file will be shared with another account to continue.
- 2026-11-20: Second account (handle "priyan1", Starter plan, View seat) linked and confirmed. It can open the file and both pages. It had used 3 calls during setup, so about 17 of its 20 were left at that point. The VINSORA update then used 6 more, so about 11 are left.
- VINSORA update (v2): the desktop and mobile homepages were rebuilt. About now includes Vision, Mission and 5 value cards (new "Value Card" component). Services show 7 cards plus a "Not sure what you need?" card. Project filters use the 7 service types. Contact has the address, LinkedIn and a Google Map placeholder. Detail pages and form states were updated to match. Desktop and mobile homepages were checked with screenshots. The detail pages and form states were updated by text replacement and not re-checked visually.
- Example projects are now: Lumen Dental (Websites), InvoiceFlow (Automation), FreshCart (Web Apps & Dashboards, the one with a detail page), StockPilot (Desktop Apps), Atlas Realty (Custom Software), MediTrack (UI/UX). All are placeholders.
- Hero highlights are general facts, not invented numbers: 7 core services, End-to-end, 1 team, Coimbatore.
- When continuing: call `create_session` with the file key first. Find frames by name on page "01 Website v1", not by node ID.

### Locked design decisions
Graphite & Lime colours (#111111 / #F2F2F0 / #B6F23A, hover #A3DE22), Plus Jakarta Sans (ExtraBold headings, Regular body), bold dark hero, dark project cards with lime accents, pill buttons with a round arrow badge. Full spec is in `design-notes.md`.

Services are now the **7 VINSORA services** listed under Company details. These replace "Web, App, UI/UX" in the Structure section above and the earlier "Websites, Mobile Apps, Development Automations".

### Done (all frames checked with screenshots)
| Frame on canvas | Contents |
|---|---|
| Components (left of canvas) | Colour and text styles. Components: Logo, Button (Primary / Secondary / OnDark), Tag, Stat, Video Placeholder, Project Card, Service Card (7 variants, one per VINSORA service), Value Card (5 variants), Form Field (Text, Focus, Error, Select, Textarea) |
| 01 Homepage · Desktop 1440 | Sticky header, hero with company overview and trust stats, About with client logo placeholders, Services (3 cards), Our Projects (filters and a 3×2 grid of 6 cards), Contact with a phone call card and request form, footer |
| 02 Homepage · Mobile 390 | Same sections stacked. Header has a call button and a menu button. Project cards are a swipeable carousel with dots. The contact section has a full-width Call Now button. Single-column form |
| 03 Form states | Sending, success message, error message (banner and field error), email sent to the owner, developer notes, open mobile menu, open service dropdown, project card hover |
| 04 / 05 Project overview · Desktop and Mobile | Back link, type tags, title, summary, Visit Live Project (shown only if the project is live), Start a Similar Project, long video, client/service/timeline/platform facts, problem and solution, key features, results, tech stack, screenshots, CTA with call button, footer |
| Prototype | Every project card links to the overview page. "All projects" links back. Starting points: Desktop, Mobile |

### Placeholders to swap later
Logo mark (currently a lime "V" square), phone number, owner email, project names, text and results (Lumen Dental, InvoiceFlow, FreshCart, StockPilot, Atlas Realty, MediTrack), project thumbnails and videos (replace the Video Placeholder fill with a still image), the Google Map placeholder (becomes a real embed in the build), and the sample visitor phone "+1 (555) 000-0000" in the owner-email card.

### Not done yet
- Client approval of the v2 (VINSORA) design. All frames, including the detail page and form states, were checked by screenshot on 2026-11-20. About 9 calls left on the "priyan1" account.
- The sticky header could not be set in Figma through the API. It is noted for the build (`position: sticky`).
- Optional extras: overview pages for the other 5 projects (copy the FreshCart page), button hover/pressed variants, and a mobile error state for the form (same as desktop at full width).

### Next steps
See "Status" at the top: the build is done. What's left is the placeholders list (phone, Formspree ID) and deploying to Vercel.
