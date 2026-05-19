/**
 * HeroScrollFade — wraps the homepage hero so its content fades out as the
 * user scrolls. By the time the headline would slide under the sticky
 * header, the content is already invisible and the next section pushes
 * cleanly up into view.
 *
 * The element rendered here IS the <section>. The scroll target ref is
 * attached to that section so useScroll measures the full hero scroll
 * distance. Children are wrapped in a motion.div that owns the opacity
 * value — fading only the content, not the section's background color
 * (so the cream backdrop persists below the header as the content goes
 * to zero).
 *
 * Opacity curve:
 *   - scrollYProgress 0.0  → opacity 1.0
 *   - scrollYProgress 0.7  → opacity 0.0   (well before the headline
 *                                            would reach the header)
 *   - scrollYProgress 1.0  → opacity 0.0   (clamped)
 *
 * prefers-reduced-motion: per /BRAND.md, replace continuous fades with a
 * single hard cut. useReducedMotion lets us swap the curve to a step
 * function — stays fully opaque, then snaps to 0 at the same threshold.
 *
 * GPU-accelerated: Framer Motion drives opacity as a MotionValue (no
 * React re-renders), the browser composites opacity changes on the
 * compositor thread, and willChange: 'opacity' promotes the element to
 * its own layer.
 */

import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef, type ReactNode } from 'react';

interface Props {
  /**
   * className applied to the rendered <section>. Use it to set
   * min-h-screen, flex centering, background — anything that would
   * otherwise sit on the static section element.
   */
  className?: string;
  children: ReactNode;
}

const FADE_END = 0.7;

export default function HeroScrollFade({ className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Reduced-motion: opacity stays 1 until we're at the cutoff, then
  // snaps to 0. Standard: smooth linear fade across [0, FADE_END].
  const opacity = useTransform(
    scrollYProgress,
    reduce ? [0, FADE_END - 0.0001, FADE_END] : [0, FADE_END],
    reduce ? [1, 1, 0] : [1, 0],
  );

  return (
    <section ref={ref} className={className}>
      <motion.div
        style={{ opacity, willChange: 'opacity' }}
        className="w-full"
      >
        {children}
      </motion.div>
    </section>
  );
}
