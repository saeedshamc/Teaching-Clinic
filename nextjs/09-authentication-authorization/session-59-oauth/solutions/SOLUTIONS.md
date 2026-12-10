# پاسخ تمرین‌ها — جلسه ۵۹

## آسان
۱. بدون password — کاربر با provider خارجی login می‌کند.
۲. در `.env` — از GitHub OAuth App گرفته می‌شود.

## متوسط
۳. `import Google from "next-auth/providers/google"` + env vars.
۴. `http://localhost:3000/api/auth/callback/github`.

## سخت
۵. چند provider در array `providers`.
۶. `allowDangerousEmailAccountLinking: true`.
