# جلسه ۹۳ — _app و _document

## اهداف یادگیری
- `_app.tsx` برای global wrapper بنویسید.
- `_document.tsx` برای HTML structure تنظیم کنید.
- تفاوت با App Router layout را بفهمید.

## پیش‌نیازها
- جلسه ۹۲

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### _app.tsx
```tsx
// pages/_app.tsx
import type { AppProps } from "next/app";
import "./globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
```
- global CSS import
- providers (Theme, Auth, QueryClient)
- فقط یک بار mount می‌شود

### _document.tsx
```tsx
// pages/_document.tsx
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```
- HTML structure
- `<html>`, `<head>`, `<body>` tags
- فقط server-side render

### App Router equivalent
```tsx
// app/layout.tsx
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}
```

## کد جلسه
`src/` — _app و _document.

## جمع‌بندی
_app/_document = legacy layout. جلسهٔ بعد Migration به App Router.
