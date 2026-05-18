/**
 * Header — React island so we can own scroll state and the mobile menu.
 *
 * Behavior:
 *   - Initial: transparent over the hero/first section.
 *   - After scrolling past ~80px: switches to a frosted cream backdrop
 *     (backdrop-blur + bg-cream/80), with a hairline bottom border.
 *   - Mobile (<md): hamburger toggles a full-height cream panel.
 *
 * Per /BRAND.md motion principles, the transparent → blurred transition is
 * a 240ms CSS transition (small state change, not a keyframe animation).
 * Motion (Framer Motion) is reserved for content reveals + the Featured
 * Work disassembly.
 *
 * The wordmark inside is a text placeholder; once src/assets/brand/logo-*.png
 * exists this is the swap point (see src/components/Wordmark.astro).
 */

import { useEffect, useState } from 'react';

const NAV = [
  { label: 'Featured Work', href: '/featured-work' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const headerBgClass = scrolled
    ? 'bg-cream/80 backdrop-blur-md border-b border-line/60'
    : 'bg-transparent border-b border-transparent';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-300 ease-out ${headerBgClass}`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
          <a href="/" className="inline-flex items-baseline gap-2 leading-none text-foreground" aria-label="Skyeline Homes — home">
            <span className="font-display text-2xl tracking-tight">Skyeline</span>
            <span className="text-gold" aria-hidden="true">·</span>
            <span className="font-sans text-[0.65rem] uppercase tracking-[0.18em]">Homes</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground/80 hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <span className="sr-only">Menu</span>
            <div className="relative w-6 h-4">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-foreground transition-transform duration-300 ease-out ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span
                className={`absolute left-0 top-1/2 -translate-y-1/2 h-px w-6 bg-foreground transition-opacity duration-200 ease-out ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
              />
              <span
                className={`absolute left-0 bottom-0 h-px w-6 bg-foreground transition-transform duration-300 ease-out ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </div>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`md:hidden fixed inset-0 z-30 bg-cream pt-24 px-6 transition-opacity duration-300 ease-out ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-6 text-2xl font-display">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-foreground hover:text-gold transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
