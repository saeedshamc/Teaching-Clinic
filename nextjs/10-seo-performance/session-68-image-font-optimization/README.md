# جلسه ۶۸ — بهینه‌سازی Image و Font

## اهداف یادگیری
- `next/image` را عمیق استفاده کنید.
- `next/font` برای performance بهینه کنید.
- remote images و custom loader را تنظیم کنید.

## پیش‌نیازها
- جلسه ۶۷

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### next/image پیشرفته
```tsx
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### remote images
```ts
// next.config.ts
images: {
  remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }],
}
```

### next/font بهینه
```tsx
const inter = Inter({ subsets: ["latin"], display: "swap", preload: true });
```
- `preload: true` برای font اصلی
- `adjustFontFallback` برای metrics
- variable fonts برای وزن‌های متعدد

### font-display
`swap` = متن با fallback نمایش داده می‌شود — بهتر برای CWV

## کد جلسه
`src/` — گالری بهینه + font.

## جمع‌بندی
Image و font = بزرگ‌ترین impact روی CWV. جلسهٔ بعد Bundle Analysis.
