# Motion Principles

These are the in-code companion to the motion section of `/BRAND.md`.
Everything in this file derives from BRAND.md and stays consistent with it —
if there's ever a conflict, BRAND.md wins and this file gets updated.

All animation on skyelinehomes.com runs through **Motion** (Framer Motion).
No CSS keyframes. No GSAP. No Three.js.

---

## Easing

`ease-out` only. Never spring physics, never bounce.

```ts
// src/lib/motion.ts (when we add the shared transition)
export const easeBrand = [0.16, 1, 0.3, 1] as const; // mirror of --ease-brand in global.css
```

In Framer Motion components:

```tsx
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: easeBrand }}
/>
```

---

## Duration

| Use | Range | Notes |
|-----|-------|-------|
| Content reveals (hero, section fade-ins, image entry) | **600–1200ms** | Lean toward 800ms as the baseline. Reach for 1200ms only for hero/headline reveals. |
| Hover & focus state changes | **200–300ms** | 240ms is a good default. Anything faster reads as twitchy. |
| The Featured Work disassembly | **1200–1800ms** | The one signature long-form moment on the site. Reserved exclusively for the disassembly module. |

Anything outside these ranges is wrong unless there's a written reason.

---

## Stagger

When animating siblings (a grid of cards, a list of paragraphs, a row of
icons), stagger them **80–120ms** apart. Below 80ms reads twitchy and below
60ms feels like a glitch. Above 150ms feels slow.

```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};
```

---

## Reduced motion

Every Motion island must respect `prefers-reduced-motion: reduce`. Replace
the motion with an **instant fade-in** (or no animation at all) for users
who have it set. Never just disable the entry transition without ensuring
the element is actually visible — a missed prefers-reduced-motion path is
the most common accessibility regression.

Use Framer Motion's `useReducedMotion()` hook:

```tsx
import { motion, useReducedMotion } from 'motion/react';

function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: reduce ? 0 : 0.8, ease: easeBrand }}
    >
      {children}
    </motion.div>
  );
}
```

A site-wide CSS safety net exists in `src/styles/global.css` (a
`prefers-reduced-motion` media query that snaps all transitions to ~0ms),
but it's a backstop — not a substitute for component-level handling.

---

## What NOT to animate

- **Type weight or size** — type should never grow or shrink. Use opacity + Y offset to reveal.
- **Color shifts during entry** — animate the element in at its final color.
- **Anything continuous** — no auto-playing loops, no perpetual rotations, no parallax-on-scroll backgrounds. The site is calm.
- **The header on every scroll tick** — the header changes once when scrolled past the hero (transparent → frosted blur). It does not jitter, recompute, or animate continuously.
- **Page transitions** — Astro pages should load instantly. We do not animate route changes.

---

## The signature interaction (Featured Work disassembly)

The Featured Work disassembly module is the **only** long-form motion moment
on the site. It carries the brand pillar "transparent by design" — clients
can see every layer of how a Skyeline home is built.

When the interaction is implemented (its own later prompt), it lives at
`src/components/featured-work/Disassembly.tsx` and follows these constraints:

- Total animation length per layer transition: 1200–1800ms
- Layers stagger by 200ms (slower than the standard 80–120ms to give weight)
- Always reversible — pause/scrub from the user's scroll position
- Respects reduced motion: shows a static stacked layer diagram instead
- Lazy-mounted via `client:visible` so it doesn't block initial paint

---

## Where motion code lives

| Path | What goes here |
|------|----------------|
| `src/lib/motion.ts` | Shared transition presets (easeBrand, durations, stagger configs) |
| `src/lib/motion-principles.md` | This file |
| `src/components/motion/Reveal.tsx` | The standard fade-and-rise wrapper used everywhere except the disassembly |
| `src/components/featured-work/Disassembly.tsx` | The signature interaction (later prompt) |

These files will be created as we go. This document exists first so the
rules are locked in before any code references them.
