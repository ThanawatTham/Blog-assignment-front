'use client';

import { Button } from '@/components/ui/button';
import { approveComment, rejectComment } from '@/lib/actions/comment.action';
import { Check, Loader2, X } from 'lucide-react';
import { useTransition } from 'react';
import { toast } from 'sonner';

export default function CommentActions({ commentId }: { commentId: string }) {
  const [isPending, startTransition] = useTransition();

  const onApprove = () => {
    startTransition(async () => {
      const result = await approveComment(commentId);
      if (!result.success) toast.error(result.message);
      else toast.success('อนุมัติความคิดเห็นแล้ว');
    });
  };

  const onReject = () => {
    startTransition(async () => {
      const result = await rejectComment(commentId);
      if (!result.success) toast.error(result.message);
      else toast.success('ปฏิเสธความคิดเห็นแล้ว');
    });
  };

  return (
    <div className="flex gap-2 shrink-0">
      <Button size="sm" onClick={onApprove} disabled={isPending}>
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
        อนุมัติ
      </Button>
      <Button size="sm" variant="destructive" onClick={onReject} disabled={isPending}>
        <X className="w-4 h-4" />
        ปฏิเสธ
      </Button>
    </div>
  );
}
