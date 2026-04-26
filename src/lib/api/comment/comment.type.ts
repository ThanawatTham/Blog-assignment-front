export type Comment = {
  id: string;
  blogId: string;
  senderName: string;
  content: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
};

export type CommentListResponse = {
  data: Comment[];
  meta: {
    total: number;
    page: number;
    totalPages: number;
  };
};
