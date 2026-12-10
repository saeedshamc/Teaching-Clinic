# جلسه ۴۲ — next/image و Dark Mode

## اهداف یادگیری
- `next/image` را برای بهینه‌سازی تصویر استفاده کنید.
- `fill`، `sizes` و `priority` را بشناسید.
- Dark Mode را با Tailwind و class strategy پیاده کنید.

## پیش‌نیازها
- جلسه ۴۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### next/image
```tsx
import Image from "next/image";

<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority />
```
- خودکار resize، WebP/AVIF، lazy loading
- `fill` برای fill container + `sizes` برای ریسپانسیو
- `priority` برای LCP image — بالای صفحه

```tsx
<div className="relative h-64">
  <Image src="/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
</div>
```

### Dark Mode با class strategy
```ts
// tailwind.config.ts
darkMode: "class"
```
```tsx
// components/ThemeToggle.tsx
"use client";
export function ThemeToggle() {
  return <button onClick={() => document.documentElement.classList.toggle("dark")}>Toggle</button>;
}
```
```html
<html className="dark">  <!-- یا بدون آن برای light -->
```

### جلوگیری از flash
اسکریپت کوچک در `layout.tsx` قبل از hydration تم را از localStorage می‌خواند.

## کد جلسه
`src/` — گالری تصاویر + dark mode toggle.

## جمع‌بندی
image + dark mode = UX حرفه‌ای. جلسهٔ بعد RTL و Capstone فاز.
