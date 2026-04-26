import { api } from '../client';
import { Comment, CommentListResponse } from './comment.type';

export const commentService = {
  create: (blogId: string, body: { senderName: string; content: string }) =>
    api.post<Comment>(`/comment`, { blogId, ...body }),

  findPending: (page?: number) =>
    api.get<CommentListResponse>(`/comment/pending${page ? `?page=${page}` : ''}`),

  approve: (id: string) => api.patch<Comment>(`/comment/${id}/approve`),

  reject: (id: string) => api.patch<Comment>(`/comment/${id}/reject`),
};
