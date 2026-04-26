'use client';

import { Button } from '@/components/ui/button';
import { toggleBlogStatus } from '@/lib/actions/blog.action';
import { Loader2 } from 'lucide-react';
import { useTransition } from 'react';
import { toast } from 'sonner';

type ToggleBlogButtonProps = {
  blogId: string;
  published: boolean;
};

export default function ToggleBlogButton({ blogId, published }: ToggleBlogButtonProps) {
  const [isPending, startTransition] = useTransition();

  const onClick = () => {
    startTransition(async () => {
      const result = await toggleBlogStatus(blogId);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(published ? 'ยกเลิกเผยแพร่แล้ว' : 'เผยแพร่แล้ว');
    });
  };

  return (
    <Button variant="outline" size="sm" onClick={onClick} disabled={isPending}>
      {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : published ? 'ยกเลิกเผยแพร่' : 'เผยแพร่'}
    </Button>
  );
}
