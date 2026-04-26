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

export type BlogListResponse = {
  data: Blog[];
  meta: {
    total: number;
    page: number;
    totalPages: number;
  };
};
