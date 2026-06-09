import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'data',
      source: 'projects/**.yml',
      schema: z.object({
        title: z.string(),
        slug: z.string(),
        category: z.string(),
        location: z.string(),
        overview: z.string(),
        designGoals: z.string(),
        materials: z.array(z.string()),
        duration: z.string(),
        image: z.string(),
        beforeImage: z.string(),
        afterImage: z.string(),
        featured: z.boolean().default(false),
        order: z.number().default(0),
      }),
    }),
  },
})
