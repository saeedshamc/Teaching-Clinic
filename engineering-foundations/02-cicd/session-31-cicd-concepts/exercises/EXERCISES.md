# تمرین‌های جلسهٔ ۳۱

## آسان
۱. `cd src && bash mini-ci.sh` را اجرا کنید و خروجی stageها را ببینید.
۲. `pipeline-diagram.md` را بخوانید و stageها را به ترتیب بنویسید.

## متوسط
۳. `mini-ci.sh` را طوری تغییر دهید که اگر test fail شود build اجرا نشود (set -e دارد — verify کنید).
۴. یک stage «security-scan» ساده (مثلاً `grep -r TODO`) به pipeline اضافه کنید.

## سخت
۵. pipeline را طوری کنید که artifact نام فایلش شامل git short SHA باشد.
۶. یک `Makefile` یا `justfile` بنویسید که stageها را locally صدا بزند.
