# پروژه ۱۱ — کوتاه‌کنندهٔ لینک (نسخهٔ پیشرفته)

URL shortener با مدیریت کامل لینک‌ها: افزودن، ویرایش، حذف، شمارش کلیک، کپی، QR code ساده و صفحهٔ آمار.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- Route Handler redirect (`/s/[code]`)
- ذخیره در localStorage (دمو) — جایگزینی با DB در production
- کلیک counter روی هر لینک
- کپی به کلیپ‌بورد + QR code
- صفحهٔ لیست با آمار
