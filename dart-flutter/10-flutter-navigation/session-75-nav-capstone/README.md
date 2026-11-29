# جلسه ۷۵ — Capstone: E-commerce Navigation

## اهداف یادگیری
- go_router با ShellRoute (bottom nav)
- Nested routes برای product catalog
- Redirect guards برای auth/cart
- Deep link support
- Route transitions
- State preservation بین tabs

## پیش‌نیازها
- جلسه‌های ۷۱–۷۴

## مدت زمان پیشنهادی
۸۰ دقیقه

## درس

### E-commerce App Structure
```
/ → Home (ShellRoute)
  /shop → Product List
  /shop/:id → Product Detail
  /cart → Cart
  /checkout → Checkout
  /profile → Profile
/login → Login (خارج از shell)
```

### Features
- Bottom navigation با ۴ tabs
- Product catalog با categories
- Product detail با reviews
- Shopping cart با add/remove
- Checkout flow
- Auth guard (login required برای checkout)
- Deep link به product

## کد مهم

`lib/main.dart` — اپ کامل با go_router و همهٔ features.

## جمع‌بندی
این capstone همهٔ navigation concepts را ترکیب می‌کند.

**جلسهٔ بعد:** فاز ۵ ادامه — Implicit Animations.
