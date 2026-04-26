import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Calendar, Eye, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type BlogCardProps = {
  slug: string;
  title: string;
  summary: string;
  coverImage: string | null;
  published: boolean;
  createdAt: string;
  viewCount: number;
};

export default function BlogCard({
  slug,
  title,
  summary,
  coverImage,
  published,
  createdAt,
  viewCount,
}: BlogCardProps) {
  return (
    <Link href={`/${slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="aspect-video w-full overflow-hidden bg-gray-100">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>
        <CardHeader>
          {!published && (
            <div className="mb-2">
              <Badge variant="destructive">ฉบับร่าง</Badge>
            </div>
          )}
          <h3 className="text-xl font-semibold line-clamp-2">{title}</h3>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 line-clamp-3">{summary}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(createdAt).toLocaleDateString('th-TH')}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{viewCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
