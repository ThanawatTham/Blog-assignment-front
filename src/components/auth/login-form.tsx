'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { login } from '@/lib/actions/auth.action';
import { loginSchema, LoginInput } from '@/lib/schema/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';

export default function LoginForm() {
  const {
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<LoginInput>({
    defaultValues: {
      username: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: LoginInput) => {
    startTransition(async () => {
      const res = await login(data);
      if (res && !res.success) {
        setError('root', {
          message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
        });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field className="space-y-2">
          <FieldLabel htmlFor="username">ชื่อผู้ใช้</FieldLabel>
          <Controller
            control={control}
            name="username"
            render={({ field }) => (
              <Input
                {...field}
                id={field.name}
                type="text"
                placeholder="กรอกชื่อผู้ใช้"
              />
            )}
          />
          <FieldError errors={[errors.username]} />
        </Field>

        <Field className="space-y-2">
          <FieldLabel htmlFor="password">รหัสผ่าน</FieldLabel>
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder="กรอกรหัสผ่าน"
              />
            )}
          />
          <FieldError errors={[errors.password]} />
        </Field>

        <FieldError errors={[errors.root]} />

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="animate-spin" />
              กำลังเข้าสู่ระบบ...
            </>
          ) : (
            'เข้าสู่ระบบ'
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}
