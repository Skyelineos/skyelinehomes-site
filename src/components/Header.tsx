/**
 * Header — single React island that owns scroll state and the mobile menu.
 *
 * Visual contract (per Tyler's "premium pattern" spec — Studio McGee /
 * Pearson Design Group register):
 *   - Logo: logo-transparent.png ONLY. The full SKYELINE/HOMES lockup
 *     with mountain icon + gold sun, no baked-in background. Renders
 *     exactly once. Never the wordmark variant.
 *   - At scrollY ≤ 10px: header background is transparent. Hero shows
 *     through and gets full visual weight.
 *   - At scrollY > 10px: header background fades to solid bg-cream with
 *     a 1px border-line bottom seam. No drop shadow, no frosted blur.
 *   - Transition: 200ms ease-out on background-color + border-color.
 *   - Logo + nav stay in their normal dark text color at every scroll
 *     position; every section background on the site sits behind the
 *     cream backdrop once the user scrolls past the hero.
 *
 * prefers-reduced-motion: the 200ms fade is snapped to ~0 by the global
 * CSS safety net in src/styles/global.css. No component-level branch
 * needed.
 */

import { useEffect, useState } from 'react';
import logoTransparent from '../assets/brand/logo-transparent.png';

const NAV = [
  { label: 'Design + Build', href: '/design-build' },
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
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const headerBgClass = scrolled
    ? 'bg-cream border-b border-line'
    : 'bg-transparent border-b border-transparent';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ease-out ${headerBgClass}`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-8 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center leading-none"
            aria-label="Skyeline Homes — home"
          >
            <img
              src={logoTransparent.src}
              width={logoTransparent.width}
              height={logoTransparent.height}
              alt="Skyeline Homes"
              className="h-12 md:h-16 w-auto"
            />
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
        className={`md:hidden fixed inset-0 z-30 bg-cream pt-32 px-6 transition-opacity duration-300 ease-out ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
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
