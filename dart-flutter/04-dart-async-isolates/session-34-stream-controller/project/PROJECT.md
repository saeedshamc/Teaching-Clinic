# پروژهٔ جلسه ۳۴ — Event Bus

## صورت پروژه
یک event bus ساده بسازید:
- `StreamController<String>.broadcast()` برای events
- `publish(event)` — publish کردن event
- `subscribe()` — subscribe کردن به events
- `EventBus` class که encapsulate کند
- چند subscriber با filter بر اساس event type

نمونه:
```
[UserService] User created: Ali
[NotificationService] Notification sent: Welcome Ali
```

## پاسخ
`solution/main.dart`
