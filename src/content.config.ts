import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const faqItem = z.object({ question: z.string(), answer: z.string() });

// One Markdown file per service and language: src/content/services/<locale>/<service id>.md.
// The file name is the service id, shared by every language; `urlSlug` is the URL in that language (`slug` would replace the id).
const services = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/services" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      urlSlug: z.string().regex(/^[a-z0-9-]+$/),
      summary: z.string(),
      description: z.string().max(170),
      order: z.number(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      included: z.array(z.string()).default([]),
      faq: z.array(faqItem).default([]),
      etapes: z.array(z.object({ titre: z.string(), texte: z.string() })).default([]),
      textes: z.array(z.object({ titre: z.string(), paragraphes: z.array(z.string()) })).default([]),
    }),
});

// Text written for one commune and one service: src/content/local/<locale>/<commune>--<service>.md.
// No file, no page: a commune page is never generated from a template sentence.
const local = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/local" }),
  schema: z.object({
    commune: z.string(),
    service: z.string(),
    title: z.string(),
    description: z.string().max(170),
    faq: z.array(faqItem).default([]),
  }),
});

// One Markdown file per article and language: src/content/posts/<locale>/<id>.md, the id shared by translations.
// The blog lists them by `position` first (1 is the first slot after the highlighted article), then newest first.
const posts = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        urlSlug: z.string().regex(/^[a-z0-9-]+$/),
        /** One or two sentences, on the blog cards and under the title. */
        excerpt: z.string().max(220),
        /** Search result description. */
        description: z.string().max(170),
        date: z.coerce.date(),
        /** Set when the article is substantially revised, shown next to the date. */
        updated: z.coerce.date().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** The service the article leads to (its file name): the call to action points there. */
        service: z.string().optional(),
        /** Communes the article is about (ids from site.ts). */
        communes: z.array(z.string()).default([]),
        faq: z.array(faqItem).default([]),
        /** The large slot at the top of the blog. When several are highlighted, the newest wins. */
        featured: z.boolean().default(false),
        /** Forced place in the list (1, 2, 3…), before the articles sorted by date. */
        position: z.number().int().positive().optional(),
        /** Built in development only. */
        draft: z.boolean().default(false),
      })
      .refine((p) => !p.cover || p.coverAlt, {
        message: "coverAlt est obligatoire avec une image",
        path: ["coverAlt"],
      }),
});

export const collections = { services, local, posts };
