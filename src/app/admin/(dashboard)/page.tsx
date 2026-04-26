import CommentActions from '@/components/admin/comment-actions';
import CreateBlogButton from '@/components/admin/create-blog-button';
import DeleteBlogButton from '@/components/admin/delete-blog-button';
import EditBlogButton from '@/components/admin/edit-blog-button';
import ToggleBlogButton from '@/components/admin/toggle-blog-button';
import { Badge } from '@/components/ui/badge';
import { PaginationBar } from '@/components/ui/pagination-bar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { blogService } from '@/lib/api/blog/blog.service';
import { commentService } from '@/lib/api/comment/comment.service';
import { MessageSquare } from 'lucide-react';
import Image from 'next/image';

type Props = {
  searchParams: Promise<{ blogPage?: string; commentPage?: string }>;
};

export default async function AdminDashboardPage({ searchParams }: Props) {
  const { blogPage, commentPage } = await searchParams;
  const currentBlogPage = Number(blogPage) || 1;
  const currentCommentPage = Number(commentPage) || 1;

  const [
    { data: blogs, meta: blogMeta },
    { data: comments, meta: commentMeta },
  ] = await Promise.all([
    blogService.findAllAdmin(currentBlogPage),
    commentService.findPending(currentCommentPage),
  ]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <CreateBlogButton />
      </div>

      <Tabs defaultValue="blogs">
        <TabsList className="mb-6">
          <TabsTrigger value="blogs">จัดการบทความ</TabsTrigger>
          <TabsTrigger value="comments">
            จัดการความคิดเห็น
            {commentMeta.total > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {commentMeta.total}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="blogs">
          <div className="border rounded-xl bg-white">
            <div className="px-6 py-4 border-b">
              <span className="font-medium text-gray-700">
                บทความทั้งหมด ({blogMeta.total})
              </span>
            </div>
            <div className="divide-y">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="flex items-center gap-4 px-6 py-4"
                >
                  <div className="relative w-20 h-16 bg-gray-200 rounded-lg shrink-0 overflow-hidden">
                    {blog.coverImage && (
                      <Image
                        src={blog.coverImage}
                        alt={blog.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">
                      {blog.title}
                    </p>
                    <p className="text-sm text-gray-400 mb-1">{blog.slug}</p>
                    <Badge variant={blog.published ? 'default' : 'secondary'}>
                      {blog.published ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ToggleBlogButton
                      blogId={blog.id}
                      published={blog.published}
                    />
                    <EditBlogButton blog={blog} />
                    <DeleteBlogButton blogId={blog.id} title={blog.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <PaginationBar lastPage={blogMeta.totalPages} pageParam="blogPage" />
        </TabsContent>

        <TabsContent value="comments">
          <div className="border rounded-xl bg-white">
            <div className="px-6 py-4 border-b">
              <span className="font-medium text-gray-700">
                รอการอนุมัติ ({commentMeta.total})
              </span>
            </div>
            {comments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-2">
                <MessageSquare className="w-10 h-10" />
                <p className="text-sm">ไม่มีความคิดเห็นที่รออนุมัติ</p>
              </div>
            ) : (
              <div className="divide-y">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="flex items-start gap-4 px-6 py-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">
                          {comment.senderName}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(comment.createdAt).toLocaleDateString(
                            'th-TH',
                            {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            },
                          )}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{comment.content}</p>
                    </div>
                    <CommentActions commentId={comment.id} />
                  </div>
                ))}
              </div>
            )}
          </div>
          <PaginationBar
            lastPage={commentMeta.totalPages}
            pageParam="commentPage"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
