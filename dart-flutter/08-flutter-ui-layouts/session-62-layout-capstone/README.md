# جلسه ۶۲ — Capstone: Online Store UI

## اهداف یادگیری
- ترکیب همهٔ layout techniques در یک اپ واقعی
- Complex layouts: header + sidebar + grid + cart
- Stateful interactions: cart, filters, search
- Responsive design در عمل
- Reusable widget composition

## پیش‌نیازها
- جلسه‌های ۵۴–۶۱ (کل پوشهٔ layouts)

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### Online Store — معماری
```
StoreApp (StatelessWidget)
└── StorePage (StatefulWidget)
    ├── AppBar (search + cart badge)
    ├── CategoryChips (horizontal)
    ├── ProductGrid (GridView.builder)
    └── CartDrawer (endDrawer)
        └── CartItems (ListView)
```

### Features
- Product grid با categories
- Search bar
- Cart with add/remove
- Responsive layout (mobile/tablet)
- Custom widgets: ProductCard, CartItem, CategoryChip

## کد مهم

`lib/main.dart` — اپ کامل با cart functionality.

## جمع‌بندی
- همهٔ layout techniques را ترکیب کنید
- Stateful برای cart state
- Responsive برای different screens
- Composition برای maintainable code

**جلسهٔ بعد:** Capstone مبانی Flutter.
