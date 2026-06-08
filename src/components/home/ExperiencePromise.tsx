/**
 * ExperiencePromise — a single promise in "The Skyeline Experience" section.
 *
 * Editorial, prose-led treatment — NOT an icon card. Per DESIGN-NORTH-STAR.md
 * ("Service descriptions written as prose" sits on the national-leader side;
 * "bullet-point services with icons" is the regional tell), each promise is a
 * numbered block: a small Bodoni numeral, a hairline rule, a Bodoni headline,
 * and one restrained supporting paragraph.
 *
 * This file exports BOTH:
 *   - ExperiencePromise: a presentational block (used standalone if needed)
 *   - ExperiencePromiseGrid (default): the staggered-reveal grid wrapper that
 *     owns the Motion variants, mirroring PillarGrid.tsx's pattern exactly
 *     (80–120ms stagger, ease-out, reduced-motion safe).
 *
 * Color is parameterized by surface so the section can sit on cream OR taupe
 * without the component hardcoding a palette. The six promises are the
 * client-facing expression of BRAND.md's pillars (transparency, principal
 * accountability, considered build) — kept in the brand's restrained register.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface Promise {
  numeral: string;
  title: string;
  description: string;
}

export const PROMISES: Promise[] = [
  {
    numeral: '01',
    title: 'You always know what’s happening.',
    description:
      'Every build runs inside SkyelineOS, the platform we built so the current state of your home is never a mystery. Open it and you see where the work stands today — not a summary filtered through a phone call, but the same view we work from.',
  },
  {
    numeral: '02',
    title: 'You never have to chase updates.',
    description:
      'A written summary reaches you every week, whether or not you ask. Progress, what’s next, and any decision waiting on you arrive on a schedule you can count on — so following your build never becomes a second job.',
  },
  {
    numeral: '03',
    title: 'You can trust the numbers.',
    description:
      'We build cost-plus, never fixed-bid. Every line of the budget is visible, and every change order is priced before it’s approved. The figure you see is the real cost of the work — there is no margin hidden where you can’t reach it.',
  },
  {
    numeral: '04',
    title: 'Decisions feel easier.',
    description:
      'Selections come to you with context, deadlines, and guidance — not a blank order form and a due date. You make fewer decisions under pressure, and the ones that matter get the time they deserve.',
  },
  {
    numeral: '05',
    title: 'Problems are handled before they become surprises.',
    description:
      'Tyler has performed every trade in the house, and that experience reads a build early. A long lead time, a conflict between trades, a detail that won’t age well — we raise it while it’s still a small conversation, not after it’s framed in.',
  },
  {
    numeral: '06',
    title: 'The experience feels as considered as the home itself.',
    description:
      'The care that goes into a vaulted ceiling or a finished cabinet runs through everything around it — how you’re kept informed, how questions are answered, how the months are paced. The build should feel as deliberate as what it produces.',
  },
];

/** Surface the promise grid renders on — controls text color hierarchy. */
type Surface = 'light' | 'taupe';

interface BlockProps extends Promise {
  surface?: Surface;
}

const SURFACE_CLASSES: Record<
  Surface,
  { numeral: string; rule: string; title: string; body: string }
> = {
  light: {
    numeral: 'text-slate',
    rule: 'bg-slate',
    title: 'text-foreground',
    body: 'text-foreground/80',
  },
  taupe: {
    numeral: 'text-slate',
    rule: 'bg-slate',
    title: 'text-foreground',
    body: 'text-foreground/85',
  },
};

export function ExperiencePromise({
  numeral,
  title,
  description,
  surface = 'light',
}: BlockProps) {
  const c = SURFACE_CLASSES[surface];
  return (
    <>
      <span className={`block font-display text-base ${c.numeral}`}>{numeral}</span>
      <span className={`block w-6 h-px mt-3 ${c.rule}`} aria-hidden="true" />
      <h3 className={`font-display text-2xl mt-6 leading-snug ${c.title}`}>{title}</h3>
      <p className={`mt-4 leading-relaxed ${c.body}`}>{description}</p>
    </>
  );
}

interface GridProps {
  surface?: Surface;
}

export default function ExperiencePromiseGrid({ surface = 'light' }: GridProps) {
  const reduce = useReducedMotion();
  return (
    <motion.ol
      role="list"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 md:gap-x-12 md:gap-y-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{
        visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
      }}
    >
      {PROMISES.map((p) => (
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
          <ExperiencePromise {...p} surface={surface} />
        </motion.li>
      ))}
    </motion.ol>
  );
}
