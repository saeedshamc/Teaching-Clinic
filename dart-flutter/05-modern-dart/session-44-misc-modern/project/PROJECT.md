# پروژهٔ جلسه ۴۴ — Configuration System

## صورت پروژه
یک configuration system بسازید:
- `Config` class با `late` fields برای lazy loading
- `Environment` sealed class با Dev/Prod/Staging
- `ConfigLoader` که config را load کند
- `AppConfig` که از Config استفاده کند
- `Config` را با `final` fields و `late` برای optional values

نمونه:
```
Environment: Production
API Key: prod-key-123
Debug: false
Cache Size: 500
```

## پاسخ
`solution/main.dart`
