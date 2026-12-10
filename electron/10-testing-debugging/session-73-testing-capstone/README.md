# جلسه ۷۳ — Capstone: سیستم تست کامل

## اهداف یادگیری
- ترکیب unit + integration + E2E tests
- Test pyramid برای Electron
- CI pipeline برای تست‌ها
- Coverage targets
- تست‌های regression

## پیش‌نیازها
- جلسات ۶۸–۷۲

## مدت زمان پیشنهادی
۷۵ دقیقه

## Test Pyramid برای Electron

```
        ┌─────────┐
        │   E2E   │ few (Playwright) — user flows
        ├─────────┤
        │Integrat.│ some (Jest/Vitest + mocked Electron)
        ├─────────┤
        │  Unit   │ many (pure functions)
        └─────────┘
```

## پروژهٔ Capstone — Expense Tracker

یک اپ Electron کامل با:
- **Services:** expenses CRUD, categories, reports (pure logic)
- **IPC:** thin handlers با validation
- **Renderer:** UI برای add/list/report expenses
- **Tests:**
  - Unit: services (۲۰+ tests)
  - Integration: IPC handlers (mocked Electron)
  - E2E: Playwright (۵+ user flows)
- **CI:** GitHub Actions که همه را اجرا کند

## ساختار

```
src/
├── src/
│   ├── main/
│   │   ├── index.js          # Electron entry
│   │   └── services/
│   │       ├── expenses.js   # CRUD
│   │       ├── categories.js # categories
│   │       └── reports.js    # statistics
│   ├── preload/
│   └── renderer/
├── tests/
│   ├── unit/                 # Vitest/Jest
│   ├── integration/          # IPC tests
│   └── e2e/                  # Playwright
├── .github/workflows/test.yml
├── package.json
└── vitest.config.js
```

## کد جلسه
`src/` — پروژهٔ کامل با همهٔ لایه‌های تست.

## CI Pipeline

```yaml
# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: cd src && npm ci
      - run: cd src && npm run test:unit
      - run: cd src && npm run test:integration
      - run: cd src && npx playwright install --with-deps
      - run: cd src && npm run test:e2e
        env: { CI: true }
```

## نکات
- Unit tests باید < ۱ ثانیه باشند
- Integration tests با mocked Electron < ۵ ثانیه
- E2E tests کند هستند — فقط critical paths
- Coverage target: >80% برای services
- همهٔ تست‌ها باید در CI pass شوند

## جمع‌بندی فاز ۷ (بخش اول)
این آخرین جلسهٔ `10-testing-debugging` بود. فاز ۷ ادامه دارد با `11-performance` (جلسات ۷۴–۷۷).
