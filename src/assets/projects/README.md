# Project images

Every project lives at `src/assets/projects/<slug>/`. The slug must match the
filename in `src/content/projects/<slug>.md`.

## Convention

```
src/assets/projects/<slug>/
  hero.jpg                  required — full-bleed hero. Eager-loaded.
  layer-foundation.jpg      one per disassembly layer.
  layer-framing.jpg
  layer-finishes.jpg
  gallery/                  optional — additional photography for the project body.
    01.jpg
    02.jpg
    ...
```

JPEG is the storage format. The build pipeline (see
`src/components/ResponsiveImage.astro`) automatically emits AVIF + WebP
`<source>` elements and a JPEG fallback `<img>`, plus a responsive `srcset`
across 400 / 800 / 1200 / 1600 / 2000 widths. You don't need to pre-optimize
beyond shooting in a reasonable quality (sRGB, ~80% JPEG).

## Filling in a new project

1. Drop the JPEGs into `src/assets/projects/<new-slug>/`.
2. Copy `src/content/projects/cascade-build.md` to
   `src/content/projects/<new-slug>.md`. Update every field, including the
   image paths.
3. Run `npm run dev` — the new project appears at `/featured-work/<new-slug>`
   automatically. No code change required.

## Photography guardrails

See BRAND.md, "Photography style". The short version: no posed lifestyle,
no stock, no AI-generated images, no construction-process photos as primary
marketing (those belong in the Process page and on Instagram). Studio McGee /
Pearson Design Group / Magleby Construction is the reference register.

## Placeholders

The current `cascade-build/` directory holds SVG placeholders so the build
succeeds before real photography lands. Replace each with the real JPEG of
the same name and the references in `cascade-build.md` will resolve
automatically (you'll need to swap `.svg` → `.jpg` in the frontmatter).
