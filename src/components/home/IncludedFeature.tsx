/**
 * IncludedFeature — one entry in the "What the experience includes" section.
 *
 * Deliberately NOT an icon-checklist grid. DESIGN-NORTH-STAR.md puts
 * "bullet-point services with icons" firmly in the regional column; the
 * national-leader register is prose. So each included item is a short
 * label + one-line clarification, laid out as a two-column editorial list
 * separated by hairline rules (border-line) — closer to a magazine index
 * than a feature matrix. No checkmarks, no icons.
 *
 * Exports:
 *   - IncludedFeature: a single <li> row (label + note)
 *   - IncludedFeatureList (default): the staggered-reveal <ul> wrapper.
 *
 * Lives on a cream section, so colors are fixed to the light surface.
 * The ten items are the concrete deliverables of the Skyeline experience.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface IncludedItem {
  label: string;
  note: string;
}

export const INCLUDED: IncludedItem[] = [
  {
    label: 'SkyelineOS client portal',
    note: 'The platform your entire build lives in, available the day we begin.',
  },
  {
    label: 'Weekly project updates',
    note: 'A written summary every week — progress, what’s next, what needs you.',
  },
  {
    label: 'Transparent budget tracking',
    note: 'Every line of a cost-plus budget, visible and current.',
  },
  {
    label: 'Selection and finish guidance',
    note: 'Choices arrive with context and deadlines, not a blank form.',
  },
  {
    label: 'Timeline visibility',
    note: 'Real dates and real lead times, updated as the build moves.',
  },
  {
    label: 'Change order clarity',
    note: 'Every change priced and explained before it’s approved.',
  },
  {
    label: 'Organized photos and documents',
    note: 'Field photos, plans, permits, and warranties in one place.',
  },
  {
    label: 'Skyeline Design coordination',
    note: 'Interior selections handled alongside the build, not bolted on after.',
  },
  {
    label: 'Principal accountability from Tyler',
    note: 'Your selections and change orders never leave his desk.',
  },
  {
    label: 'One-year builder warranty',
    note: 'Standard builder warranty for one year from certificate of occupancy. The relationship continues past the day you get the keys.',
  },
];

interface RowProps extends IncludedItem {}

export function IncludedFeature({ label, note }: RowProps) {
  return (
    <div className="border-t border-line pt-6">
      <h3 className="font-display text-xl text-foreground leading-snug">{label}</h3>
      <p className="mt-2 text-foreground/75 leading-relaxed">{note}</p>
    </div>
  );
}

export default function IncludedFeatureList() {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      role="list"
      className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-8 md:gap-y-10"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
      }}
    >
      {INCLUDED.map((item) => (
        <motion.li
          key={item.label}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.7, ease: EASE_BRAND },
            },
          }}
        >
          <IncludedFeature {...item} />
        </motion.li>
      ))}
    </motion.ul>
  );
}
