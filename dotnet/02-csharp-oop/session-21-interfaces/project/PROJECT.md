# پروژهٔ جلسه ۲۱ — سیستم پردازش سفارش

- `IOrder` interface: Id, Total, Status
- `IShippable`: ShipTo, Ship()
- `IRefundable`: Refund()
- `StandardOrder`, `DigitalOrder`, `SubscriptionOrder` با ترکیب interfaceهای مناسب
- `OrderProcessor`: سفارش‌ها را بر اساس capability (is IShippable و...) پردازش کند
