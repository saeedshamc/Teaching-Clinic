# جلسه ۳۹ — Tailwind CSS

## اهداف یادگیری
- Tailwind را با create-next-app نصب کنید.
- utility-first را در JSX بنویسید.
- dark mode و RTL را با Tailwind تنظیم کنید.

## پیش‌نیازها
- جلسه ۳۸

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
create-next-app با `--tailwind` خودکار نصب می‌کند. دستی:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
`tailwind.config.ts` و `postcss.config.mjs` ساخته می‌شوند.

### utility-first
```tsx
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Click
</button>
```

### cn() برای ترکیب
```tsx
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### dark mode
```ts
// tailwind.config.ts
darkMode: "class"
```
```tsx
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
```

### RTL
در `globals.css`: `@tailwind base; @tailwind components; @tailwind utilities;`
برای RTL، Tailwind از `rtl:` variant و `ms-`/`me-` (margin-inline-start/end) پشتیبانی می‌کند.

## کد جلسه
`src/` — صفحه با Tailwind، dark mode toggle.

## جمع‌بندی
Tailwind = سرعت و انعطاف. جلسهٔ بعد shadcn/ui.
