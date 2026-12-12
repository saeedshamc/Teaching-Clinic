# پروژهٔ جلسه ۲۴ — سیستم اعلان رویداد

- `IEvent` marker interface
- `EventBus`: Subscribe/Publish با type-safe
- رویدادهای `OrderPlaced`, `PaymentReceived`, `ShipmentDelivered`
- چند subscriber: Logger, EmailSender, Analytics
- سناریو: سفارش → پرداخت → ارسال، هر subscriber واکنش نشان دهد
