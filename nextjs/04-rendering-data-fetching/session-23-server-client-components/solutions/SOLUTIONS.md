# پاسخ تمرین‌ها — جلسه ۲۳

## آسان
۱. `"use client"` directive + استفاده از hooks/state/events/browser APIs.
۲. چون Server Component روی سرور اجرا می‌شود و DOM/event ندارد.

## متوسط
۳. `<SearchBar />` با `"use client"` + `useState` — در Server page به‌عنوان child رندر می‌شود.
۴. Server داده را fetch می‌کند و به Client Component به‌عنوان children پاس می‌دهد — مرز پاک می‌ماند.

## سخت
۵. وقتی Client Component بخواهد Server Component را import کند (نه به‌عنوان children) — باید به props/children پاس شود.
۶. بله — Client Component می‌تواند Server Component را به‌عنوان children دریافت کند (composition).
