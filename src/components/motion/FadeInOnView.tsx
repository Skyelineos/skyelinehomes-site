/**
 * FadeInOnView — the standard fade-and-rise wrapper used everywhere on the
 * site except the Featured Work disassembly module.
 *
 * Per /BRAND.md motion principles:
 *   - 600–1200ms duration (default 800ms)
 *   - ease-out only (cubic-bezier(0.16, 1, 0.3, 1) — mirrors --ease-brand)
 *   - respects prefers-reduced-motion (instant fade-in, no Y offset)
 *   - viewport `once: true` so reveals don't re-fire when scrolled back over
 *
 * For grouped reveals with stagger (cards, key-value tiles, stat blocks),
 * the section-specific React island handles its own variants — this
 * component is for single-block fades.
 */

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Reveal duration in seconds. Default 0.8. */
  duration?: number;
  /** Pixels of Y offset to translate from. Default 16. */
  offset?: number;
  /** className applied to the wrapping motion.div. */
  className?: string;
}

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export default function FadeInOnView({
  children,
  duration = 0.8,
  offset = 16,
  className,
}: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: reduce ? 0 : duration, ease: EASE_BRAND }}
    >
      {children}
    </motion.div>
  );
}
