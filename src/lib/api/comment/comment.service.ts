import { api } from '../client';
import { Comment } from './comment.type';

export const commentService = {
  create: (blogId: string, body: { senderName: string; content: string }) =>
    api.post<Comment>(`/comment`, { blogId, ...body }),
};
