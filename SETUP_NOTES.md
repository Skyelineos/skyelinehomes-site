# Setup Notes — skyelinehomes.com

Reference doc for the Skyeline Homes marketing site. Pair with `/BRAND.md`
(the single source of truth for visual identity and voice).

---

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Astro 6.3 | Static output, content-first, lightest possible JS bundle. |
| UI runtime | React 19 (via `@astrojs/react`) | Required for Motion (Framer Motion). Used only for islands; pages stay static HTML. |
| Animation | `motion@11` (Framer Motion) | Per BRAND.md: ease-out reveals, hover micro-interactions, the Featured Work disassembly. No CSS keyframes, no GSAP, no Three.js. |
| Styles | Tailwind 4 via `@tailwindcss/vite` | CSS-first `@theme` block in `src/styles/global.css`. No `tailwind.config.ts`. |
| Content | Astro Content Collections (loader pattern) | Projects / Team / Posts / Testimonials. No third-party CMS. |
| Markdown+ | `@astrojs/mdx` | Powers `.mdx` blog posts in `src/content/posts/`. |
| Fonts | `@fontsource/bodoni-moda` + `@fontsource/inter` | Self-hosted per BRAND.md — never the Google Fonts CDN. |
| Hosting | Firebase Hosting → `skyeline-marketing` | Static `dist/` output. Project pinned in `.firebaserc`; deploys never touch the `skyelineos` project. |
| Tests | `@playwright/test` (Chromium) | Pre-deploy smoke check — catches React hydration errors `astro build` misses. |
| Performance | `lighthouse@13` | `npm run lighthouse` for the 95+ target. |

---

## Firebase project

This site lives in its own dedicated Firebase project:

- **Project ID:** `skyeline-marketing`
- **`.firebaserc`** pins the local repo to this project as `default`. There
  are intentionally no aliases — the separate `skyelineos` project (Tyler's
  internal business app, real client data) must never be a deploy target
  from this repo.
- Confirm anytime with `firebase use` from the repo root — it should print
  `skyeline-marketing` and nothing else.

### Add the custom domain (skyelinehomes.com) when ready

1. From the GoDaddy DNS panel: leave the existing A/CNAME records in place
   until step 4 — switching DNS before Firebase verifies will take the
   current site offline.
2. In the Firebase Console → Hosting → `skyeline-marketing` → "Add custom
   domain", enter `skyelinehomes.com` and `www.skyelinehomes.com`.
3. Firebase will issue a TXT record (for domain ownership) and one or two
   A records (for the apex). Add them to GoDaddy. Wait for "Connected".
4. Once verified, point the apex A records at the values Firebase provides
   and add a CNAME for `www` → `skyeline-marketing.web.app`. Save in GoDaddy.
5. Run `firebase deploy --only hosting` from the repo root. Firebase will
   issue a Let's Encrypt cert automatically.
6. Verify HTTPS resolves at https://skyelinehomes.com and
   https://www.skyelinehomes.com. Set `force HTTPS` in the Firebase console.

