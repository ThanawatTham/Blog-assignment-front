import { z } from 'zod';

export const commentSchema = z.object({
  senderName: z.string().min(1, 'กรุณากรอกชื่อผู้ส่ง'),
  content: z
    .string()
    .min(1, 'กรุณากรอกความคิดเห็น')
    .regex(/^[฀-๿0-9\s]+$/, 'ความคิดเห็นต้องเป็นภาษาไทยและตัวเลขเท่านั้น'),
});

export type CommentInput = z.infer<typeof commentSchema>;
