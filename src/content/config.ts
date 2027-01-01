import { defineCollection, z } from "astro:content";
import { books } from "@/lib/books";

export const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()),
  coverImage: z.string(),
  isFeatured: z.boolean().default(false),
  redirect: z.string().optional(),
  draft: z.boolean().optional().default(false),
  originalPost: z
    .object({
      url: z.string().url(),
      platform: z.string(),
    })
    .optional(),
  series: z
    .object({
      name: z.string(),
      order: z.number(),
    })
    .optional(),
});

export type BlogFrontmatter = z.infer<typeof blogSchema>;

const blogCollection = defineCollection({
  type: "content",
  schema: blogSchema,
});

const bookNotesCollection = defineCollection({
  type: "content",
  schema: z.object({
    book: z
      .string()
      .refine((name) => books.some((book) => book.name === name), {
        message: "No book with this name in src/data/books.json",
      }),
  }),
});

export const collections = {
  blog: blogCollection,
  books: bookNotesCollection,
};
