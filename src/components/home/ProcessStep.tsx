/**
 * ProcessStep — one step in the homepage Process section.
 *
 * A calm, linear sequence — not a numbered marketing funnel. Rendered as a
 * vertical list on a slate section: a spaced-caps step index, a Bodoni
 * step title, and one supporting line. A hairline rule on the left edge
 * carries the eye down the sequence (the "linear" read the spec asks for)
 * without resorting to connector-dot timeline clichés.
 *
 * Exports:
 *   - ProcessStep: a single step row
 *   - ProcessStepList (default): the staggered-reveal wrapper.
 *
 * Colors are fixed to the dark (slate) surface this section lives on.
 * Motion mirrors the rest of the home islands. No gold in this section.
 *
 * This is the homepage's condensed process moment — the full, evidence-based
 * cost-plus explanation still lives on /process per the BRAND.md page cheat
 * sheet; this section links there.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface Step {
  index: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    index: '01',
    title: 'First conversation',
    description:
      'We talk about the home you’re imagining and the life it’s for — no pressure, no quote on the table. The goal is to understand the project, not to close it.',
  },
  {
    index: '02',
    title: 'Site and scope alignment',
    description:
      'We walk the land or the existing home and agree on what the project actually is — its size, its constraints, and what matters most to you.',
  },
  {
    index: '03',
    title: 'Design direction',
    description:
      'Architecture and interior direction take shape together, with Skyeline Design coordinating selections so the home reads as one considered whole.',
  },
  {
    index: '04',
    title: 'Budget planning',
    description:
      'We build the cost-plus budget line by line, in the open. You see the real numbers before the first wall goes up.',
  },
  {
    index: '05',
    title: 'Build preparation',
    description:
      'Permits, trades, and lead times are sequenced before we break ground — the quiet work that keeps the build itself calm.',
  },
  {
    index: '06',
    title: 'Construction visibility',
    description:
      'The build runs inside SkyelineOS: weekly summaries, live budget, field photos, and every decision tracked where you can see it.',
  },
  {
    index: '07',
    title: 'Move-in and care',
    description:
      'We hand over an organized record of the home, then stay on through the one-year builder warranty, which runs from certificate of occupancy. The relationship doesn’t end at the keys.',
  },
];

interface StepProps extends Step {}

export function ProcessStep({ index, title, description }: StepProps) {
  return (
    <div className="border-l border-on-dark/20 pl-6 md:pl-8">
      <span
        className="font-sans text-xs uppercase text-on-dark/50"
        style={{ letterSpacing: '0.15em' }}
      >
        Step {index}
      </span>
      <h3 className="font-display text-2xl md:text-3xl mt-3 text-on-dark leading-snug">
        {title}
      </h3>
      <p className="mt-3 max-w-xl text-on-dark/80 leading-relaxed">{description}</p>
    </div>
  );
}

export default function ProcessStepList() {
  const reduce = useReducedMotion();
  return (
    <motion.ol
      role="list"
      className="space-y-12 md:space-y-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
      }}
    >
      {STEPS.map((s) => (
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
          <ProcessStep {...s} />
        </motion.li>
      ))}
    </motion.ol>
  );
}
