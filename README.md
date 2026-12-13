# Skyeline Homes — Marketing Site

Marketing site for Skyeline Homes — skyelinehomes.com. Astro + Tailwind +
Motion. Deploys to Firebase Hosting (project `skyeline-marketing`, preview
https://skyeline-marketing.web.app).

This repo is the **marketing website only**. It is separate from SkyelineOS
(the client platform) — different repo, different Firebase project. Never
add a `skyelineos` alias here.

## Before changing copy or styling

Read `BRAND.md` (identity, voice, palette, forbidden phrases) and
`DESIGN-NORTH-STAR.md`. `SETUP_NOTES.md` tracks what is stubbed and what
launch still needs.

The One Line: **Timeless homes. Built for the life you're Living.**
The Signoff: **Sincerely built.**

## Commands

| Command           | Action                                            |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Install dependencies                              |
| `npm run dev`     | Dev server at `localhost:4321`                    |
| `npm run build`   | Build production site to `./dist/`                |
| `npm run preview` | Preview the build locally                         |

## Deploy

```sh
npm run build
NODE_USE_ENV_PROXY=0 ~/workspace/skyelineos/node_modules/.bin/firebase deploy --only hosting --project skyeline-marketing
```

Note: from the Muse VM the Firebase Hosting upload endpoint has timed out
repeatedly (Dec 13, 2026). If deploy hangs at upload, retry later or deploy
from the Mac mini. Domain cutover (skyelinehomes.com from GoDaddy) requires
Tyler's explicit approval — do not touch DNS without it.

## Structure

```text
src/
  pages/        index, about, process, team, contact,
                featured-work/, journal/
  components/   home/ sections, contact form, header/footer
  content/      projects, team, posts, testimonials (collections)
  assets/       brand logos, project imagery, placeholders
  styles/       global.css — palette tokens from BRAND.md
```

Content collections are defined in `src/content.config.ts`. Project entries
live in `src/content/projects/*.md`; image paths are relative to the
markdown file.

## Launch blockers (Dec 13, 2026)

- Contact form `/api/lead` is stubbed — submissions show success but go
  nowhere. Wire a Cloud Function or form service before cutover.
- Real photography needed: Tyler portrait, Nicole interior, project
  heroes/layers, third featured project.
- Project facts (names, sq ft, years) and BRAND.md scale figures need
  Tyler's confirmation.
- Plausible analytics domain not set (see `src/layouts/Layout.astro`).
