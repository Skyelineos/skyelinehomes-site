/**
 * DesignBuildStage — one stage in the homepage Design + Build flow.
 *
 * Skyeline's positioning is a single accountable line from blank page to keys:
 *   Design (with Nicole) → Architecture (the right partner) → Build (Skyeline)
 *   → tracked throughout in SkyelineOS.
 *
 * Rendered as a horizontal four-stage sequence on a cream section — prose,
 * not icons (icons read regional per DESIGN-NORTH-STAR.md). Each stage is a
 * spaced-caps index, a Bodoni stage name, a one-line role, and a short
 * paragraph. A hairline top rule carries the sequence across.
 *
 * Exports:
 *   - DesignBuildStage: a single stage block
 *   - DesignBuildFlow (default): the staggered-reveal grid wrapper.
 *
 * CRITICAL copy constraints (per Tyler, June 2026):
 *   - The architect is an OUTSIDE PARTNER drawn from a curated group matched
 *     to each project — never imply an in-house/on-staff architect. No
 *     partner is named.
 *   - AI is mentioned SUBTLY as a tool that lets clients see the home early
 *     and iterate faster — never "AI floorplans" as a headline, never
 *     anything that reads as AI-generated architectural imagery (BRAND.md
 *     bans that outright). Frame the benefit (seeing it sooner), not the tech.
 *
 * Lives on cream. No gold. Motion mirrors the other home islands.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface Stage {
  index: string;
  name: string;
  role: string;
  description: string;
}

export const STAGES: Stage[] = [
  {
    index: '01',
    name: 'Design',
    role: 'With Nicole Rhoton',
    description:
      'It starts at a table, not a price sheet. Nicole sits down with you to map what the home needs to do — how your family actually lives, room by room — and turns it into a clear design direction before anything is drawn.',
  },
  {
    index: '02',
    name: 'Architecture',
    role: 'The right partner for your project',
    description:
      'We bring in an architect from a group of trusted partners, matched to your home’s size, site, and register. You see the plan rendered — a real view of the home you can walk through and react to, refined long before we break ground.',
  },
  {
    index: '03',
    name: 'Build',
    role: 'By Skyeline',
    description:
      'The same firm that designed it builds it. Nothing is handed across a gap between a designer who drew it and a contractor who priced it — the intent carries straight through to the finished room.',
  },
  {
    index: '04',
    name: 'Throughout',
    role: 'Tracked in SkyelineOS',
    description:
      'Every stage lives in one place — the budget, the plan, the selections, the schedule — so the line from first conversation to move-in stays visible to you the whole way.',
  },
];

interface StageProps extends Stage {}

export function DesignBuildStage({ index, name, role, description }: StageProps) {
  return (
    <div className="border-t border-line pt-6">
      <span
        className="font-sans text-xs uppercase text-slate"
        style={{ letterSpacing: '0.15em' }}
      >
        {index}
      </span>
      <h3 className="font-display text-2xl mt-4 text-foreground leading-snug">{name}</h3>
      <p
        className="mt-1 font-sans text-xs uppercase text-muted"
        style={{ letterSpacing: '0.15em' }}
      >
        {role}
      </p>
      <p className="mt-4 text-foreground/80 leading-relaxed">{description}</p>
    </div>
  );
}

export default function DesignBuildFlow() {
  const reduce = useReducedMotion();
  return (
    <motion.ol
      role="list"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 md:gap-x-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
      }}
    >
      {STAGES.map((s) => (
        <motion.li
          key={s.index}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.8, ease: EASE_BRAND },
            },
          }}
        >
          <DesignBuildStage {...s} />
        </motion.li>
      ))}
    </motion.ol>
  );
}
