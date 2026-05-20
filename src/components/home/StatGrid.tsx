/**
 * StatGrid — Section 5 (By the Numbers) — four large stat blocks with
 * scroll-triggered count-up animation.
 *
 * Figures match /BRAND.md "Scale and credibility":
 *   9 custom homes delivered
 *   4 homes in production
 *   3 consecutive Parade of Homes years
 *   $15M+ production book
 *
 * Motion: each numeral animates from 0 to its target over 800–1200ms on
 * scroll into view, ease-out. Reduced-motion users see the final value
 * instantly with no animation.
 *
 * The "$" prefix and "M+" suffix on the production-book stat are static
 * (rendered as plain spans); only the digit animates.
 */

import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

interface Stat {
  to: number;
  duration: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const STATS: Stat[] = [
  { to: 9, duration: 1.0, label: 'Custom homes delivered' },
  { to: 4, duration: 0.9, label: 'Homes in production' },
  { to: 3, duration: 0.9, label: 'Consecutive Parade of Homes years' },
  { to: 15, duration: 1.2, prefix: '$', suffix: 'M+', label: 'Production book' },
];

function CountUp({ to, duration }: { to: number; duration: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const value = useMotionValue(reduce ? to : 0);
  const rounded = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration, ease: EASE_BRAND });
    return () => controls.stop();
  }, [inView, to, duration, reduce, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export default function StatGrid() {
  const reduce = useReducedMotion();
  return (
    <motion.dl
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}
    >
      {STATS.map((stat) => (
        <motion.div
          key={stat.label}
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
            className="font-display text-on-dark leading-none"
            style={{ fontSize: 'clamp(4rem, 8vw, 8rem)' }}
          >
            {stat.prefix && <span>{stat.prefix}</span>}
            <CountUp to={stat.to} duration={stat.duration} />
            {stat.suffix && <span>{stat.suffix}</span>}
          </dt>
          <dd
            className="font-sans text-xs uppercase text-on-dark/60 mt-6"
            style={{ letterSpacing: '0.15em' }}
          >
            {stat.label}
          </dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}
