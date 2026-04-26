'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { commentSchema, CommentInput } from '@/lib/schema/comment.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';

type CommentFormProps = {
  blogId: string;
};

export default function CommentForm({ blogId }: CommentFormProps) {
  const [isPending, startTransition] = useTransition();

  const {
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm<CommentInput>({
    defaultValues: { senderName: '', content: '' },
    resolver: zodResolver(commentSchema),
  });

  const onSubmit = (data: CommentInput) => {
    startTransition(async () => {
      // TODO: connect to action
      console.log({ blogId, ...data });
      reset();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field className="space-y-2">
          <FieldLabel htmlFor="senderName">ชื่อผู้ส่ง</FieldLabel>
          <Controller
            control={control}
            name="senderName"
            render={({ field }) => (
              <Input {...field} id={field.name} type="text" placeholder="กรอกชื่อของคุณ" />
            )}
          />
          <FieldError errors={[errors.senderName]} />
        </Field>

        <Field className="space-y-2">
          <FieldLabel htmlFor="content">ความคิดเห็น (ภาษาไทยและตัวเลขเท่านั้น)</FieldLabel>
          <Controller
            control={control}
            name="content"
            render={({ field }) => (
              <Input {...field} id={field.name} type="text" placeholder="กรอกความคิดเห็น..." />
            )}
          />
          <FieldError errors={[errors.content]} />
        </Field>

        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="animate-spin" />
              กำลังส่ง...
            </>
          ) : (
            'ส่งความคิดเห็น'
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}
