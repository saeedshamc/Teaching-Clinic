# پاسخ تمرین‌ها — جلسه ۶۲

## آسان
۱. Server Action می‌تواند از client صدا زده شود — باید auth چک شود.
۲. session را در client component می‌خواند.

## متوسط
۳. `signOut()` از `@/auth`.
۴. `useSession().update()` یا `router.refresh()`.

## سخت
۵. `hasPermission(session.user.role, "delete")`.
۶. هر دو از همان `session.user.role` می‌خوانند.
