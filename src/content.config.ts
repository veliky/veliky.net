import { defineCollection } from "astro:content";
import { z } from "astro:schema";
import { glob } from "astro/loaders";

// SPEC §3: Astro Content Collections, Markdown + typed Zod frontmatter.
// Locale lives in frontmatter so entries can be filtered per page locale.
const localeEnum = z.enum(["en", "ru", "es"]);

// What I do — 3 points (SPEC §5.2). Body markdown = short description.
const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    locale: localeEnum,
    order: z.number(),
    title: z.string(),
  }),
});

// Experience — case-format cards (SPEC §5.3). Body markdown = state → did → result.
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    locale: localeEnum,
    order: z.number(),
    role: z.string(),
    company: z.string(),
    dates: z.string(),
    summary: z.string(),
  }),
});

// Projects — pet projects (SPEC §5.4). Body markdown = description.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    locale: localeEnum,
    order: z.number(),
    title: z.string(),
    url: z.string().url().optional(),
    /** Extra links (store listings, related sites), shown under the description. */
    links: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .optional(),
    summary: z.string(),
  }),
});

export const collections = { services, experience, projects };
