# جلسه ۴۰ — shadcn/ui

## اهداف یادگیری
- shadcn/ui را با CLI نصب کنید.
- کامپوننت‌ها را customize کنید.
- با Tailwind و CSS variables ترکیب کنید.

## پیش‌نیازها
- جلسه ۳۹

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### چیست؟
shadcn/ui یک کامپوننت library نیست — کد کامپوننت‌ها را در پروژه خودتان کپی می‌کند. بر پایه Radix UI + Tailwind.

### نصب
```bash
npx shadcn@latest init
npx shadcn@latest add button card input dialog
```
کامپوننت‌ها در `src/components/ui/` کپی می‌شوند — کاملاً قابل ویرایش.

### استفاده
```tsx
import { Button } from "@/components/ui/button";
<Button variant="destructive">Delete</Button>
```

### variants
Button: `default | destructive | outline | secondary | ghost | link`

### تم
در `components.json` رنگ‌ها تعریف می‌شوند؛ با CSS variables در `globals.css` کنترل می‌شوند.

## کد جلسه
`src/` — نصب و استفاده از چند کامپوننت.

## جمع‌بندی
shadcn/ui = کد متعلق به خودتان + دسترسی کامل. جلسهٔ بعد فونت و next/image.
