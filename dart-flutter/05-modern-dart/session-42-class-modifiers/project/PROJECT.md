# پروژهٔ جلسه ۴۲ — Plugin Architecture

## صورت پروژه
یک plugin system بسازید:
- `interface class Plugin` — contract برای plugins
- `base class BasePlugin` — base implementation
- `final class PluginRegistry` — registry برای plugins
- `Plugin` را با `interface class` تعریف کنید
- `PluginRegistry` را با `final class` تعریف کنید
- چند plugin sample پیاده‌سازی کنید

نمونه:
```
Registered plugins: [AuthPlugin, CachePlugin, AnalyticsPlugin]
AuthPlugin: initialized
CachePlugin: initialized
```

## پاسخ
`solution/main.dart`