The current placeholder URL during testing is `skyeline-marketing.web.app`
(Firebase's default).

---

## Adding a new project

A new Featured Work project takes three things: a folder of photos, a markdown
file, and one redeploy. No code change required.

### Step by step

1. **Photos in.** Create `src/assets/projects/<slug>/` and drop in:
   - `hero.jpg` — full-bleed hero shot (eager-loaded).
   - `layer-<name>.jpg` — one per disassembly layer
     (e.g. `layer-foundation.jpg`, `layer-framing.jpg`, `layer-finishes.jpg`).
   - `gallery/01.jpg`, `gallery/02.jpg`, … (optional, for the project body
     later).

   JPEG, sRGB, ~80% quality, no other pre-processing. The build pipeline
   emits AVIF + WebP + JPEG fallback automatically at 400 / 800 / 1200 / 1600
   / 2000 widths.

2. **Markdown in.** Copy `src/content/projects/cascade-build.md` to
   `src/content/projects/<slug>.md`. Update every frontmatter field. The
   filename becomes the URL slug (`/featured-work/<slug>`). Don't leave any
   `[TODO: copy]` markers in published copy.

3. **Build and preview locally.**

   ```bash
   npm run dev
   ```

   Open http://localhost:4321/featured-work/<slug> and confirm it renders.
   Re-run `npm run smoke` once before deploy if the project carries unusual
   content (long descriptions, missing optional fields).

4. **Deploy.**

   ```bash
   npm run build
   firebase deploy --only hosting
   ```

### Voice guardrails

Project descriptions are **narrative, specific** per BRAND.md's Page Voice
Cheat Sheet. Include numbers, materials, decisions. Avoid the forbidden
phrases listed in BRAND.md ("dream home", "vision realized", any
standalone use of "passion / excellence / commitment", etc.).

---

## Commands

```bash
npm run dev          # Dev server with HMR at http://localhost:4321
npm run build        # Production build to dist/
npm run preview      # Serve the production build locally
npm run smoke        # Headless Chromium smoke tests (auto-boots preview)
npm run lighthouse   # Lighthouse run against http://localhost:4321 — start `npm run preview` in another terminal first
```

### Deploy

```bash
npm run build && firebase deploy --only hosting
```

`firebase deploy` without `--only hosting` is safe here too — there are no
Functions, Firestore rules, or other deployable artifacts in this repo. But
make the habit explicit so you never accidentally include something later.

### Pre-deploy checklist

Per the standing "test before shipping" rule:

1. `npm run build` — exits 0.
2. `npm run smoke` — all tests green.
3. `npm run preview` and click through the site in a real browser at the
   actual resolutions you care about (375px wide iPhone first).
4. `npm run lighthouse` — Performance / A11y / Best Practices / SEO each ≥
   95 on the home page and one project detail page.
5. `firebase deploy --only hosting`.

`astro build` passes even when a React island throws a hydration error at
runtime. The smoke tests are the backstop. Don't skip step 2.

---

## Project structure

```
skyelinehomes-site/
├── BRAND.md                          # Brand identity & voice. Source of truth.
├── SETUP_NOTES.md                    # This file.
├── astro.config.mjs                  # Astro + React + MDX + Tailwind 4 wiring.
├── firebase.json                     # Hosting config (caching, security headers).
├── .firebaserc                       # Pinned to skyeline-marketing only.
├── playwright.config.ts              # Smoke-test runner config.
├── package.json
├── tsconfig.json
├── public/                           # Static-as-is files (favicon, robots.txt, og-default.jpg later).
├── tests/
│   └── smoke.spec.ts                 # Pre-deploy headless smoke tests.
└── src/
    ├── assets/
    │   ├── brand/                    # Logo PNGs (placeholder README — see below).
    │   ├── projects/<slug>/          # Per-project imagery.
    │   └── team/                     # Team portraits.
    ├── components/
    │   ├── Header.tsx                # Scroll-blur + mobile menu. React island.
    │   ├── Footer.astro              # bg-charcoal, One Line + Signoff, contact, socials.
    │   ├── Wordmark.astro            # Logo placeholder, variant-aware.
    │   ├── SEO.astro                 # Meta / OpenGraph / Twitter Card.
    │   ├── ResponsiveImage.astro     # AVIF + WebP + JPEG fallback + srcset.
    │   └── contact/
    │       └── ContactForm.tsx       # React island. /api/lead is stubbed.
    ├── content/
    │   ├── projects/                 # cascade-build.md (sample) + future entries.
    │   ├── team/                     # Empty.
    │   ├── posts/                    # Empty (.md or .mdx).
    │   └── testimonials/             # Empty.
    ├── content.config.ts             # Collection schemas (image() helper for assets).
    ├── layouts/
    │   └── Layout.astro              # Shared shell. Header + slot + Footer.
    ├── lib/
    │   └── motion-principles.md      # In-code companion to BRAND.md motion section.
    ├── pages/
    │   ├── index.astro               # Home — One Line lands here.
    │   ├── featured-work/
    │   │   ├── index.astro           # Magazine-style listing.
    │   │   └── [slug].astro          # Project detail (disassembly module added later).
    │   ├── process.astro
    │   ├── about.astro
    │   ├── team.astro
    │   ├── contact.astro             # Form (stubbed /api/lead).
    │   └── journal/
    │       ├── index.astro
    │       └── [slug].astro
    └── styles/
        └── global.css                # @theme tokens + :root variables + base styles.
```

---

## Design tokens

Tokens are defined twice and kept in sync:

1. `@theme { … }` in `src/styles/global.css` — generates Tailwind utilities
   like `bg-cream`, `text-on-dark`, `font-display`.
2. `:root { … }` in the same file — exposes BRAND.md's canonical names
   (`--bg-cream`, `--accent-gold`, …) for raw-CSS escape hatches.

Components should **prefer Tailwind utilities**. Drop to `var(--…)` only
when a utility can't reach the property (gradients, complex shadows,
inline styles in React islands where `style={...}` is unavoidable).

