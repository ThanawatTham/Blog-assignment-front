'use server';

import { blogService } from '@/lib/api/blog/blog.service';
import { BlogInput } from '@/lib/schema/blog.schema';
import { revalidatePath } from 'next/cache';

type ActionResult = { success: true } | { success: false; message: string };

type BlogMediaInput = BlogInput & {
  coverImage?: File;
  images?: File[];
};

const appendBlogFormData = (formData: FormData, input: BlogMediaInput) => {
  formData.append('title', input.title);
  formData.append('content', input.content);
  formData.append('summary', input.summary);
  if (input.slug) formData.append('slug', input.slug);
  if (input.coverImage) formData.append('coverImage', input.coverImage);
  if (input.images) {
    for (const img of input.images) {
      formData.append('images', img);
    }
  }
};

export const createBlog = async (input: BlogMediaInput): Promise<ActionResult> => {
  try {
    const formData = new FormData();
    appendBlogFormData(formData, input);
    await blogService.create(formData);
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true };
  } catch {
    return { success: false, message: 'ไม่สามารถสร้างบทความได้' };
  }
};

export const updateBlog = async (
  id: string,
  input: BlogMediaInput,
): Promise<ActionResult> => {
  try {
    const formData = new FormData();
    appendBlogFormData(formData, input);
    await blogService.update(id, formData);
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true };
  } catch {
    return { success: false, message: 'ไม่สามารถแก้ไขบทความได้' };
  }
};

export const deleteBlog = async (id: string): Promise<ActionResult> => {
  try {
    await blogService.remove(id);
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true };
  } catch {
    return { success: false, message: 'ไม่สามารถลบบทความได้' };
  }
};

export const toggleBlogStatus = async (id: string): Promise<ActionResult> => {
  try {
    await blogService.toggleStatus(id);
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true };
  } catch {
    return { success: false, message: 'ไม่สามารถเปลี่ยนสถานะบทความได้' };
  }
};
