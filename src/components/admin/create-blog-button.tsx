'use client';

import { BlogDialogContent } from '@/components/admin/blog-dialog-content';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function CreateBlogButton() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          สร้างบทความใหม่
        </Button>
      </DialogTrigger>
      <BlogDialogContent setOpen={setOpen} />
    </Dialog>
  );
}
