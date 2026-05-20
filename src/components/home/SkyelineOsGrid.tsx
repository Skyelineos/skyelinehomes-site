/**
 * SkyelineOsGrid — Section 4 (Cost-plus + SkyelineOS) right column.
 *
 * A six-tile typographic key-value grid representing what SkyelineOS exposes
 * to clients. Labels are spaced caps in muted cream on the slate section;
 * descriptions are full cream.
 *
 * Per the audit decision, label color is `text-on-dark/60` (cream at 60%
 * opacity) — text-muted and text-slate/60 both collapse into the slate
 * background. Cream-muted creates real hierarchy with the full-cream
 * description text.
 *
 * Motion: staggered fade-up on scroll into view, 80–120ms between tiles.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

const TILES = [
  { label: 'Budget', description: 'Every line, live.' },
  { label: 'Schedule', description: 'Real dates, real lead times.' },
  { label: 'Selections', description: 'Decisions tracked, deadlines flagged.' },
  { label: 'Change orders', description: 'Priced before approval.' },
  { label: 'Documents', description: 'Plans, permits, warranties, in one place.' },
  { label: 'Messages', description: 'One thread, every party.' },
];

export default function SkyelineOsGrid() {
  const reduce = useReducedMotion();
  return (
    <motion.dl
      className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
      }}
    >
      {TILES.map((tile) => (
        <motion.div
          key={tile.label}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.8, ease: EASE_BRAND },
            },
          }}
        >
          <dt
            className="font-sans text-xs uppercase text-on-dark/60"
            style={{ letterSpacing: '0.15em' }}
          >
            {tile.label}
          </dt>
          <dd className="mt-3 text-on-dark leading-relaxed">{tile.description}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}
