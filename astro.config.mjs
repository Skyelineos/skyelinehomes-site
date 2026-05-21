// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// Skyeline marketing site — static output, no SSR adapter.
// React island runtime for Motion (Framer Motion) animations.
// Tailwind 4 via the Vite plugin; theme tokens live in src/styles/global.css.
export default defineConfig({
  output: 'static',
  site: 'https://skyelinehomes.com',
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // React 19 + Vite pre-bundling can intermittently strip the named
      // exports on `react-dom/client` (createRoot, hydrateRoot), which
      // breaks every React island's hydration in dev mode and leaves
      // Motion components stuck at their initial opacity:0 state.
      // Forcing these into the pre-bundle list keeps the named exports
      // intact across restarts.
      include: ['react', 'react-dom', 'react-dom/client', 'motion/react'],
    },
  },
});
