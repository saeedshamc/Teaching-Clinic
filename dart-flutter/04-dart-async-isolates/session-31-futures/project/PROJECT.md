# پروژهٔ جلسه ۳۱ — User Dashboard با Future

## صورت پروژه
یک dashboard بسازید که داده‌ها را به‌صورت async بگیرد:
- `fetchUser()` → user info (۲۵۰ms delay)
- `fetchStats()` → stats (۴۰۰ms delay)
- `fetchNotifications()` → list (۱۰۰ms delay)
- `loadDashboard()` → همه را با `Future.wait` موازی بگیرد
- نمایش نتیجه با زمان total

نمونه:
```
Loading dashboard...
User: Ali | Stats: 95 | Notifications: 3
Loaded in 400ms
```

## پاسخ
`solution/main.dart`
