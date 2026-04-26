import BlogCard from '@/components/blog/blog-card';
import Navbar from '@/components/layout/navbar';

const mockBlogs = [
  {
    id: '1',
    slug: 'getting-started-react-typescript',
    title: 'เริ่มต้นพัฒนาเว็บแอปพลิเคชันด้วย React และ TypeScript',
    summary: 'บทความนี้จะพาคุณเริ่มต้นกับ React และ TypeScript ตั้งแต่การติดตั้งจนถึงการสร้างแอปพลิเคชันแรก',
    coverImage: null,
    published: true,
    createdAt: new Date().toISOString(),
    viewCount: 120,
  },
  {
    id: '2',
    slug: 'tailwind-css-game-changer',
    title: 'Tailwind CSS: Framework ที่จะเปลี่ยนวิธีการเขียน CSS ของคุณ',
    summary: 'Tailwind CSS เป็น utility-first CSS framework ที่ช่วยให้คุณสร้าง UI ได้อย่างรวดเร็วโดยไม่ต้องออกจากไฟล์ HTML',
    coverImage: null,
    published: true,
    createdAt: new Date().toISOString(),
    viewCount: 85,
  },
  {
    id: '3',
    slug: 'professional-rest-api-nodejs',
    title: 'สร้าง REST API ด้วย Node.js และ Express อย่างมืออาชีพ',
    summary: 'เรียนรู้การสร้าง REST API ที่มีประสิทธิภาพและปลอดภัยด้วย Node.js, Express และ TypeScript',
    coverImage: null,
    published: true,
    createdAt: new Date().toISOString(),
    viewCount: 200,
  },
];

export default function BlogListPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockBlogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </main>
    </div>
  );
}
