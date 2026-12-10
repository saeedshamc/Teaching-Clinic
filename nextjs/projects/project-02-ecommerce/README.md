# پروژه ۰۲ — فروشگاه آنلاین (نسخهٔ پیشرفته)

فروشگاه کامل با ISR، دسته‌بندی محصولات، سبد خرید با Zustand + persist، checkout با Server Actions و Zod، صفحهٔ سفارش موفق و تاریخچهٔ سفارش‌ها.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- **ISR**: محصولات هر ۶۰ ثانیه revalidate می‌شوند
- **دسته‌بندی**: فیلتر بر اساس category
- **سبد خرید**: Zustand + localStorage persist
- **Checkout**: Server Action + Zod validation + order ID
- **Order history**: ذخیره در localStorage
- **Dynamic routes**: `/product/[id]`
- **Loading/Error/NotFound**
