/**
 * SkyelineOSFeatureCard — one card in the SkyelineOS feature section.
 *
 * This is the full-width premium SkyelineOS module's grid. It supersedes the
 * older 6-tile SkyelineOsGrid.tsx (which was a typographic dl on the
 * cost-plus slate section). Here the platform gets its own dedicated section
 * with eight cards, on charcoal, carrying the core message:
 *   "Our clients don’t have to wonder what’s next."
 *
 * Card register: restrained, no icons (icons read regional per
 * DESIGN-NORTH-STAR.md). Each card is a surface-on-charcoal panel with a
 * spaced-caps label and one plain-spoken line. Cards use a hairline cream
 * border at low opacity rather than a fill, to keep the charcoal section
 * feeling architectural rather than dashboard-y.
 *
 * Exports:
 *   - SkyelineOSFeatureCard: a single card
 *   - SkyelineOSFeatureGrid (default): the staggered 4-col grid wrapper.
 *
 * Motion mirrors SkyelineOsGrid.tsx / StatGrid.tsx — staggered fade-up,
 * ease-out, reduced-motion safe. No gold in this section.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface OSFeature {
  label: string;
  description: string;
}

export const OS_FEATURES: OSFeature[] = [
  { label: 'Schedule', description: 'Real dates and lead times, updated as the build moves.' },
  { label: 'Budget', description: 'Every cost-plus line, live and reconciled.' },
  { label: 'Selections', description: 'What’s chosen, what’s pending, what’s due.' },
  { label: 'Photos', description: 'The field, documented week by week.' },
  { label: 'Documents', description: 'Plans, permits, and warranties in one place.' },
  { label: 'Decisions due', description: 'What needs you, and by when, never buried.' },
  { label: 'Change orders', description: 'Priced and explained before anything proceeds.' },
  { label: 'Weekly summary', description: 'The week’s progress, written and sent to you.' },
];

interface CardProps extends OSFeature {}

export function SkyelineOSFeatureCard({ label, description }: CardProps) {
  return (
    <div className="h-full border border-on-dark/15 bg-on-dark/[0.03] p-7 md:p-8">
      <h3
        className="font-sans text-xs uppercase text-on-dark/60"
        style={{ letterSpacing: '0.15em' }}
      >
        {label}
      </h3>
      <p className="mt-4 text-on-dark leading-relaxed">{description}</p>
    </div>
  );
}

export default function SkyelineOSFeatureGrid() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
      }}
    >
      {OS_FEATURES.map((f) => (
        <motion.div
          key={f.label}
          className="h-full"
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.8, ease: EASE_BRAND },
            },
          }}
        >
          <SkyelineOSFeatureCard {...f} />
        </motion.div>
      ))}
    </motion.div>
  );
}
