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
  },
});
