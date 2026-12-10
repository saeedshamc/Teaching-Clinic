# پروژهٔ جلسه ۱۷ — سیستم کاربر با تنظیمات

- کلاس `User`: Id (Guid)، Name، Email، Age با constructor و اعتبارسنجی
- کلاس `UserSettings`: Theme، Language، Notifications با init-only
- User به Settings ارجاع دارد (nullable تا تنظیم نشده)
- متد `UpdateSettings` و گزارش کاربر
