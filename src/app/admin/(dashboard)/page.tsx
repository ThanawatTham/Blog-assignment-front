import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pencil, Trash2 } from 'lucide-react';

const mockBlogs = [
  { id: 1, title: 'เริ่มต้นพัฒนาเว็บแอปพลิเคชันด้วย React และ TypeScript', slug: '/getting-started-with-react-typescript', published: true, author: 'สมชาย ใจดี' },
  { id: 2, title: 'Tailwind CSS: Framework ที่จะเปลี่ยนวิธีการเขียน CSS ของคุณ', slug: '/tailwind-css-game-changer', published: true, author: 'วิชัย รักเรียน' },
  { id: 3, title: 'สร้าง REST API ด้วย Node.js และ Express อย่างมืออาชีพ', slug: '/professional-rest-api-nodejs', published: false, author: 'ปิยะ โค้คดี' },
];

export default function AdminDashboardPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <Button>สร้างบทความใหม่</Button>
      </div>

      <Tabs defaultValue="blogs">
        <TabsList className="mb-6">
          <TabsTrigger value="blogs">จัดการบทความ</TabsTrigger>
          <TabsTrigger value="comments">
            จัดการความคิดเห็น
            <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">2</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="blogs">
          <div className="border rounded-xl bg-white">
            <div className="px-6 py-4 border-b">
              <span className="font-medium text-gray-700">บทความทั้งหมด ({mockBlogs.length})</span>
            </div>
            <div className="divide-y">
              {mockBlogs.map((blog) => (
                <div key={blog.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="w-20 h-16 bg-gray-200 rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{blog.title}</p>
                    <p className="text-sm text-gray-400 mb-1">{blog.slug}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant={blog.published ? 'default' : 'secondary'}>
                        {blog.published ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                      </Badge>
                      <span className="text-sm text-gray-500">{blog.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button variant="outline" size="sm">
                      {blog.published ? 'ยกเลิก' : 'เผยแพร่'}
                    </Button>
                    <Button variant="outline" size="icon">
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="destructive" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
