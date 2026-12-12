# پروژهٔ جلسه ۳۴ — سیستم سفارش با خطاهای domain

- `OrderException` سلسله‌مراتب: `EmptyCartException`, `InvalidItemException`, `PaymentFailedException`
- `OrderService`: PlaceOrder که این exceptionها را پرتاب کند
- `OrderController`: catch و نمایش پیام مناسب
- سناریوهای مختلف خطا را تست کنید
