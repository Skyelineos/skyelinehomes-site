/**
 * PillarGrid — Section 3 (Why Skyeline) — the four pillars from /BRAND.md.
 *
 * Pillar text is VERBATIM from BRAND.md. Do not paraphrase or trim.
 *
 * Motion: 4-card grid with 80–120ms stagger on scroll into view. Each card
 * fades up with the brand easing. Reduced-motion users get an instant
 * appear.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

const PILLARS = [
  {
    numeral: '01',
    name: 'Transparent by design.',
    description:
      'Every dollar, every decision, every photo from the field — visible to you in real time through SkyelineOS, our custom-built client platform. No other Utah Valley builder has anything like it. We built it because we believe you should see what we see.',
  },
  {
    numeral: '02',
    name: "Built by someone who's done every job.",
    description:
      "Before managing your build, Tyler framed walls, hung drywall, ran electrical, set tile, and finished cabinets. Five years remodeling other builders' homes taught us what fails, what lasts, and what homeowners regret. We design and build accordingly.",
  },
  {
    numeral: '03',
    name: 'One principal. Every project.',
    description:
      "Project managers run daily logistics across our active builds. The principal accountability — every selection, every change order, every week's progress — never leaves Tyler's desk. Clients don't get handed off.",
  },
  {
    numeral: '04',
    name: 'Timeless, not trendy.',
    description:
      'Three consecutive years in the Parade of Homes. We choose materials, layouts, and details that age — not the ones that photograph well on closing day and date themselves in five years.',
  },
];

export default function PillarGrid() {
  const reduce = useReducedMotion();
  return (
    <motion.ol
      role="list"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
      }}
    >
      {PILLARS.map((p) => (
        <motion.li
          key={p.numeral}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.8, ease: EASE_BRAND },
            },
          }}
        >
          <span className="block font-display text-base text-slate">{p.numeral}</span>
          <span className="block w-6 h-px bg-slate mt-3" aria-hidden="true" />
          <h3 className="font-display text-2xl mt-6 text-foreground leading-snug">
            {p.name}
          </h3>
          <p className="mt-4 text-foreground/80 leading-relaxed">{p.description}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
