# پروژهٔ جلسه ۷۳ — E-commerce با go_router

## صورت پروژه
یک فروشگاه با go_router بسازید:
- `HomePage` — محصولات با categories
- `ProductListPage` — لیست محصولات با filter
- `ProductDetailPage` — جزئیات محصول با reviews
- `CartPage` — سبد خرید
- `CheckoutPage` — تسویه حساب
- `ProfilePage` — پروفایل کاربر
- `ShellRoute` برای bottom navigation
- `Redirect` برای cart (اگر خالی → home)

نمونه:
```
/ → Home
/shop → Product List
/shop/:id → Product Detail
/cart → Cart
/checkout → Checkout
/profile → Profile
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
