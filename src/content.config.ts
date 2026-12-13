import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects.
// Add a file to add a project; delete it (or set draft: true) to remove one.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      metric: z.string(),
      summary: z.string(),
      does: z.string(),
      built: z.string(),
      result: z.string(),
      stack: z.array(z.string()).default([]),
      url: z.url().optional(),
      repo: z.url().optional(),
      shots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      draft: z.boolean().default(false),
    }),
});

// Study and work in src/content/journey.json, shown in `order` (oldest first).
const journey = defineCollection({
  loader: file('./src/content/journey.json'),
  schema: z.object({
    order: z.number(),
    type: z.enum(['study', 'work']),
    when: z.string(),
    title: z.string(),
    place: z.string(),
    note: z.string(),
    current: z.boolean().default(false),
  }),
});

// Certifications in src/content/certs.json. While the list is empty the
// section shows a link to LinkedIn instead of cards.
const certs = defineCollection({
  loader: file('./src/content/certs.json'),
  schema: ({ image }) => z.object({
    order: z.number().default(0),
    name: z.string(),
    issuer: z.string(),
    date: z.string(),
    category: z.string(),
    skills: z.array(z.string()).default([]),
    url: z.url().optional(),
    // Text of the link button; defaults to "Show credential".
    linkLabel: z.string().optional(),
    // Issuer logo, a file in src/assets/logos/ (path relative to certs.json).
    logo: image().optional(),
    // Tile colour behind the logo, for logos made for dark backgrounds.
    logoBg: z.string().optional(),
  }),
});

export const collections = { projects, journey, certs };
