import { z } from 'zod';

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid note id');

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, 'Title is required').max(200, 'Title must be at most 200 characters'),
    content: z.string().trim().max(20000, 'Content must be at most 20000 characters').optional().default(''),
  }),
});

export const updateNoteSchema = z.object({
  params: z.object({ id: objectIdSchema }),
  body: z
    .object({
      title: z.string().trim().min(1, 'Title is required').max(200, 'Title must be at most 200 characters').optional(),
      content: z.string().trim().max(20000, 'Content must be at most 20000 characters').optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one of title or content must be provided',
    }),
});

export const noteIdParamSchema = z.object({
  params: z.object({ id: objectIdSchema }),
});

export const listNotesQuerySchema = z.object({
  query: z.object({
    page: z.string().regex(/^\d+$/, 'page must be a positive integer').optional(),
    limit: z.string().regex(/^\d+$/, 'limit must be a positive integer').optional(),
  }),
});
