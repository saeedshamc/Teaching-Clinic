# پروژهٔ جلسهٔ ۱۷ — Precedence Puzzle

یک nginx config بسازید که این رفتار را داشته باشد:
- `/` → welcome
- `/admin` → exact only (نه `/admin123`)
- `/api/*` → regex bypass (`^~`)
- `*.jpg` → special handling
- همهٔ چیزهای دیگر → fallback

با curl verify کنید هر path درست می‌رسد.

## راه‌حل

config `src/lab` را گسترش دهید — `location = /admin` برای exact، `^~ /api/` برای bypass، `~* \.jpg$` برای images.
