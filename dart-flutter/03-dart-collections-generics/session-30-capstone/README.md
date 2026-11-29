# جلسه ۳۰ — پروژهٔ capstone کالکشن‌ها و Generics

## اهداف یادگیری
- همهٔ مفاهیم فاز ۲ (OOP + Collections/Generics) را ترکیب کنید

## پیش‌نیازها
- جلسات ۱۶ تا ۲۹

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه

**Inventory Management System** — سیستم مدیریت موجودی با generics و collections:

### مدل‌ها
- `class Product implements Comparable<Product>` — name, price, stock, category
- `class Inventory<T>` — generic container با `add`, `remove`, `find`, `search`, `sort`
- `enum Category { electronics, books, clothing, food }`

### قابلیت‌ها
- افزودن/حذف/جستجوی محصول
- فیلتر بر اساس category و قیمت
- sort بر اساس name/price/stock
- گزارش موجودی کم
- آمار (تعداد محصولات، ارزش کل موجودی)

### خروجی نمونه
```
=== Inventory System ===
Products: 5
Total value: $1,234.56
Low stock: 2 items

By category:
  electronics: 2
  books: 3
```

## پاسخ
`project/solution/main.dart` — پیاده‌سازی کامل.
