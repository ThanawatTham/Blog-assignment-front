import LoginForm from '@/components/auth/login-form';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
            <Lock className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">เข้าสู่ระบบ Blog</h1>
          <p className="text-gray-600">
            กรุณาเข้าสู่ระบบเพื่อดูบทความและจัดการเนื้อหา
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
