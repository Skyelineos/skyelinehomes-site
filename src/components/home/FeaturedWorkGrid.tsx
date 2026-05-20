/**
 * FeaturedWorkGrid — Section 6 (Featured Work) — three-card magazine grid.
 *
 * Card data is passed in from FeaturedWork.astro, which composes:
 *   - Two cards from the projects Content Collection (filtered by
 *     `featured: true`, sorted by `order`).
 *   - One hardcoded TBD card while the third project is unnamed.
 *
 * The watercolor / photo distinction is brand-distinctive: watercolor cards
 * carry a thin 1px border-line hairline; photo cards render edge-to-edge.
 * Source of truth for the rendering value is the `imageRendering` field on
 * each Content Collection entry.
 *
 * Layout: asymmetric on lg — first card spans 2×2 (the large slot), cards
 * 1 and 2 fill the right column stacked. 1-up on mobile.
 *
 * Motion: each card fades up with 80–120ms stagger on scroll into view.
 */

import { motion, useReducedMotion } from 'motion/react';

const EASE_BRAND = [0.16, 1, 0.3, 1] as const;

export interface CardData {
  href: string;
  image: { src: string; width: number; height: number };
  market: string;
  title: string;
  descriptor: string;
  rendering: 'watercolor' | 'photo';
}

interface Props {
  cards: CardData[];
}

const GRID_CLASSES = ['lg:col-span-2 lg:row-span-2', '', ''];

export default function FeaturedWorkGrid({ cards }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      role="list"
      className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-8 lg:gap-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } } }}
    >
      {cards.map((card, i) => (
        <motion.li
          key={card.title}
          className={GRID_CLASSES[i] ?? ''}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: reduce ? 0 : 0.8, ease: EASE_BRAND },
            },
          }}
        >
          <a href={card.href} className="block group">
            <div
              className={
                card.rendering === 'watercolor'
                  ? 'aspect-[4/5] overflow-hidden border border-line bg-surface'
                  : 'aspect-[4/5] overflow-hidden'
              }
            >
              <img
                src={card.image.src}
                width={card.image.width}
                height={card.image.height}
                alt={`${card.title} — ${card.descriptor}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <p
              className="font-sans text-[0.7rem] uppercase text-slate mt-5"
              style={{ letterSpacing: '0.15em' }}
            >
              {card.market}
            </p>
            <h3 className="font-display text-2xl mt-2 text-foreground group-hover:text-foreground/70 transition-colors duration-200">
              {card.title}
            </h3>
            <p className="mt-2 text-muted">{card.descriptor}</p>
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
}
