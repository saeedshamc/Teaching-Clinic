# پاسخ تمرین‌ها — جلسه ۷۶

## آسان
۱. `render` component را mount می‌کند، `screen` برای query DOM.
۲. `getBy*` throw if not found، `queryBy*` returns null.

## متوسط
۳. `user.type(input, "text")` + `user.click(submit)` + assert.
۴. `await screen.findByText("...")`.

## سخت
۵. `vi.mock("@/contexts/X", () => ({ useX: () => mockValue }))`.
۶. wrapper با providers در `render(ui, { wrapper })`.
