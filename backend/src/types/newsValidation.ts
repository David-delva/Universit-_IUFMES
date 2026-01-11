import { z } from 'zod';

export const createNewsSchema = z.object({
  title: z.string().min(3, 'Titre requis (min. 3 caractères)'),
  excerpt: z.string().min(10, 'Résumé requis (min. 10 caractères)'),
  content: z.string().min(50, 'Contenu requis (min. 50 caractères)'),
  imageUrl: z.string().optional().transform(val => val === '' ? undefined : val),
  category: z.enum(['GENERAL', 'ACADEMIC', 'EVENTS', 'RESEARCH', 'ADMISSIONS', 'PARTNERSHIPS']),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
  publishedAt: z.string().optional(),
});

export const updateNewsSchema = createNewsSchema.partial();

export type CreateNewsInput = z.infer<typeof createNewsSchema>;
export type UpdateNewsInput = z.infer<typeof updateNewsSchema>;
