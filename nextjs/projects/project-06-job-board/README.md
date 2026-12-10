# پروژه ۰۶ — board آگهی استخدام (نسخهٔ پیشرفته)

آگهی‌های استخدام با صفحهٔ جزئیات، فرم ارسال رزومه (Server Action + Zod)، فیلتر پیشرفته و ذخیرهٔ آگهی‌های موردعلاقه.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- لیست با جستجو + فیلتر (شهر، نوع، سطح)
- صفحهٔ جزئیات هر آگهی `/job/[id]`
- فرم apply با validation
- دکمهٔ ذخیره (bookmark) با localStorage
- SSR + client filtering
