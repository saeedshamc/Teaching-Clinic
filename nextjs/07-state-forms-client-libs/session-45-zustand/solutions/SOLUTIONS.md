# پاسخ تمرین‌ها — جلسه ۴۵

## آسان
۱. بدون Provider، selector-based re-render، سبک‌تر.
۲. state را در localStorage ذخیره می‌کند.

## متوسط
۳. `usePreferences = create(...)` با theme, language.
۴. `useStore((s) => s.count)` — فقط count تغییر کند re-render.

## سخت
۵. `immer` اجازه mutation مستقیم می‌دهد — `set((s) => { s.count++ })`.
۶. Zustand = client state، TanStack Query = server state.
