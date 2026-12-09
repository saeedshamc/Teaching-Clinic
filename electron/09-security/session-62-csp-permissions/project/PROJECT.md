# پروژه — Permission Manager

یک پنل تنظیمات در Electron بسازید که:
- لیست همهٔ permissionهای ممکن را نشان دهد
- برای هر کدام toggle allow/deny داشته باشد
- تغییرات در `session.setPermissionRequestHandler` اعمال شود
- لاگ همهٔ requestها را در UI نشان دهد

## معیارهای ارزیابی
- [ ] همهٔ permissionها قابل toggle هستند
- [ ] تغییرات بدون restart اعمال می‌شوند
- [ ] audit log از requestها
- [ ] CSP و Permissions Policy فعال
