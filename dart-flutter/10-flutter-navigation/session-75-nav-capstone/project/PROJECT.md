# پروژهٔ جلسه ۷۵ — Food Delivery App

## صورت پروژه
یک food delivery app با go_router بسازید:
- `HomePage` — restaurants با ratings
- `RestaurantPage` — منوی رستوران
- `DishDetailPage` — جزئیات غذا
- `CartPage` — سفارش‌ها
- `CheckoutPage` — آدرس + پرداخت
- `OrderTrackingPage` — tracking سفارش
- `ProfilePage` — آدرس‌ها و orders
- `ShellRoute` برای bottom nav
- `Redirect` برای checkout (login required)

نمونه:
```
/ → Home (restaurants)
/restaurant/:id → Menu
/dish/:id → Dish Detail
/cart → Cart
/checkout → Checkout
/orders/:id → Tracking
/profile → Profile
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
