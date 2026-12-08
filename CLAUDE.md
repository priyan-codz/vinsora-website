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
- GitHub: https://github.com/Priyadharshan-proz/vinsora-website (PRIVATE, branch main). First commit 2026-11-21.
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

### Still placeholders / to do before launch
1. DONE 2026-11-21: phone "+91 73396 63729" (tel:+917339663729) and owner email starlinegk@gmail.com added to config/company.json. The site code doesn't use the email; Formspree delivers to the email its form is registered with.
2. Formspree: create a form with the owner email (starlinegk@gmail.com), then put its ID in `.env.local` and in Vercel env vars as NEXT_PUBLIC_FORMSPREE_ID. Not done yet, so the form shows its error state until then.
3. Optional: live URLs (`liveUrl`), screenshots, results and timelines for projects, a favicon, and real Privacy/Terms pages (currently plain text).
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
- Phone: +91 73396 63729. Owner email: starlinegk@gmail.com (both in config, added 2026-11-21).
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
