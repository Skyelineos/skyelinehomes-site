/**
 * Skyeline Homes content collections.
 *
 * Four collections — projects, team, posts, testimonials.
 * Each uses the Astro 5+ loader-based pattern (glob loader), and image fields
 * use the `image()` schema helper so astro:assets can optimize them at build
 * time (AVIF + WebP + JPEG fallback, responsive srcset).
 *
 * Image paths in markdown frontmatter are RELATIVE TO THE MARKDOWN FILE.
 * For a project at src/content/projects/cascade-build.md whose hero lives at
 * src/assets/projects/cascade-build/hero.jpg, the frontmatter value is:
 *   heroImage: ../../assets/projects/cascade-build/hero.jpg
 *
 * BRAND.md is the source of truth for content tone and structure — see the
 * "Page Voice Cheat Sheet" before authoring any project or post body copy.
 */

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      slug: z.string(),
      location: z.string(),
      sqFt: z.number().int().positive(),
      yearCompleted: z.number().int().min(2010).max(2100),
      architecturalStyle: z.string(),
      briefDescription: z.string(),
      heroImage: image(),
      layers: z.array(
        z.object({
          type: z.string(),
          label: z.string(),
          image: image(),
          description: z.string(),
        }),
      ),
      testimonial: z
        .object({
          clientName: z.string(),
          location: z.string(),
          quote: z.string(),
        })
        .optional(),
      publishedAt: z.coerce.date(),
      featured: z.boolean().default(false),
      order: z.number().int().default(0),
    }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      photo: image(),
      order: z.number().int().default(0),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      publishedAt: z.coerce.date(),
      excerpt: z.string(),
      coverImage: image(),
      category: z.string(),
      author: z.string(),
    }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      clientName: z.string(),
      clientLocation: z.string(),
      quote: z.string(),
      relatedProjectSlug: z.string().optional(),
      photo: image().optional(),
    }),
});

export const collections = { projects, team, posts, testimonials };
