# VINSORA Portfolio Website

Next.js (App Router, TypeScript) and Tailwind CSS v4. A single scrolling homepage plus a detail page per project (`/projects/<slug>`).

## Run locally

1. Install Node.js 20 or newer.
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID` (see below). Never share the value in chat or commit it. `.env.local` is git-ignored.
4. `npm run dev`, then open http://localhost:3000

Without a form ID the site still works. Submitting the form shows the error state ("We couldn't send your request."), and in development a console warning names the missing variable.

## Environment variables

| Variable | Used for | Required |
|---|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Where the request form sends submissions (Formspree) | Yes, before the form goes live |

### Set up the request form (Formspree)

1. Create a free account at https://formspree.io and create a new form.
2. In the form's settings, set the email address that should receive requests (the company owner's email). The owner email is configured only in Formspree, not in this code.
3. Copy the form ID: the last part of the form endpoint, `https://formspree.io/f/<FORM_ID>`.
4. Put it in `.env.local` as `NEXT_PUBLIC_FORMSPREE_ID=<FORM_ID>` and restart `npm run dev`.
5. For production, add the same variable in Vercel (Project → Settings → Environment Variables) and redeploy.

The form posts JSON (name, email, phone, service, message, `_subject` "New request: <service> — <name>", and the `_gotcha` honeypot) with `Accept: application/json`.

## Deploy to Vercel

1. Push the project to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel, choose **Add New → Project** and import the repository. The framework preset is detected as Next.js, so no extra settings are needed.
3. Add `NEXT_PUBLIC_FORMSPREE_ID` under Environment Variables (Production, and Preview if wanted).
4. Deploy. Every push to the main branch redeploys automatically.

## Content

| What | Where |
|---|---|
| Company name, tagline, SEO, phone, address, map, LinkedIn, About, Vision, Mission, Values, Services, location | `config/company.json` |
| Projects, filter types and detail page content | `config/projects.json` |
| Privacy policy text | `config/privacy.json` |
| Design tokens (colours, type, radius, shadows) | the `@theme` block in `app/globals.css` |
| Design reference | `design-spec.md` and the screenshots in `design/` |

The phone is still a placeholder (`"<ADD NUMBER>"`). Until it's set, the site shows "+91 XXXXX XXXXX" and phone links go to the contact section. Set `contact.phone` (and optionally `contact.phoneLink`, e.g. `tel:+919876543210`) to switch every phone link to `tel:`.

### Add or update a project video

1. Create the folder `public/videos/projects/<slug>/`, where `<slug>` matches the project's `slug` in `config/projects.json`.
2. Drop in these files (16:9):
   - `preview.mp4`: short muted loop for the card (autoplays, no sound)
   - `full.mp4`: the full walkthrough for the detail page modal (plays with sound)
   - `poster.jpg`: still image shown before the video loads and for reduced motion
3. Optional portrait version for phones: `full-mobile.mp4` (9:16). It is used only in the full-screen modal below 1024px.
4. In `config/projects.json`, set `"videoReady": true` for that project, and `"hasMobileVersions": true` if you added `full-mobile.mp4`. Update `detail.duration` to the real length of `full.mp4`.
5. Screenshots for the detail page: add `screenshot-1.jpg` etc. to the same folder and list the file names in `detail.screenshots`.

For a project that isn't finished, set `"status": "In progress"` and `"videoReady": false`: the card shows its name instead of a video.

To add a new project, add an entry to `projects` in `config/projects.json` (copy an existing one) and create its video folder. Its detail page is generated automatically.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (static pages) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core web vitals and TypeScript rules) |
| `npm run typecheck` | TypeScript check |
| `npm test` | Vitest + Testing Library (form validation and states, phone placeholder helper) |
| `npm run format` | Prettier on `app`, `components`, `lib`, `scripts` |
| `npm run shoot -- <url> <name>` | Full-page screenshots at 1440×900 and 390×844 with Microsoft Edge, saved to `review/shots/<name>-desktop.png` and `<name>-mobile.png` |