Never hardcode hex values in components. If you find yourself wanting a
shade that's not in the palette, talk to BRAND.md — chances are the answer
is "use one of the four backgrounds, sparingly."

---

## What's stubbed, what's TODO

The foundation is complete but a handful of pieces wait on later prompts.
The site builds and deploys today; these are explicit, named follow-ups.

### Stubbed

- **`/api/lead`** — the contact form POSTs here. The endpoint does not exist
  yet. `ContactForm.tsx` falls through to the success state on any 404 or
  network error and logs `[stub] /api/lead …` to the console. A later prompt
  will wire this through a Firebase Hosting rewrite to a Cloud Function that
  authenticates and forwards into SkyelineOS. The smoke tests already
  filter the stub's 404 from their console-error assertions; remove those
  allowlist entries once the real endpoint lands.
- **Logo PNGs** — `Header.tsx` and `Footer.astro` render a Bodoni Moda text
  wordmark. The four BRAND.md logo variants (`logo-dark-bg.png`,
  `logo-light-bg.png`, `logo-taupe-bg.png`, `logo-slate-bg.png`) belong in
  `src/assets/brand/`. Drop them in and refactor the Wordmark component to
  swap text for `<Image src={…} />`.
- **Project imagery** — `src/assets/projects/cascade-build/` holds SVG
  placeholders (hero + three layers). Replace with real JPEGs at the same
  filenames (and update the `.svg` → `.jpg` extensions in
  `cascade-build.md`).
- **og-default.jpg** — `SEO.astro` references `/og-default.jpg` for the
  default OpenGraph image. Add a 1200×630 brand image to `public/`.

### Awaiting your input

- **Plausible domain** — `src/layouts/Layout.astro` has the script tag
  commented out with `TODO: Tyler will provide Plausible domain`. Uncomment
  and set `data-domain` once you've created the property in Plausible.
- **Footer email + address** — both `[TODO:]` in `src/components/Footer.astro`.

### Suggested next prompts (in order)

1. **Production copy** — page-by-page rewrite from `[TODO: copy]` placeholders
   to BRAND.md-aligned content, working through the Page Voice Cheat Sheet
   register for each route.
2. **Featured Work disassembly** — the one signature long-form motion moment.
   Implementation constraints already in `src/lib/motion-principles.md`.
   Lives at `src/components/featured-work/Disassembly.tsx`.
3. **Cloud Function for `/api/lead`** — authenticated forwarder into
   SkyelineOS. Wire the Firebase Hosting rewrite at the same time.
4. **Real project imagery** — replace `cascade-build/` SVGs and add 2–3 more
   projects from your active portfolio.
5. **Custom domain cutover** — DNS at GoDaddy, Firebase verification, HTTPS
   force, then move the marketing site off the GoDaddy template.

### Backlog (eventual)

- Journal post architecture (typography prose styling, share affordances,
  reading-time).
- "Where We Build" page distinguishing Utah County family homes vs Heber /
  Midway mountain homes per BRAND.md.
- Team page with real bios + portraits.
- 404 page styled to match.

---

## Testing notes

`npm run smoke` runs every page through headless Chromium at desktop and
mobile (Pixel 7) viewports and fails on any console error or React
hydration mismatch. The contact-form test fills every field and confirms
the success state appears.

If a smoke test starts failing on a page you didn't change, suspect:

- A new third-party script logging a console.warn the allowlist doesn't
  cover — extend `isIgnorableConsoleMessage()` in `tests/smoke.spec.ts`
  with a specific reason.
- A React hydration mismatch from rendering server timestamps or random
  IDs without `suppressHydrationWarning`.
- A Tailwind class typo that compiles but renders nothing (`bg-creem`).

`npm run lighthouse` is interactive — start `npm run preview` in one
terminal, then `npm run lighthouse` in another. The HTML report opens in
your default browser. For CI-style runs:

```bash
lighthouse http://localhost:4321 --output html --output-path ./lighthouse-report.html --quiet --chrome-flags=--headless=new
```

---

## When something feels wrong

1. Check `BRAND.md` first. Most "should I" questions are answered there.
2. The forbidden-phrases list in BRAND.md is non-negotiable. If a draft
   contains "dream home" or any standalone "passion / excellence /
   commitment" claim, rewrite.
3. If a new prompt to Claude Code conflicts with BRAND.md, flag it before
   improvising. Add this line near the top of every Claude Code prompt that
   touches copy or styling:

   > Read BRAND.md at the project root before doing anything else. Every
   > styling, copy, and content decision must align with the identity
   > defined there. Flag any conflict before improvising.
