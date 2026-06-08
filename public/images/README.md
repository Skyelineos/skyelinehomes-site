# Skyeline image drop folder

Drop image files here and reference them on the site by filename.

## How to use

1. Put a file in this folder, e.g. `tyler-portrait.jpg`, `kitchen-cascade.jpg`.
2. In a page or section, point the photo component at it by name:
   `<SitePhoto name="tyler-portrait.jpg" alt="Tyler Rhoton" ratio="3/4" />`
   (or reference it directly in any `<img src="/images/tyler-portrait.jpg">`).

That's it — no code imports, no rebuild step to register the file. Anything in
this folder is served at `/images/<filename>`.

## Naming

Lowercase, hyphens, no spaces. Be descriptive:
  tyler-portrait.jpg
  nicole-interior.jpg
  cascade-build-kitchen.jpg
  maple-manor-exterior-twilight.jpg

## Formats & size

- Use .jpg for photos, .png for logos/graphics with transparency, .webp if you
  have it (smallest).
- Resize before dropping in. ~2000px on the long edge is plenty for full-bleed;
  ~1200px for cards. Huge phone/camera originals (5000px+, 10MB+) will load
  slowly — these files are served as-is (not auto-optimized).

## Brand rules (from BRAND.md — read before adding images)

- Real Skyeline photography or considered renderings only.
- AI *enhancement / cleanup* of Skyeline's own photos and plans is allowed
  (color, straightening, removing clutter). See BRAND.md "Photography style".
- Fully AI-*generated* architecture (rooms/exteriors invented by a model) is
  NOT allowed — it breaks the trust register the whole brand rests on.
- Never stock photography.
