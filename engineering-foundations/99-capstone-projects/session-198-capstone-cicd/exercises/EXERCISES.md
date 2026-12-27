# تمرین‌ها — جلسهٔ ۱۹۸

## آسان

1. یک job `notify` اضافه کنید که در صورت failure، Slack notification بفرستد.
2. برای `lint-and-test` job یک matrix strategy اضافه کنید که روی Python 3.10 و 3.11 تست کند.
3. `deploy-staging` را طوری گسترش دهید که بعد از deploy، E2E tests اجرا کند.

## متوسط

4. برای `build-and-push` job از Docker Buildx با multi-platform build (amd64 + arm64) استفاده کنید.
5. یک `rollback` job اضافه کنید که در صورت failure در production deploy، خودکار rollback کند.
6. برای pipeline یک `concurrency` group اضافه کنید که فقط یک deploy در هر moment اجرا شود.

## سخت

7. یک reusable workflow برای `security-scan` بسازید که بتوان در چند repo استفاده کرد.
8. برای pipeline یک performance budget check اضافه کنید که اگر bundle size بیش از حد بزرگ شد fail کند.
9. یک `canary` deployment strategy پیاده‌سازی کنید: ۱۰٪ ترافیک به نسخهٔ جدید، ۹۰٪ به قدیمی.
