import BlogCard from '@/components/blog/blog-card';
import Navbar from '@/components/layout/navbar';
import { PaginationBar } from '@/components/ui/pagination-bar';
import { blogService } from '@/lib/api/blog/blog.service';

type Props = {
  searchParams: Promise<{ search?: string; page?: string }>;
};

export default async function BlogListPage({ searchParams }: Props) {
  const { search, page } = await searchParams;
  const currentPage = Number(page) || 1;

  const { data: blogs, meta } = await blogService.findAll({ search, page: currentPage });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {blogs.length === 0 ? (
          <p className="text-center text-gray-400 py-16">ไม่พบบทความ</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} {...blog} />
            ))}
          </div>
        )}
        <PaginationBar lastPage={meta.totalPages} />
      </main>
    </div>
  );
}
