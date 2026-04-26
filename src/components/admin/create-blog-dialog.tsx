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
import { Loader2, Plus } from 'lucide-react';
import { useState, useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';

export default function CreateBlogDialog() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BlogInput>({
    defaultValues: { title: '', slug: '', content: '', summary: '' },
    resolver: zodResolver(blogSchema),
  });

  const onSubmit = (data: BlogInput) => {
    startTransition(async () => {
      // TODO: connect to action
      console.log(data);
      reset();
      setOpen(false);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          สร้างบทความใหม่
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>สร้างบทความใหม่</DialogTitle>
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
              <FieldLabel htmlFor="slug">URL Slug (ไม่บังคับ)</FieldLabel>
              <Controller
                control={control}
                name="slug"
                render={({ field }) => (
                  <Input {...field} id={field.name} placeholder="my-blog-post (ถ้าว่างจะใช้จากชื่อ)" />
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
                  <Textarea {...field} id={field.name} placeholder="สรุปเนื้อหาสั้นๆ" rows={2} />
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
                  <Textarea {...field} id={field.name} placeholder="เนื้อหาบทความ" rows={6} />
                )}
              />
              <FieldError errors={[errors.content]} />
            </Field>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                ยกเลิก
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" /> : 'สร้างบทความ'}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
