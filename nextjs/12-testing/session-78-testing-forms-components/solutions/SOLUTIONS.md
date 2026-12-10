# پاسخ تمرین‌ها — جلسه ۷۸

## آسان
۱. validation و submission باید درست کار کنند.
۲. real user interaction را simulate می‌کند — بهتر از fireEvent.

## متوسط
۳. `user.type` + `user.click` + assert error/success.
۴. `vi.mock("@/app/actions", ...)`.

## سخت
۵. `vi.stubGlobal("fetch", ...)` یا `msw` برای API mock.
۶. `renderToString` یا integration test با Playwright.
