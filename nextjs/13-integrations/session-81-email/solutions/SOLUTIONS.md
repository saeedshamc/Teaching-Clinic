# پاسخ تمرین‌ها — جلسه ۸۱

## آسان
۱. Resend = modern API، Nodemailer = SMTP traditional.
۲. در `.env` — `process.env.RESEND_API_KEY`.

## متوسط
۳. `@react-email/components` + `render()`.
۴. count emails per user per hour در DB یا Redis.

## سخت
۵. BullMQ + Redis برای background email.
۶. `signIn` callback یا Server Action بعد از register.
