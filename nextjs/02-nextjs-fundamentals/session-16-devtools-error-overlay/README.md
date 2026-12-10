# جلسه ۱۶ — DevTools و Error Overlay

## اهداف یادگیری
- React DevTools و Next.js DevTools را استفاده کنید.
- Error Overlay را بخوانید و رفع کنید.
- `next dev` و Turbopack را بشناسید.
- Logging و debugging در Server Components را یاد بگیرید.

## پیش‌نیازها
- جلسه ۱۵

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### React DevTools
- Browser extension — component tree، props، state، hooks را inspect می‌کند
- در Server Components محدودتر است (فقط Client Components)

### Next.js DevTools (built-in)
- با Next 15+: indicator در corner مرورگر — compile times، route info
- `next dev` → indicator پایین-چپ
- روی آن کلیک کنید → panel با errors، routes، build info

### Error Overlay
وقتی خطا در dev رخ دهد، overlay تمام صفحه با:
- stack trace دقیق
- لینک به فایل و خط
- code frame
- "Copy error" برای share

### Turbopack vs Webpack
```bash
next dev --turbopack   # پیش‌فرض در Next 15 — سریع‌تر
next dev               # webpack fallback
```

### Debugging Server Components
```tsx
export default async function Page() {
  console.log("Server render — appears in terminal, NOT browser console");
  const data = await fetch(...);
  return <div>{data}</div>;
}
```
- Server Components در **terminal** log می‌شوند (نه browser)
- Client Components در **browser console**

### VS Code Debugger
`.vscode/launch.json`:
```json
{
  "type": "node",
  "request": "launch",
  "name": "Next.js",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev"],
  "console": "integratedTerminal"
}
```

## کد جلسه
`src/` — نمونه خطا برای تست overlay + launch config.

## جمع‌بندی
ابزارهای dev سریع‌تر شما را دیباگ می‌کنند. فاز ۲ با routing advanced تمام می‌شود.
