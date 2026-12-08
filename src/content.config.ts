import { defineCollection, type SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// SPEC §3: Astro Content Collections, Markdown + typed Zod frontmatter.
// Locale lives in frontmatter so entries can be filtered per page locale.
const localeEnum = z.enum(["en", "ru", "es"]);

/** Employer keys (URL segment of /experience/<key>/). */
export const employerSlugs = [
  "r365",
  "vass",
  "lasth",
  "humuun",
  "smarteka",
  "brlab",
  "ignet",
] as const;
const employerEnum = z.enum(employerSlugs);

const link = z.object({ label: z.string(), url: z.url() });

// What I do — 3 points (SPEC §5.2). Body markdown = short description.
const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    locale: localeEnum,
    order: z.number(),
    title: z.string(),
  }),
});

// Experience — one entry per employer and locale. Body markdown = CV bullets.
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: ({ image }) =>
    z.object({
      locale: localeEnum,
      order: z.number(),
      /** Employer key; URL segment of /experience/<key>/. */
      key: employerEnum,
      role: z.string(),
      company: z.string(),
      location: z.string().optional(),
      dates: z.string(),
      summary: z.string(),
      stack: z.array(z.string()).default([]),
      /** Tile image; tiles without one show the company name instead. */
      cover: image().optional(),
    }),
});

// Fields shared by work projects and pet projects.
const projectFields = ({ image }: SchemaContext) => ({
  locale: localeEnum,
  order: z.number(),
  title: z.string(),
  summary: z.string(),
  /** Main link (title). */
  url: z.url().optional(),
  /** The main link is a web.archive.org snapshot (site no longer online). */
  archived: z.boolean().default(false),
  /** Extra links (store listings, source code), shown under the summary. */
  links: z.array(link).default([]),
  image: image().optional(),
  /** "contain" for logos and phone mockups, "cover" for screenshots. */
  imageFit: z.enum(["cover", "contain"]).default("cover"),
  /** Shown in "Featured projects" on the home page. */
  featured: z.boolean().default(false),
});

// Work projects — done at an employer; listed on /experience/<employer>/.
const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({ ...projectFields({ image }), employer: employerEnum }),
});

// Pet projects — personal; listed on /projects/.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object(projectFields({ image })),
});

export const collections = { services, experience, work, projects };
