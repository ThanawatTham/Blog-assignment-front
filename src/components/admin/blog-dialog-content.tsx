'use client';

import { Button } from '@/components/ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { createBlog, updateBlog } from '@/lib/actions/blog.action';
import { blogSchema, BlogInput } from '@/lib/schema/blog.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ImagePlus, Loader2, X } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

const MAX_IMAGES = 6;

type BlogDialogContentProps = {
  setOpen: (open: boolean) => void;
  blog?: {
    id: string;
    title: string;
    slug: string;
    content: string;
    summary: string;
    coverImage?: string | null;
    images?: string[];
  };
};

export function BlogDialogContent({ setOpen, blog }: BlogDialogContentProps) {
  const isEdit = !!blog;
  const [isPending, startTransition] = useTransition();

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(blog?.coverImage ?? null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>(blog?.images ?? []);

  const coverRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<HTMLInputElement>(null);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BlogInput>({
    defaultValues: {
      title: blog?.title ?? '',
      slug: blog?.slug ?? '',
      content: blog?.content ?? '',
      summary: blog?.summary ?? '',
    },
    resolver: zodResolver(blogSchema),
  });

  const onCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const onImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    const remaining = MAX_IMAGES - imagePreviews.length;
    const toAdd = selected.slice(0, remaining);
    if (toAdd.length < selected.length) {
      toast.warning(`เพิ่มได้อีก ${remaining} รูป (สูงสุด ${MAX_IMAGES} รูป)`);
    }
    setImageFiles((prev) => [...prev, ...toAdd]);
    setImagePreviews((prev) => [
      ...prev,
      ...toAdd.map((f) => URL.createObjectURL(f)),
    ]);
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: BlogInput) => {
    startTransition(async () => {
      const result = isEdit
        ? await updateBlog(blog.id, {
            ...data,
            coverImage: coverFile ?? undefined,
            images: imageFiles,
          })
        : await createBlog({
            ...data,
            coverImage: coverFile ?? undefined,
            images: imageFiles,
          });

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(isEdit ? 'แก้ไขบทความสำเร็จ' : 'สร้างบทความสำเร็จ');
      reset();
      setOpen(false);
    });
  };

  return (
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{isEdit ? 'แก้ไขบทความ' : 'สร้างบทความใหม่'}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <Field className="space-y-2">
            <FieldLabel>ภาพปก (Cover Image)</FieldLabel>
            <div
              className="relative w-full h-40 rounded-lg border-2 border-dashed border-gray-300 overflow-hidden cursor-pointer hover:border-gray-400 transition-colors"
              onClick={() => coverRef.current?.click()}
            >
              {coverPreview ? (
                <Image src={coverPreview} alt="cover" fill className="object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-1">
                  <ImagePlus className="w-8 h-8" />
                  <span className="text-sm">คลิกเพื่ออัปโหลดภาพปก</span>
                </div>
              )}
            </div>
            <input
              ref={coverRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onCoverChange}
            />
          </Field>

          <Field className="space-y-2">
            <FieldLabel>
              รูปภาพประกอบ ({imagePreviews.length}/{MAX_IMAGES})
            </FieldLabel>
            <div className="grid grid-cols-3 gap-2">
              {imagePreviews.map((src, i) => (
                <div key={i} className="relative aspect-video rounded-lg overflow-hidden group">
                  <Image src={src} alt={`image-${i}`} fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-black/60 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
              {imagePreviews.length < MAX_IMAGES && (
                <button
                  type="button"
                  onClick={() => imagesRef.current?.click()}
                  className="aspect-video rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-gray-400 transition-colors gap-1"
                >
                  <ImagePlus className="w-5 h-5" />
                  <span className="text-xs">เพิ่มรูป</span>
                </button>
              )}
            </div>
            <input
              ref={imagesRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={onImagesChange}
            />
          </Field>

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
            <FieldLabel htmlFor="slug">URL Slug {!isEdit && '(ไม่บังคับ)'}</FieldLabel>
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
              {isPending ? <Loader2 className="animate-spin" /> : isEdit ? 'บันทึก' : 'สร้างบทความ'}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </DialogContent>
  );
}
