# پروژهٔ جلسه ۵۱ — E-commerce App Shell

## صورت پروژه
یک app shell بسازید با ساختار کامل:
- `main.dart` → `app.dart` → `screens/` → `widgets/` → `models/` → `services/`
- `Product` model با name, price, imageUrl, category
- `ProductService` — mock data
- `HomeScreen` — featured products + categories
- `ProductCard` widget — reusable
- `CategoryChips` widget — horizontal scroll

نمونه:
```
Home
[All] [Electronics] [Clothing] [Books]
Featured
┌─────────┐
│ 📱 Phone│  $999
│ [Buy]   │
└─────────┘
```

## پاسخ
`solution/` — فایل‌های lib/
