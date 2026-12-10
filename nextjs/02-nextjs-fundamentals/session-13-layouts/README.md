# جلسه ۱۳ — Layoutها

## اهداف یادرسی
- root layout و nested layout را درک کنید.
- `children` prop را بفهمید.
- چند layout برای routeهای مختلف بسازید.
- Template در برابر Layout را بشناسید.

## پیش‌نیازها
- جلسه ۱۲

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Root Layout — اجباری
```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```
تنها جایی که `<html>` و `<body>` مجاز است. metadata هم اینجا export می‌شود.

### Nested Layouts
```
app/
├── layout.tsx          # root — html/body + nav اصلی
├── dashboard/
│   ├── layout.tsx      # sidebar مخصوص dashboard
│   └── page.tsx
└── blog/
    ├── layout.tsx      # header مخصوص blog
    └── page.tsx
```
Layoutهای تودرتو روی هم سوار می‌شوند: root → dashboard → page.

### children prop
Layout یک wrapper است — `children` همان page یا layout داخلی است.

### Template vs Layout
- **Layout**: state حفظ می‌شود بین navigationها (re-render نمی‌شود)
- **Template**: با هر navigation دوباره mount می‌شود — برای animation/transitions

```tsx
// app/template.tsx
export default function Template({ children }) {
  return <div className="animate-fade">{children}</div>;
}
```

## کد جلسه
`src/` — root + nested layouts.

## جمع‌بندی
Layoutها UI مشترک را بدون تکرار مدیریت می‌کنند. جلسهٔ بعد Link و Navigation.
