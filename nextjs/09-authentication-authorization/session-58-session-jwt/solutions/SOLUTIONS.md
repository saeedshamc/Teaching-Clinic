# پاسخ تمرین‌ها — جلسه ۵۸

## آسان
۱. stateless — بدون DB lookup در هر request.
۲. token را قبل از encode customize می‌کند.

## متوسط
۳. `token.id = user.id` در jwt callback.
۴. `session.user.role = token.role` در session callback.

## سخت
۵. در jwt callback چک کنید اگر token منقضی شده refresh کنید.
۶. JWT برای scale آسان‌تر، DB برای revoke آسان‌تر.
