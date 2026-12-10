# جلسه ۴۱ — فونت و next/font

## اهداف یادگیری
- `next/font/google` و `next/font/local` را استفاده کنید.
- بدون layout shift فونت لود کنید.
- فونت فارسی (Vazirmatn) را تنظیم کنید.

## پیش‌نیازها
- جلسه ۴۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### چرا next/font؟
- خودکار self-host — بدون درخواست به Google در runtime
- بدون Flash of Unstyled Text (FOUT)
- تنظیم `font-display: swap` و fallback metrics

### Google Font
```tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({ children }) {
  return <html lang="en" className={inter.variable}><body>{children}</body></html>;
}
```

### فونت فارسی
```tsx
import localFont from "next/font/local";

const vazir = localFont({
  src: "../public/fonts/Vazirmatn.woff2",
  variable: "--font-vazir",
  display: "swap",
});
```
یا Google Font با `subsets: ["arabic"]`.

### استفاده در CSS
```css
body { font-family: var(--font-inter), sans-serif; }
```

## کد جلسه
`src/` — layout با فونت.

## جمع‌بندی
next/font = فونت بهینه بدون هزینه. جلسهٔ بعد next/image.
