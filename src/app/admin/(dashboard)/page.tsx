import CreateBlogButton from '@/components/admin/create-blog-button';
import DeleteBlogButton from '@/components/admin/delete-blog-button';
import EditBlogButton from '@/components/admin/edit-blog-button';
import ToggleBlogButton from '@/components/admin/toggle-blog-button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { blogService } from '@/lib/api/blog/blog.service';
import Image from 'next/image';

export default async function AdminDashboardPage() {
  const { data: blogs } = await blogService.findAllAdmin();

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <CreateBlogButton />
      </div>

      <Tabs defaultValue="blogs">
        <TabsList className="mb-6">
          <TabsTrigger value="blogs">จัดการบทความ</TabsTrigger>
          <TabsTrigger value="comments">จัดการความคิดเห็น</TabsTrigger>
        </TabsList>

        <TabsContent value="blogs">
          <div className="border rounded-xl bg-white">
            <div className="px-6 py-4 border-b">
              <span className="font-medium text-gray-700">บทความทั้งหมด ({blogs.length})</span>
            </div>
            <div className="divide-y">
              {blogs.map((blog) => (
                <div key={blog.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="relative w-20 h-16 bg-gray-200 rounded-lg shrink-0 overflow-hidden">
                    {blog.coverImage && (
                      <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{blog.title}</p>
                    <p className="text-sm text-gray-400 mb-1">{blog.slug}</p>
                    <Badge variant={blog.published ? 'default' : 'secondary'}>
                      {blog.published ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ToggleBlogButton blogId={blog.id} published={blog.published} />
                    <EditBlogButton blog={blog} />
                    <DeleteBlogButton blogId={blog.id} title={blog.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="comments">
          <div className="border rounded-xl bg-white p-6 text-gray-400 text-sm">
            รายการ comment ที่รอ approve
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
