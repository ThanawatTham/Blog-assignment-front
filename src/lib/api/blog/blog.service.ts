import { api } from '../client';
import { Blog, BlogDetail, BlogListResponse } from './blog.type';

export const blogService = {
  findAllAdmin: (page?: number) =>
    api.get<BlogListResponse>(`/blog/admin${page ? `?page=${page}` : ''}`),

  findAll: (params?: { page?: number; search?: string }) => {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.search) query.set('search', params.search);
    return api.get<BlogListResponse>(`/blog?${query.toString()}`);
  },

  findOne: (slug: string) => api.get<BlogDetail>(`/blog/${slug}`),

  create: (formData: FormData) => api.post<Blog>('/blog', formData),

  update: (id: string, formData: FormData) =>
    api.patch<Blog>(`/blog/${id}`, formData),

  toggleStatus: (id: string) => api.patch<Blog>(`/blog/${id}/status`),

  remove: (id: string) => api.delete<Blog>(`/blog/${id}`),
};
