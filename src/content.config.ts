import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const voci = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/voci' }),
  schema: z.object({
    lemma: z.string(),
    accento: z.string().optional(), // lemma con l'accento tonico, se non è già nel lemma
    varianti: z.array(z.string()).default([]), // altre forme della stessa parola, trovate anche dalla ricerca
    tipo: z.array(z.string()),
    significato: z.string(),
    esempi: z.array(z.object({ dialetto: z.string(), italiano: z.string() })).default([]),
    fonte: z.string().optional(),
    // Dove la parola è attestata; la pagina è quella del PDF
    riferimenti: z.array(z.object({
      opera: z.enum(['vocabolario', 'terra-nostra']),
      forma: z.string(),
      pagina: z.number().int().positive(),
    })).default([]),
    aggiunta: z.coerce.date(),
  }),
});

export const collections = { voci };
