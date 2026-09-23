import { z } from 'zod';

export const ingestSchema = z.object({
  text: z.string().min(1, 'Text cannot be empty'),
  docId: z.string().min(1, 'Document ID is required'),
});

export const querySchema = z.object({
  question: z.string().min(1, 'Question cannot be empty'),
});
