import CommentActions from '@/components/admin/comment-actions';
import { commentService } from '@/lib/api/comment/comment.service';
import { MessageSquare } from 'lucide-react';

export default async function AdminCommentsPage() {
  const { data: comments, meta } = await commentService.findPending();

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold">จัดการความคิดเห็น</h1>
        {meta.total > 0 && (
          <span className="bg-red-500 text-white text-sm rounded-full px-2.5 py-0.5">
            {meta.total}
          </span>
        )}
      </div>

      <div className="border rounded-xl bg-white">
        <div className="px-6 py-4 border-b">
          <span className="font-medium text-gray-700">รอการอนุมัติ ({meta.total})</span>
        </div>

        {comments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-2">
            <MessageSquare className="w-10 h-10" />
            <p className="text-sm">ไม่มีความคิดเห็นที่รออนุมัติ</p>
          </div>
        ) : (
          <div className="divide-y">
            {comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-4 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{comment.senderName}</span>
                    <span className="text-xs text-gray-400">
                      {new Date(comment.createdAt).toLocaleDateString('th-TH', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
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
    </div>
  );
}
