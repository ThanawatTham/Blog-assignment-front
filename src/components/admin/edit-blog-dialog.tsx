'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { blogSchema, BlogInput } from '@/lib/schema/blog.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Pencil } from 'lucide-react';
import { useState, useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';

type EditBlogDialogProps = {
  blog: {
    id: string;
    title: string;
    slug: string;
    content: string;
    summary: string;
  };
};

export default function EditBlogDialog({ blog }: EditBlogDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BlogInput>({
    defaultValues: {
      title: blog.title,
      slug: blog.slug,
      content: blog.content,
      summary: blog.summary,
    },
    resolver: zodResolver(blogSchema),
  });

  const onSubmit = (data: BlogInput) => {
    startTransition(async () => {
      // TODO: connect to action
      console.log({ id: blog.id, ...data });
      setOpen(false);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Pencil className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>แก้ไขบทความ</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field className="space-y-2">
              <FieldLabel htmlFor="title">ชื่อบทความ</FieldLabel>
              <Controller
                control={control}
                name="title"
                render={({ field }) => (
                  <Input {...field} id={field.name} placeholder="กรอกชื่อบทความ" />
                )}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <Field className="space-y-2">
              <FieldLabel htmlFor="slug">URL Slug</FieldLabel>
              <Controller
                control={control}
                name="slug"
                render={({ field }) => (
                  <Input {...field} id={field.name} placeholder="my-blog-post" />
                )}
              />
              <FieldError errors={[errors.slug]} />
            </Field>

            <Field className="space-y-2">
              <FieldLabel htmlFor="summary">สรุปบทความ</FieldLabel>
              <Controller
                control={control}
                name="summary"
                render={({ field }) => (
                  <Textarea {...field} id={field.name} rows={2} />
                )}
              />
              <FieldError errors={[errors.summary]} />
            </Field>

            <Field className="space-y-2">
              <FieldLabel htmlFor="content">เนื้อหา</FieldLabel>
              <Controller
                control={control}
                name="content"
                render={({ field }) => (
                  <Textarea {...field} id={field.name} rows={6} />
                )}
              />
              <FieldError errors={[errors.content]} />
            </Field>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                ยกเลิก
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" /> : 'บันทึก'}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
