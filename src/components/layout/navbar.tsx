import { SearchInput } from '@/components/layout/search-input';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <h1 className="text-3xl font-bold text-indigo-600">Blog assignment</h1>
          </Link>
          <Link href="/admin">
            <Button>
              <Lock className="w-4 h-4 mr-2" />
              Admin Panel
            </Button>
          </Link>
        </div>
        <SearchInput placeholder="ค้นหาบทความ..." />
      </div>
    </header>
  );
}
