# پروژه جلسه ۱۱۱ — Personal Journal

این جلسه یک پروژهٔ کامل است — صورت پروژه و چک‌لیست در `README.md` آمده.

## راهنمای پیاده‌سازی
1. `main` را با `Hive.initFlutter()` + `registerAdapter` شروع کنید
2. `AuthStorage` (secure) → Login flow
3. `JournalStorage` (Hive) → CRUD یادداشت‌ها
4. `SettingsStorage` (prefs) → theme/fontSize
5. Mood enum + TypeAdapter
6. همه را در یک اپ ترکیب کنید

## تست دستی
- Login → add entry → بستن اپ → باز کردن → باید entry بماند
- Logout → login مجدد → entryها باید بمانند (چون Hive پاک نمی‌شود)
- Settings → font size → باید بعد از restart بماند
