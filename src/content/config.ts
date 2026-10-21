import { defineCollection, z } from 'astro:content';

const chapters = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    part: z.number().min(0).max(7).optional(), // 0 = Introduction, 1-7 = Parts I-VII
    order: z.number().optional(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    audio: z.object({
      src: z.string(),
      duration: z.string(),
    }).optional(),
    video: z.object({
      youtube: z.string(),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  chapters,
};
