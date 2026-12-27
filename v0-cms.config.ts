import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(['draft', 'published']).default('draft'),
        category: z.string().min(1),
        summary: fields.textarea(),
        stack: fields.tags(),
        accent: z.string().default('#3b82f6'),
        featured: z.boolean().default(false),
        thumbnail: fields.image().optional(),
        previewVideo: fields.url().optional(),
        liveUrl: fields.url().optional(),
        problem: fields.markdown().optional(),
        solution: fields.markdown().optional(),
        features: fields.tags().optional(),
        seoTitle: z.string().optional(),
        seoDescription: fields.textarea().optional(),
      }),
    }),
  },
})
