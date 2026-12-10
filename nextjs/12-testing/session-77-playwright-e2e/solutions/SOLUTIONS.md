# پاسخ تمرین‌ها — جلسه ۷۷

## آسان
۱. E2E واقعی در browser — همه لایه‌ها را تست می‌کند.
۲. dev server را خودکار برای test بالا می‌آورد.

## متوسط
۳. `page.fill` + `page.click` + `expect(locator).toBeVisible()`.
۴. `screenshot: "only-on-failure"` در config.

## سخت
۵. class با locators — `this.submitButton = page.locator(...)`.
۶. GitHub Actions با `npx playwright install`.
