# پروژه ۰۷ — اپ دستور غذا (نسخهٔ پیشرفته)

دیتابیس دستورهای پخت با ISR، محاسبه‌گر servings (تبدیل خودکار مقادیر)، علاقه‌مندی‌ها با localStorage، اطلاعات تغذیه‌ای و صفحهٔ چاپ.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- ISR: `revalidate = 3600`
- **Servings scaler**: تغییر تعداد نفرات → مقادیر خودکار
- **Favorites**: ذخیره در localStorage
- **Nutrition**: کالری و ماکروها
- **Print**: دکمهٔ چاپ برای دستور
- Dynamic routes: `/recipe/[id]`
