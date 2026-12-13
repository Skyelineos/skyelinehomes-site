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
briefDescription: "A 6,800 sq ft custom home tucked against the Mapleton bench, designed around the family's east-facing views of the Wasatch and a rhythm of indoor-outdoor living."

heroImage: "../../assets/projects/cascade-build/hero.svg"
imageRendering: "watercolor"

# Layers feed the Featured Work disassembly interaction (built in a later prompt).
# Order matters — layers render bottom-up, foundation first.
layers:
  - type: "foundation"
    label: "Foundation"
    image: "../../assets/projects/cascade-build/layer-foundation.svg"
    description: "Engineered cast-in-place footings on a sloped lot, with continuous waterproofing and a daylight basement opening south toward the canyon."
  - type: "framing"
    label: "Framing"
    image: "../../assets/projects/cascade-build/layer-framing.svg"
    description: "2x6 exterior walls with continuous exterior insulation, glulam ridge beams over the great room, and roof trusses engineered around a 14-foot vaulted ceiling."
  - type: "finishes"
    label: "Finishes"
    image: "../../assets/projects/cascade-build/layer-finishes.svg"
    description: "White oak floors throughout the main level, honed limestone fireplace, custom millwork in rift-sawn oak, and brass plumbing fixtures matched to the wall sconces."


publishedAt: 2025-09-12
featured: true
order: 1
---

Tucked against the Mapleton bench, this home was designed around the
family's east-facing views of the Wasatch and a rhythm of indoor-outdoor
living. The structure works as hard as the finishes: engineered footings on
a sloped lot, continuous waterproofing, 2x6 walls with continuous exterior
insulation, and glulam ridge beams carrying a 14-foot vaulted ceiling over
the great room.

Inside, white oak floors run the main level, a honed limestone fireplace
anchors the living space, and rift-sawn oak millwork carries the same quiet
register room to room. Brass fixtures were matched to the wall sconces —
small decisions, made early, that keep a home feeling considered years
after move-in.
