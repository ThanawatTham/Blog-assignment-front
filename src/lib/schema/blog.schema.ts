import { z } from 'zod';

export const blogSchema = z.object({
  title: z.string().min(1, 'กรุณากรอกชื่อบทความ'),
  slug: z.string().optional(),
  content: z.string().min(1, 'กรุณากรอกเนื้อหา'),
  summary: z.string().min(1, 'กรุณากรอกสรุปบทความ'),
});

export type BlogInput = z.infer<typeof blogSchema>;
