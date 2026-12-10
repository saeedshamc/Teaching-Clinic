# پروژه — TaskFlow Pro (Production)

## صورت پروژه
اپ مدیریت تسک کامل با همه‌ی قابلیت‌های production:
- Multi-window architecture
- SQLite database
- Auto-update با electron-updater
- GitHub Actions CI/CD
- Security (contextIsolation, sandbox, CSP, validation)
- Testing (Vitest + Playwright)
- i18n و dark mode
- System tray

## الزامات
- `npm install && npm start` برای اجرا
- `npm test` برای unit tests
- `npm run dist` برای packaging
- `npm run release` برای release با auto-update

## تحویل
- `src/` — کد کامل
- `exercises/EXERCISES.md`
- `solutions/SOLUTIONS.md`
- `.github/workflows/release.yml` — CI/CD
