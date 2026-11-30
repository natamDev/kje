import { z } from 'astro:content';

export const actualiteSchema = z.object({
  title: z.string(),
  // Meta description (110 à 160 caractères, avec « karaté » et « Aubagne »).
  description: z.string().optional(),
  date: z.coerce.date(),
  coverImage: z.string().optional(),
  medias: z.array(z.string()).optional(),
  video: z.string().optional(),
  // Publication d'origine (Facebook…), affichée en lien sous l'article.
  lienPublication: z.string().url().optional(),
});
