'use server';

import { signIn } from '@/lib/auth/auth';
import { LoginInput } from '@/lib/schema/auth.schema';
import { redirect } from 'next/navigation';

export const login = async (input: LoginInput) => {
  try {
    await signIn('credentials', { ...input, redirect: false });
  } catch {
    return { success: false, code: 'INVALID_CREDENTIALS' };
  }
  redirect('/admin');
};
