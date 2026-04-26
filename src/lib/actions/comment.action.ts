'use server';

import { commentService } from '@/lib/api/comment/comment.service';
import { CommentInput } from '@/lib/schema/comment.schema';
import { revalidatePath } from 'next/cache';

type ActionResult = { success: true } | { success: false; message: string };

export const createComment = async (
  blogId: string,
  input: CommentInput,
): Promise<ActionResult> => {
  try {
    await commentService.create(blogId, input);
    revalidatePath(`/[slug]`, 'page');
    return { success: true };
  } catch {
    return { success: false, message: 'ไม่สามารถส่งความคิดเห็นได้' };
  }
};
