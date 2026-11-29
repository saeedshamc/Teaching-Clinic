# پروژهٔ جلسه ۹۳ — Multi-Service App با get_it

## صورت پروژه
یک app با multiple services و get_it بسازید:
- `ApiClient` — HTTP client service
- `AuthService` — authentication service
- `UserRepository` — data repository
- `NotificationService` — notification service
- `AnalyticsService` — analytics service
- `SettingsService` — settings service
- `HomeViewModel` — uses multiple services
- `DI Modules` — organized registration

نمونه:
```
Services:
- ApiClient (singleton)
- AuthService (lazy singleton)
- UserRepository (factory)
- NotificationService (lazy singleton)
- AnalyticsService (singleton)
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
