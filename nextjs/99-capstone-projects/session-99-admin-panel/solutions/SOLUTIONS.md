# پاسخ تمرین‌ها — جلسه ۹۹

## آسان
۱. لایهٔ اول دفاع — بدون آن user به URL دسترسی دارد.
۲. نقش‌ها (admin/user/editor) + permission checks.

## متوسط
۳. server component برای لیست + server action برای delete.
۴. جدول `audit_log` با actor, action, timestamp.

## سخت
۵. `jwt({ role })` در Auth.js یا claim در token.
۶. TOTP با `otplib` یا Auth.js plugin.
