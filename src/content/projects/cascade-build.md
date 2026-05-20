---
# Sample project — demonstrates the full projects schema defined in
# src/content/config.ts. Use this as the template for new project entries.
#
# Filename (cascade-build.md) becomes the URL slug for /featured-work/[slug].
# The `slug` frontmatter field below should match the filename.
#
# Image paths are RELATIVE TO THIS .md FILE. Project images live at
# src/assets/projects/<slug>/, so from this file the relative path is
# ../../assets/projects/<slug>/<filename>.

name: "Cascade Build"
slug: "cascade-build"
location: "Mapleton, Utah"
sqFt: 6840
yearCompleted: 2025
architecturalStyle: "Mountain modern"
market: "Utah County"
briefDescription: "[TODO: copy] A 6,800 sq ft custom home tucked against the Mapleton bench, designed around the family's east-facing views of the Wasatch and a rhythm of indoor-outdoor living."

heroImage: "../../assets/projects/cascade-build/hero.svg"
imageRendering: "watercolor"

# Layers feed the Featured Work disassembly interaction (built in a later prompt).
# Order matters — layers render bottom-up, foundation first.
layers:
  - type: "foundation"
    label: "Foundation"
    image: "../../assets/projects/cascade-build/layer-foundation.svg"
    description: "[TODO: copy] Engineered cast-in-place footings on a sloped lot, with continuous waterproofing and a daylight basement opening south toward the canyon."
  - type: "framing"
    label: "Framing"
    image: "../../assets/projects/cascade-build/layer-framing.svg"
    description: "[TODO: copy] 2x6 exterior walls with continuous exterior insulation, glulam ridge beams over the great room, and roof trusses engineered around a 14-foot vaulted ceiling."
  - type: "finishes"
    label: "Finishes"
    image: "../../assets/projects/cascade-build/layer-finishes.svg"
    description: "[TODO: copy] White oak floors throughout the main level, honed limestone fireplace, custom millwork in rift-sawn oak, and brass plumbing fixtures matched to the wall sconces."

testimonial:
  clientName: "[TODO: client name]"
  location: "Mapleton, Utah"
  quote: "[TODO: testimonial quote — replace with the homeowner's own words. Keep evidence-based, specific, no aspirational-vague phrases.]"

publishedAt: 2025-09-12
featured: true
order: 1
---

[TODO: copy] Long-form project narrative goes here. Per BRAND.md's Page Voice
Cheat Sheet, Project Detail pages should be **narrative, specific** — tell the
build story with numbers, decisions, and materials. The body markdown renders
below the hero, layer module, and stats block; it is the place for the story
that the schema fields don't carry.
