# جلسه ۳۲ — RTL و رابط فارسی + مرور فاز ۳

## اهداف یادگیری
- `dir="rtl"` و `lang="fa"`
- چیدمان RTL با Flexbox و Grid
- اعداد و تاریخ فارسی
- فونت‌های فارسی (Vazirmatn)
- mirrored icons و scrollbar
- localization strategy
- مرور فاز ۳

## پیش‌نیازها
- جلسه ۳۱: Frameless Window

## مدت زمان پیشنهادی
۵۵ دقیقه

## RTL basics

```html
<html lang="fa" dir="rtl">
```

با `dir="rtl"`:
- متن و inline elements راست‌چین می‌شوند
- Flexbox direction معکوس می‌شود
- Grid columns از راست شروع می‌شود
- margin/padding logical properties کار می‌کنند

## Logical Properties

```css
/* به‌جای margin-left از margin-inline-start استفاده کنید */
.item { margin-inline-start: 16px; }
.item { padding-inline-end: 8px; }
```

## اعداد فارسی

```js
const faNum = n => n.toLocaleString("fa-IR");
const faDate = d => new Intl.DateTimeFormat("fa-IR").format(d);
```

## فونت فارسی

```css
@font-face {
  font-family: "Vazirmatn";
  src: url("./fonts/Vazirmatn.woff2") format("woff2");
}
body { font-family: "Vazirmatn", Tahoma, sans-serif; }
```

## Icons در RTL

- directional icons (arrow, chevron) باید flip شوند
- `transform: scaleX(-1)` برای mirror

## کد جلسه
`src/` — اپ فارسی کامل با RTL

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- استفاده از `margin-left` به‌جای `margin-inline-start`
- اعداد لاتین در متن فارسی
- فونت فارسی که load نمی‌شود → fallback به Tahoma
- scrollbar در سمت اشتباه (باید راست باشد)

## جمع‌بندی
- `dir="rtl"` + `lang="fa"` برای RTL
- logical CSS properties برای compatibility
- `toLocaleString("fa-IR")` برای اعداد
- فونت Vazirmatn برای فارسی
- جلسه بعد: فاز ۴ — قابلیت‌های بومی دسکتاپ
