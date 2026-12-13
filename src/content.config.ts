import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const comunicados = defineCollection({
  loader: glob({ base: './src/content/comunicados', pattern: '**/*.md' }),
  schema: z.object({
    titulo: z.string().min(1),
    fecha: z.coerce.date(),
    resumen: z.string().min(1),
  }),
});

export const collections = { comunicados };
