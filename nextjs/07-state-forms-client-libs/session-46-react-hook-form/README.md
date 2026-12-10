# جلسه ۴۶ — React Hook Form

## اهداف یادگیری
- `useForm` را با register و handleSubmit استفاده کنید.
- validation با ZodResolver انجام دهید.
- خطاها و touched fields را نمایش دهید.

## پیش‌نیازها
- جلسه ۴۵

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install react-hook-form @hookform/resolvers zod
```

### فرم ساده
```tsx
"use client";
import { useForm } from "react-hook-form";

export function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: "نام الزامی است" })} />
      {errors.name && <span>{errors.name.message}</span>}
      <button type="submit">Submit</button>
    </form>
  );
}
```

### با Zod
```tsx
const schema = z.object({ email: z.string().email(), age: z.number().min(18) });
const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });
```

### controlled vs uncontrolled
RHF uncontrolled است — performant، بدون re-render در هر keystroke.

## کد جلسه
`src/` — فرم تماس با validation.

## جمع‌بندی
RHF = فرم‌های سریع و validation قوی. جلسهٔ بعد TanStack Query.
