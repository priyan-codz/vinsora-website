# VINSORA Portfolio Website: Project Brief

## Overview
Marketing and portfolio site for VINSORA, a software development company in Coimbatore. Goal: make visitors contact the company (form or phone).

## Approved
- Figma design v2 (VINSORA) was approved by the client on 2026-11-20. Reference screenshots are in `/design`. The full spec is in `design-spec.md`.

## Tech stack
- Next.js (App Router, TypeScript) with Tailwind CSS
- Font: Plus Jakarta Sans via `next/font/google` (weights 400, 500, 600, 800)
- Form: Formspree. The form ID goes in `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local`. The owner email is set in the Formspree dashboard, not in code.
- Hosting: Vercel (no extra config needed)

## Pages
- `/`: single scrolling homepage
- `/projects/[slug]`: project detail page, generated from `config/projects.json`

## Content sources (never hardcode these in components)
- `config/company.json`: company name, tagline, SEO, phone, address, LinkedIn, map, About, Vision, Mission, Values, Services
- `config/projects.json`: the projects list and detail page content
- Videos: `public/videos/projects/<slug>/preview.mp4`, `full.mp4`, `poster.jpg`

## Decisions made with the user
- A card click opens the project detail page. Clicking the large video on the detail page plays `full.mp4` in a modal.
- Formspree sends the email to the owner only. The success message does NOT say a copy was sent to the visitor.
- The address stays exactly as given ("SF No 164/4A, Site No 4").
- The LinkedIn link is the personal profile and opens in a new tab.

## API keys and accounts
- Formspree account with one form → form ID in `NEXT_PUBLIC_FORMSPREE_ID`. Placeholder until the user creates it.
- No other keys. The Google Map uses the keyless embed URL from the config.

## Rules
- No comments in code.
- Match Figma exactly. Don't add, remove or "improve" anything. If something is unclear, stop and report back instead of guessing.
