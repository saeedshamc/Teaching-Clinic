# پاسخ تمرین‌ها — جلسه ۶۱

## آسان
۱. کنترل دسترسی بر اساس نقش کاربر.
۲. از `session.user.role` — در jwt/session callback تنظیم شده.

## متوسط
۳. `function hasPermission(role, action) { return permissions[role].includes(action) }`.
۴. `type Role = "admin" | "editor" | "viewer"` + permissions map.

## سخت
۵. `permissions[role][resource]` = array of actions.
۶. `prisma.user.update` + sync در jwt callback.
