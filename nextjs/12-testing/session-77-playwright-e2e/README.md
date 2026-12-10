# جلسه ۷۷ — Playwright E2E

## اهداف یادگیری
- Playwright را برای Next.js تنظیم کنید.
- E2E test برای user flow بنویسید.
- page object pattern را بشناسید.

## پیش‌نیازها
- جلسه ۷۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install -D @playwright/test
npx playwright install
```

### playwright.config.ts
```ts
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:3000" },
  webServer: { command: "npm run dev", port: 3000 },
});
```

### تست
```ts
import { test, expect } from "@playwright/test";

test("homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/My App/);
});

test("can add task", async ({ page }) => {
  await page.goto("/");
  await page.fill("input[name=title]", "Test task");
  await page.click("button[type=submit]");
  await expect(page.getByText("Test task")).toBeVisible();
});
```

### اجرا
```bash
npx playwright test
```

## کد جلسه
`src/` — Playwright setup + tests.

## جمع‌بندی
Playwright = E2E واقعی در browser. جلسهٔ بعد تست فرم‌ها.
