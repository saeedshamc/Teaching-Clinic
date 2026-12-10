# پروژهٔ جلسه ۱۹ — سیستم اعلان

- `Notification` (abstract یا base): Title, Message, `Send()` virtual
- `EmailNotification`, `SmsNotification`, `PushNotification` با override
- `NotificationService`: لیستی از اعلان‌ها، `SendAll()` با polymorphism
- هر نوع کانال متفاوت پیاده‌سازی شود (console message متفاوت)
