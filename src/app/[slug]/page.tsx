import CommentForm from '@/components/blog/comment-form';
import Navbar from '@/components/layout/navbar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Eye, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const mockBlog = {
  id: '1',
  title: 'เริ่มต้นพัฒนาเว็บแอปพลิเคชันด้วย React และ TypeScript',
  slug: 'getting-started-react-typescript',
  content: `React และ TypeScript เป็นคู่หูที่ทรงพลังในการพัฒนาเว็บแอปพลิเคชันสมัยใหม่

TypeScript ช่วยให้โค้ดของเรามีความปลอดภัยด้านประเภทข้อมูล ลดข้อผิดพลาด และทำให้โค้ดอ่านง่ายขึ้น
ในขณะที่ React ช่วยให้เราสร้าง UI ที่ซับซ้อนได้อย่างมีประสิทธิภาพผ่าน component-based architecture`,
  coverImage: null,
  images: [],
  published: true,
  viewCount: 121,
  createdAt: new Date().toISOString(),
  comments: [
    {
      id: '1',
      senderName: 'สมชาย',
      content: 'บทความดีมากครับ ขอบคุณ',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      senderName: 'มาลี',
      content: 'อ่านแล้วเข้าใจมากขึ้นเลย',
      createdAt: new Date().toISOString(),
    },
  ],
};

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  const blog = mockBlog;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Link href="/">
          <Button variant="ghost" className="mb-4 -ml-2 cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            ย้อนกลับ
          </Button>
        </Link>
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-200 mb-6">
          {blog.coverImage && (
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              className="object-cover"
            />
          )}
        </div>

        <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
        <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(blog.createdAt).toLocaleDateString('th-TH')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{blog.viewCount} ครั้ง</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare className="w-4 h-4" />
            <span>{blog.comments.length} ความคิดเห็น</span>
          </div>
        </div>

        {blog.images.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-8">
            {blog.images.map((img, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-lg bg-gray-200"
              >
                <Image
                  src={img}
                  alt={`ภาพ ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="prose max-w-none mb-12 whitespace-pre-line text-gray-800 leading-relaxed">
          {blog.content}
        </div>

        <section className="border-t pt-8">
          <h2 className="text-xl font-bold mb-6">
            ความคิดเห็น ({blog.comments.length})
          </h2>

          <div className="space-y-4 mb-8">
            {blog.comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-white rounded-lg p-4 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{comment.senderName}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(comment.createdAt).toLocaleDateString('th-TH')}
                  </span>
                </div>
                <p className="text-gray-600">{comment.content}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="font-semibold mb-4">แสดงความคิดเห็น</h3>
            <CommentForm blogId={blog.id} />
          </div>
        </section>
      </main>
    </div>
  );
}
