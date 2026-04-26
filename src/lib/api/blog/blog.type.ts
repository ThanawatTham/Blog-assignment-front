import { Comment } from '../comment/comment.type';

export type Blog = {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  coverImage: string | null;
  images: string[];
  published: boolean;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
};

export type BlogDetail = Blog & {
  comments: Comment[];
};

export type BlogListResponse = {
  data: Blog[];
  meta: {
    total: number;
    page: number;
    totalPages: number;
  };
};
