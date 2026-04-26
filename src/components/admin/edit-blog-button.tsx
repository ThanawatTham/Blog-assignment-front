'use client';

import { BlogDialogContent } from '@/components/admin/blog-dialog-content';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Pencil } from 'lucide-react';
import { useState } from 'react';

type EditBlogButtonProps = {
  blog: {
    id: string;
    title: string;
    slug: string;
    content: string;
    summary: string;
  };
};

export default function EditBlogButton({ blog }: EditBlogButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Pencil className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <BlogDialogContent setOpen={setOpen} blog={blog} />
    </Dialog>
  );
}
