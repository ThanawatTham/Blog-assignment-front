import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { logout } from '@/lib/actions/auth.action';

export default function AdminNavbar() {
  return (
    <header className="border-b border-gray-200 bg-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="text-xl font-bold text-indigo-600">Blog Admin</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BookOpen className="w-4 h-4" />
            ดูบทความ
          </Button>
          <Button onClick={logout} variant="outline" size="sm">
            ออกจากระบบ
          </Button>
        </div>
      </div>
    </header>
  );
}
